const router = require('express').Router();
const db = require('../db');
const requireAuth = require('../middleware/auth');
const { enrichOrganization, discoverOrganizations, processPendingEnrichments, AI_AVAILABLE } = require('../services/ai');
const { processDiscoveryQueue } = require('../services/scheduler');

// GET /api/ai/status
router.get('/status', (req, res) => {
  const pending = db.prepare(`SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='pending'`).get().cnt;
  const processing = db.prepare(`SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='processing'`).get().cnt;
  const done = db.prepare(`SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='done'`).get().cnt;
  const failed = db.prepare(`SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='failed'`).get().cnt;
  const queuePending = db.prepare(`SELECT COUNT(*) as cnt FROM discovery_queue WHERE status='pending'`).get().cnt;
  const queueDone = db.prepare(`SELECT COUNT(*) as cnt FROM discovery_queue WHERE status='done'`).get().cnt;
  const recentJobs = db.prepare(`SELECT * FROM ai_jobs ORDER BY created_at DESC LIMIT 10`).all();

  res.json({
    ai_available: AI_AVAILABLE,
    enrichment: { pending, processing, done, failed },
    discovery_queue: { pending: queuePending, done: queueDone },
    recent_jobs: recentJobs,
  });
});

// POST /api/ai/enrich/:id — enrich a single org
router.post('/enrich/:id', requireAuth, async (req, res) => {
  try {
    const result = await enrichOrganization(req.params.id);
    res.json({ success: true, result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/ai/enrich-batch — process pending enrichments
router.post('/enrich-batch', requireAuth, async (req, res) => {
  const limit = Number(req.body.limit) || 5;
  try {
    const results = await processPendingEnrichments(limit);
    res.json({ success: true, processed: results.length, results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/ai/discover — trigger AI discovery for a country/category
router.post('/discover', requireAuth, async (req, res) => {
  const { country_code = 'US', category = 'Technology', count = 5 } = req.body;
  try {
    const orgs = await discoverOrganizations(country_code, category, Math.min(count, 15));
    const insertOrg = db.prepare(`
      INSERT OR IGNORE INTO organizations (name, category, description, website, logo, country_code, location, rating, review_count, tags, ai_trust_score, data_source, enrichment_status)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,'ai_discovered','pending')
    `);
    let inserted = 0;
    for (const o of orgs) {
      const r = insertOrg.run(
        o.name, category, o.description || `${o.name} — AI discovered organization.`,
        o.website, o.logo || '🏢', country_code,
        o.city ? `${o.city}, ${country_code}` : country_code,
        0, 0, JSON.stringify(o.tags || []), o.trust_score || 0.7
      );
      if (r.changes > 0) inserted++;
    }
    res.json({ success: true, discovered: orgs.length, inserted });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/ai/process-queue — process discovery queue
router.post('/process-queue', requireAuth, async (req, res) => {
  const limit = Number(req.body.limit) || 3;
  try {
    await processDiscoveryQueue(limit);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/ai/queue — add item to discovery queue
router.post('/queue', requireAuth, (req, res) => {
  const { org_name, website, country_code, category } = req.body;
  if (!org_name) return res.status(400).json({ error: 'org_name required' });
  const result = db.prepare(`INSERT INTO discovery_queue (org_name, website, country_code, category, source) VALUES (?,?,?,?,?)`).run(org_name, website || null, country_code || 'US', category || null, 'admin');
  res.status(201).json({ id: result.lastInsertRowid });
});

// GET /api/ai/queue — list queue items
router.get('/queue', requireAuth, (req, res) => {
  const items = db.prepare(`SELECT * FROM discovery_queue ORDER BY created_at DESC LIMIT 100`).all();
  res.json(items);
});

module.exports = router;
