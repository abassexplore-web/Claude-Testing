const router = require('express').Router();
const db = require('../db');

// GET /api/stats
router.get('/', (req, res) => {
  const total = db.prepare('SELECT COUNT(*) as cnt FROM organizations').get().cnt;
  const verified = db.prepare('SELECT COUNT(*) as cnt FROM organizations WHERE verified = 1').get().cnt;
  const featured = db.prepare('SELECT COUNT(*) as cnt FROM organizations WHERE featured = 1').get().cnt;
  const totalReviews = db.prepare('SELECT COUNT(*) as cnt FROM reviews').get().cnt;
  const categories = db.prepare('SELECT COUNT(DISTINCT category) as cnt FROM organizations').get().cnt;
  const locations = db.prepare('SELECT COUNT(DISTINCT location) as cnt FROM organizations').get().cnt;
  const byCategory = db.prepare('SELECT category, COUNT(*) as count, AVG(rating) as avg_rating FROM organizations GROUP BY category ORDER BY count DESC').all();
  const topRated = db.prepare('SELECT id, name, logo, rating, review_count FROM organizations ORDER BY rating DESC LIMIT 5').all();
  const mostReviewed = db.prepare('SELECT id, name, logo, rating, review_count FROM organizations ORDER BY review_count DESC LIMIT 5').all();

  res.json({ total, verified, featured, totalReviews, categories, locations, byCategory, topRated, mostReviewed });
});

module.exports = router;
