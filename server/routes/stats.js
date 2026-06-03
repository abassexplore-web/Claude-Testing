const router = require('express').Router();
const db = require('../db');

router.get('/', (req, res) => {
  const total = db.prepare('SELECT COUNT(*) as cnt FROM organizations').get().cnt;
  const verified = db.prepare('SELECT COUNT(*) as cnt FROM organizations WHERE verified=1').get().cnt;
  const featured = db.prepare('SELECT COUNT(*) as cnt FROM organizations WHERE featured=1').get().cnt;
  const aiEnriched = db.prepare("SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='done'").get().cnt;
  const totalReviews = db.prepare('SELECT COUNT(*) as cnt FROM reviews').get().cnt;
  const categories = db.prepare('SELECT COUNT(DISTINCT category) as cnt FROM organizations').get().cnt;
  const countries = db.prepare('SELECT COUNT(DISTINCT country_code) as cnt FROM organizations').get().cnt;
  const byCategory = db.prepare('SELECT category, COUNT(*) as count, AVG(rating) as avg_rating FROM organizations GROUP BY category ORDER BY count DESC').all();
  const byCountry = db.prepare('SELECT o.country_code, c.name, c.flag, COUNT(o.id) as count FROM organizations o JOIN countries c ON o.country_code=c.code GROUP BY o.country_code ORDER BY count DESC').all();
  const topRated = db.prepare('SELECT id, name, logo, rating, review_count, country_code FROM organizations ORDER BY rating DESC LIMIT 8').all();
  const mostReviewed = db.prepare('SELECT id, name, logo, rating, review_count, country_code FROM organizations ORDER BY review_count DESC LIMIT 8').all();
  const recentlyAdded = db.prepare("SELECT id, name, logo, category, country_code, created_at FROM organizations ORDER BY created_at DESC LIMIT 6").all();
  const aiStats = {
    enriched: aiEnriched,
    pending: db.prepare("SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='pending'").get().cnt,
    queuedDiscoveries: db.prepare("SELECT COUNT(*) as cnt FROM discovery_queue WHERE status='pending'").get().cnt,
    discoveredOrgs: db.prepare("SELECT COUNT(*) as cnt FROM organizations WHERE data_source='ai_discovered'").get().cnt,
  };

  res.json({ total, verified, featured, aiEnriched, totalReviews, categories, countries, byCategory, byCountry, topRated, mostReviewed, recentlyAdded, aiStats });
});

module.exports = router;
