const router = require('express').Router();
const db = require('../db');

// GET /api/categories
router.get('/', (req, res) => {
  const cats = db.prepare('SELECT * FROM categories').all();
  const counts = db.prepare('SELECT category, COUNT(*) as count FROM organizations GROUP BY category').all();
  const countMap = Object.fromEntries(counts.map(r => [r.category, r.count]));
  res.json(cats.map(c => ({ ...c, count: countMap[c.id] || 0 })));
});

// GET /api/categories/:id
router.get('/:id', (req, res) => {
  const cat = db.prepare('SELECT * FROM categories WHERE id = ?').get(req.params.id);
  if (!cat) return res.status(404).json({ error: 'Category not found' });
  const count = db.prepare('SELECT COUNT(*) as cnt FROM organizations WHERE category = ?').get(req.params.id).cnt;
  res.json({ ...cat, count });
});

module.exports = router;
