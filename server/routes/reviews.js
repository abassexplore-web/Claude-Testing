const router = require('express').Router();
const db = require('../db');
const requireAuth = require('../middleware/auth');

// GET /api/reviews/:orgId
router.get('/:orgId', (req, res) => {
  const org = db.prepare('SELECT id FROM organizations WHERE id = ?').get(req.params.orgId);
  if (!org) return res.status(404).json({ error: 'Organization not found' });
  const reviews = db.prepare('SELECT * FROM reviews WHERE org_id = ? ORDER BY created_at DESC').all(req.params.orgId);
  res.json(reviews);
});

// POST /api/reviews/:orgId
router.post('/:orgId', (req, res) => {
  const { author_name, rating, body } = req.body;
  if (!author_name || !rating || !body) return res.status(400).json({ error: 'author_name, rating, body required' });
  if (rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be 1-5' });

  const org = db.prepare('SELECT * FROM organizations WHERE id = ?').get(req.params.orgId);
  if (!org) return res.status(404).json({ error: 'Organization not found' });

  const result = db.prepare('INSERT INTO reviews (org_id, author_name, rating, body) VALUES (?,?,?,?)')
    .run(req.params.orgId, author_name.trim(), Number(rating), body.trim());

  // Recalculate rating
  const stats = db.prepare('SELECT AVG(rating) as avg, COUNT(*) as cnt FROM reviews WHERE org_id = ?').get(req.params.orgId);
  db.prepare('UPDATE organizations SET rating = ROUND(?, 1), review_count = ? WHERE id = ?')
    .run(stats.avg, stats.cnt, req.params.orgId);

  const review = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(review);
});

// DELETE /api/reviews/:id — admin only
router.delete('/:id', requireAuth, (req, res) => {
  const review = db.prepare('SELECT * FROM reviews WHERE id = ?').get(req.params.id);
  if (!review) return res.status(404).json({ error: 'Not found' });
  db.prepare('DELETE FROM reviews WHERE id = ?').run(req.params.id);

  // Recalculate rating
  const stats = db.prepare('SELECT AVG(rating) as avg, COUNT(*) as cnt FROM reviews WHERE org_id = ?').get(review.org_id);
  db.prepare('UPDATE organizations SET rating = ROUND(?, 1), review_count = ? WHERE id = ?')
    .run(stats.avg || 0, stats.cnt, review.org_id);

  res.json({ message: 'Deleted' });
});

module.exports = router;
