const router = require('express').Router();
const db = require('../db');
const requireAuth = require('../middleware/auth');

function parseOrg(row) {
  if (!row) return null;
  return {
    ...row,
    verified: Boolean(row.verified),
    featured: Boolean(row.featured),
    ai_verified: Boolean(row.ai_verified),
    tags: JSON.parse(row.tags || '[]'),
  };
}

// GET /api/organizations
router.get('/', (req, res) => {
  const { q, category, country, region, city, verified, featured, sort = 'rating', page = 1, limit = 50, ai_verified } = req.query;

  let where = [];
  let params = [];

  if (q) {
    where.push(`(o.name LIKE ? OR o.description LIKE ? OR o.category LIKE ? OR o.tags LIKE ? OR o.city LIKE ?)`);
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }
  if (category) { where.push('o.category = ?'); params.push(category); }
  if (country) { where.push('o.country_code = ?'); params.push(country); }
  if (region) { where.push('o.region_code = ?'); params.push(region); }
  if (city) { where.push('o.city = ?'); params.push(city); }
  if (verified === 'true') where.push('o.verified = 1');
  if (featured === 'true') where.push('o.featured = 1');
  if (ai_verified === 'true') where.push('o.ai_verified = 1');

  const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const sortMap = { rating: 'o.rating DESC', reviews: 'o.review_count DESC', name: 'o.name ASC', newest: 'o.created_at DESC', trust: 'o.ai_trust_score DESC' };
  const orderBy = sortMap[sort] || 'o.rating DESC';
  const offset = (Number(page) - 1) * Number(limit);

  const total = db.prepare(`SELECT COUNT(*) as cnt FROM organizations o ${whereClause}`).get(...params).cnt;
  const rows = db.prepare(`SELECT o.*, c.flag as country_flag, c.name as country_name FROM organizations o LEFT JOIN countries c ON o.country_code = c.code ${whereClause} ORDER BY ${orderBy} LIMIT ? OFFSET ?`).all(...params, Number(limit), offset);

  res.json({ total, page: Number(page), limit: Number(limit), data: rows.map(parseOrg) });
});

// GET /api/organizations/featured
router.get('/featured', (req, res) => {
  const { country } = req.query;
  let rows;
  if (country) {
    rows = db.prepare('SELECT o.*, c.flag as country_flag FROM organizations o LEFT JOIN countries c ON o.country_code=c.code WHERE o.featured=1 AND o.country_code=? ORDER BY o.rating DESC LIMIT 12').all(country);
  } else {
    rows = db.prepare('SELECT o.*, c.flag as country_flag FROM organizations o LEFT JOIN countries c ON o.country_code=c.code WHERE o.featured=1 ORDER BY o.rating DESC LIMIT 12').all();
  }
  res.json(rows.map(parseOrg));
});

// GET /api/organizations/locations
router.get('/locations', (req, res) => {
  const { country } = req.query;
  if (country) {
    const rows = db.prepare('SELECT DISTINCT location FROM organizations WHERE country_code=? ORDER BY location').all(country);
    return res.json(rows.map(r => r.location));
  }
  const rows = db.prepare('SELECT DISTINCT location FROM organizations ORDER BY location').all();
  res.json(rows.map(r => r.location));
});

// GET /api/organizations/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT o.*, c.flag as country_flag, c.name as country_name FROM organizations o LEFT JOIN countries c ON o.country_code=c.code WHERE o.id=?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Organization not found' });
  res.json(parseOrg(row));
});

// POST /api/organizations
router.post('/', requireAuth, (req, res) => {
  const { name, category, description, website, logo, country_code, region_code, city, location, verified, featured, phone, email, founded, tags } = req.body;
  if (!name || !category || !description || !website || !location) {
    return res.status(400).json({ error: 'name, category, description, website, location are required' });
  }
  const loc = location || [city, region_code, country_code].filter(Boolean).join(', ');
  const result = db.prepare(`
    INSERT INTO organizations (name, category, description, website, logo, country_code, region_code, city, location, verified, featured, phone, email, founded, tags, enrichment_status)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'pending')
  `).run(name, category, description, website, logo || '🏢', country_code || 'US', region_code || null, city || null, loc, verified ? 1 : 0, featured ? 1 : 0, phone || null, email || null, founded || null, JSON.stringify(tags || []));
  const org = db.prepare('SELECT * FROM organizations WHERE id=?').get(result.lastInsertRowid);
  res.status(201).json(parseOrg(org));
});

// PUT /api/organizations/:id
router.put('/:id', requireAuth, (req, res) => {
  const ex = db.prepare('SELECT * FROM organizations WHERE id=?').get(req.params.id);
  if (!ex) return res.status(404).json({ error: 'Not found' });
  const { name, category, description, website, logo, country_code, region_code, city, location, verified, featured, phone, email, founded, tags } = req.body;
  db.prepare(`UPDATE organizations SET name=?,category=?,description=?,website=?,logo=?,country_code=?,region_code=?,city=?,location=?,verified=?,featured=?,phone=?,email=?,founded=?,tags=?,updated_at=datetime('now') WHERE id=?`)
    .run(name??ex.name, category??ex.category, description??ex.description, website??ex.website, logo??ex.logo, country_code??ex.country_code, region_code??ex.region_code, city??ex.city, location??ex.location, verified!==undefined?(verified?1:0):ex.verified, featured!==undefined?(featured?1:0):ex.featured, phone??ex.phone, email??ex.email, founded??ex.founded, tags?JSON.stringify(tags):ex.tags, req.params.id);
  res.json(parseOrg(db.prepare('SELECT * FROM organizations WHERE id=?').get(req.params.id)));
});

// PATCH /api/organizations/:id/verify
router.patch('/:id/verify', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM organizations WHERE id=?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  db.prepare(`UPDATE organizations SET verified=?,updated_at=datetime('now') WHERE id=?`).run(row.verified ? 0 : 1, req.params.id);
  res.json({ verified: !row.verified });
});

// PATCH /api/organizations/:id/feature
router.patch('/:id/feature', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM organizations WHERE id=?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  db.prepare(`UPDATE organizations SET featured=?,updated_at=datetime('now') WHERE id=?`).run(row.featured ? 0 : 1, req.params.id);
  res.json({ featured: !row.featured });
});

// DELETE /api/organizations/:id
router.delete('/:id', requireAuth, (req, res) => {
  if (!db.prepare('SELECT id FROM organizations WHERE id=?').get(req.params.id)) return res.status(404).json({ error: 'Not found' });
  db.prepare('DELETE FROM organizations WHERE id=?').run(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
