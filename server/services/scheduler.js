const cron = require('node-cron');
const db = require('../db');
const { processPendingEnrichments } = require('./ai');

let schedulerStarted = false;

function startScheduler() {
  if (schedulerStarted) return;
  schedulerStarted = true;

  // Run AI enrichment every 2 minutes — processes up to 3 pending orgs
  cron.schedule('*/2 * * * *', async () => {
    const pending = db.prepare(`SELECT COUNT(*) as cnt FROM organizations WHERE enrichment_status='pending'`).get().cnt;
    if (pending === 0) return;
    console.log(`[Scheduler] Enriching ${Math.min(pending, 3)} pending organizations...`);
    try {
      const results = await processPendingEnrichments(3);
      console.log(`[Scheduler] Done:`, results.map(r => `${r.id}:${r.status}`).join(', '));
    } catch (e) {
      console.error('[Scheduler] Enrichment error:', e.message);
    }
  });

  // Process discovery queue every 5 minutes
  cron.schedule('*/5 * * * *', async () => {
    const queued = db.prepare(`SELECT COUNT(*) as cnt FROM discovery_queue WHERE status='pending'`).get().cnt;
    if (queued === 0) return;
    console.log(`[Scheduler] Processing ${queued} discovery queue items...`);
    await processDiscoveryQueue(2);
  });

  console.log('[Scheduler] Background jobs started');
}

async function processDiscoveryQueue(limit = 2) {
  const { discoverOrganizations } = require('./ai');
  const items = db.prepare(`SELECT * FROM discovery_queue WHERE status='pending' LIMIT ?`).all(limit);

  for (const item of items) {
    db.prepare(`UPDATE discovery_queue SET status='processing' WHERE id=?`).run(item.id);
    try {
      // If it has a specific org name/website, validate and add it
      if (item.website) {
        const existing = db.prepare('SELECT id FROM organizations WHERE website = ?').get(item.website);
        if (existing) {
          db.prepare(`UPDATE discovery_queue SET status='skipped', processed_at=datetime('now') WHERE id=?`).run(item.id);
          continue;
        }
        const { validateOrganization, categorizeOrganization } = require('./ai');
        const validation = await validateOrganization(item.org_name, item.website, item.country_code);
        if (!validation.valid) {
          db.prepare(`UPDATE discovery_queue SET status='failed', error=?, processed_at=datetime('now') WHERE id=?`)
            .run('Validation failed: ' + validation.reason, item.id);
          continue;
        }
        const categorization = item.category ? { category: item.category } : await categorizeOrganization(item.org_name, item.website);
        const result = db.prepare(`INSERT INTO organizations (name, category, description, website, country_code, location, data_source, enrichment_status, ai_confidence)
          VALUES (?, ?, ?, ?, ?, ?, 'ai_discovered', 'pending', ?)`).run(
          item.org_name, categorization.category || 'Private',
          `${item.org_name} — auto-discovered organization.`,
          item.website, item.country_code,
          `${item.country_code}`, validation.confidence || 0.7
        );
        db.prepare(`UPDATE discovery_queue SET status='done', result_org_id=?, processed_at=datetime('now') WHERE id=?`)
          .run(result.lastInsertRowid, item.id);
      }
    } catch (e) {
      db.prepare(`UPDATE discovery_queue SET status='failed', error=?, processed_at=datetime('now') WHERE id=?`)
        .run(e.message, item.id);
    }
    await new Promise(r => setTimeout(r, 500));
  }
}

module.exports = { startScheduler, processDiscoveryQueue };
