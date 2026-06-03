const router = require('express').Router();
const db = require('../db');

// GET /api/locations/countries
router.get('/countries', (req, res) => {
  const countries = db.prepare('SELECT * FROM countries WHERE active=1 ORDER BY name').all();
  const orgCounts = db.prepare('SELECT country_code, COUNT(*) as count FROM organizations GROUP BY country_code').all();
  const countMap = Object.fromEntries(orgCounts.map(r => [r.country_code, r.count]));
  res.json(countries.map(c => ({ ...c, org_count: countMap[c.code] || 0 })));
});

// GET /api/locations/regions/:countryCode
router.get('/regions/:countryCode', (req, res) => {
  const regions = db.prepare('SELECT * FROM regions WHERE country_code=? ORDER BY name').all(req.params.countryCode);
  const orgCounts = db.prepare('SELECT region_code, COUNT(*) as count FROM organizations WHERE country_code=? GROUP BY region_code').all(req.params.countryCode);
  const countMap = Object.fromEntries(orgCounts.map(r => [r.region_code, r.count]));
  res.json(regions.map(r => ({ ...r, org_count: countMap[r.code] || 0 })));
});

// GET /api/locations/cities/:countryCode/:regionCode?
router.get('/cities/:countryCode', (req, res) => {
  const { countryCode } = req.params;
  const { region } = req.query;
  let rows;
  if (region) {
    rows = db.prepare('SELECT city, COUNT(*) as count FROM organizations WHERE country_code=? AND region_code=? AND city IS NOT NULL GROUP BY city ORDER BY count DESC').all(countryCode, region);
  } else {
    rows = db.prepare('SELECT city, COUNT(*) as count FROM organizations WHERE country_code=? AND city IS NOT NULL GROUP BY city ORDER BY count DESC').all(countryCode);
  }
  res.json(rows.filter(r => r.city));
});

// GET /api/locations/stats
router.get('/stats', (req, res) => {
  const byCountry = db.prepare(`
    SELECT c.code, c.name, c.flag, c.region, COUNT(o.id) as org_count
    FROM countries c LEFT JOIN organizations o ON c.code = o.country_code
    WHERE c.active=1 GROUP BY c.code ORDER BY org_count DESC
  `).all();
  res.json({ byCountry });
});

module.exports = router;
