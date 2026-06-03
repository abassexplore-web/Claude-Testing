const router = require('express').Router();
const db = require('../db');
const requireAuth = require('../middleware/auth');

function parseOrg(row) {
  if (!row) return null;
  return {
    ...row,
    verified: Boolean(row.verified),
    featured: Boolean(row.featured),
    tags: JSON.parse(row.tags || '[]'),
  };
}

// GET /api/organizations — list with filters
router.get('/', (req, res) => {
  const { q, category, location, verified, featured, sort = 'rating', page = 1, limit = 50 } = req.query;

  let where = [];
  let params = [];

  if (q) {
    where.push(`(name LIKE ? OR description LIKE ? OR category LIKE ? OR tags LIKE ?)`);
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }
  if (category) { where.push('category = ?'); params.push(category); }
  if (location) { where.push('location = ?'); params.push(location); }
  if (verified === 'true') { where.push('verified = 1'); }
  if (featured === 'true') { where.push('featured = 1'); }

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

  const allowedSorts = { rating: 'rating DESC', reviews: 'review_count DESC', name: 'name ASC', newest: 'created_at DESC' };
  const orderBy = allowedSorts[sort] || 'rating DESC';

  const offset = (Number(page) - 1) * Number(limit);

  const total = db.prepare(`SELECT COUNT(*) as cnt FROM organizations ${whereClause}`).get(...params).cnt;
  const rows = db.prepare(`SELECT * FROM organizations ${whereClause} ORDER BY ${orderBy} LIMIT ? OFFSET ?`).all(...params, Number(limit), offset);

  res.json({ total, page: Number(page), limit: Number(limit), data: rows.map(parseOrg) });
});

// GET /api/organizations/featured
router.get('/featured', (req, res) => {
  const rows = db.prepare('SELECT * FROM organizations WHERE featured = 1 ORDER BY rating DESC').all();
  res.json(rows.map(parseOrg));
});

// GET /api/organizations/locations — distinct locations
router.get('/locations', (req, res) => {
  const rows = db.prepare('SELECT DISTINCT location FROM organizations ORDER BY location').all();
  res.json(rows.map(r => r.location));
});

// GET /api/organizations/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM organizations WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Organization not found' });
  res.json(parseOrg(row));
});

// POST /api/organizations — admin only
router.post('/', requireAuth, (req, res) => {
  const { name, category, description, website, logo, location, verified, featured, phone, email, founded, tags } = req.body;
  if (!name || !category || !description || !website || !location) {
    return res.status(400).json({ error: 'name, category, description, website, location are required' });
  }
  const result = db.prepare(`
    INSERT INTO organizations (name, category, description, website, logo, location, verified, featured, phone, email, founded, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(name, category, description, website, logo || '🏢', location,
    verified ? 1 : 0, featured ? 1 : 0, phone || null, email || null, founded || null,
    JSON.stringify(tags || []));
  const org = db.prepare('SELECT * FROM organizations WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(parseOrg(org));
});

// PUT /api/organizations/:id — admin only
router.put('/:id', requireAuth, (req, res) => {
  const existing = db.prepare('SELECT * FROM organizations WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });

  const { name, category, description, website, logo, location, verified, featured, phone, email, founded, tags } = req.body;
  db.prepare(`
    UPDATE organizations SET
      name = ?, category = ?, description = ?, website = ?, logo = ?, location = ?,
      verified = ?, featured = ?, phone = ?, email = ?, founded = ?, tags = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    name ?? existing.name, category ?? existing.category,
    description ?? existing.description, website ?? existing.website,
    logo ?? existing.logo, location ?? existing.location,
    verified !== undefined ? (verified ? 1 : 0) : existing.verified,
    featured !== undefined ? (featured ? 1 : 0) : existing.featured,
    phone ?? existing.phone, email ?? existing.email,
    founded ?? existing.founded,
    tags ? JSON.stringify(tags) : existing.tags,
    req.params.id
  );
  res.json(parseOrg(db.prepare('SELECT * FROM organizations WHERE id = ?').get(req.params.id)));
});

// PATCH /api/organizations/:id/verify — admin only
router.patch('/:id/verify', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM organizations WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  db.prepare('UPDATE organizations SET verified = ?, updated_at = datetime(\'now\') WHERE id = ?')
    .run(row.verified ? 0 : 1, req.params.id);
  res.json({ verified: !row.verified });
});

// DELETE /api/organizations/:id — admin only
router.delete('/:id', requireAuth, (req, res) => {
  const row = db.prepare('SELECT id FROM organizations WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  db.prepare('DELETE FROM organizations WHERE id = ?').run(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
