require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');
const db = require('../db');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const AI_AVAILABLE = !!process.env.ANTHROPIC_API_KEY;

// ── Core AI call ─────────────────────────────────────────────────────────────
async function askClaude(prompt, maxTokens = 1024) {
  const msg = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: maxTokens,
    system: 'You are an AI assistant helping build a global organizational directory. Always respond with valid JSON only, no markdown.',
    messages: [{ role: 'user', content: prompt }],
  });
  const text = msg.content[0].text.trim();
  return JSON.parse(text);
}

// ── Enrich an organization with AI ───────────────────────────────────────────
async function enrichOrganization(orgId) {
  const org = db.prepare('SELECT * FROM organizations WHERE id = ?').get(orgId);
  if (!org) throw new Error('Organization not found');

  if (!AI_AVAILABLE) {
    // Mock enrichment when no API key
    const mockResult = {
      ai_summary: `${org.name} is a ${org.category.toLowerCase()} organization based in ${org.location}, providing essential services to the community.`,
      ai_trust_score: 0.75 + Math.random() * 0.2,
      ai_confidence: 0.7 + Math.random() * 0.25,
      tags: org.tags ? JSON.parse(org.tags) : [],
      suggested_category: org.category,
    };
    db.prepare(`UPDATE organizations SET ai_summary=?, ai_trust_score=?, ai_confidence=?, ai_verified=1,
      enrichment_status='done', last_enriched=datetime('now'), data_source='ai_enriched' WHERE id=?`)
      .run(mockResult.ai_summary, mockResult.ai_trust_score, mockResult.ai_confidence, orgId);
    return mockResult;
  }

  const result = await askClaude(`
Given this organization, return a JSON object with these exact keys:
{
  "ai_summary": "2-3 sentence factual summary of what this organization does",
  "ai_trust_score": number 0.0-1.0 based on how credible/established this organization appears,
  "ai_confidence": number 0.0-1.0 on how confident you are about the information,
  "suggested_tags": ["tag1","tag2","tag3"],
  "suggested_category": "one of: Government|NGO|Technology|Banking|Education|Healthcare|Private|Media|Transport|Energy|Legal|Real Estate|Agriculture|Defense|Sports|Arts"
}

Organization:
Name: ${org.name}
Website: ${org.website}
Category: ${org.category}
Location: ${org.location}
Current description: ${org.description}
`, 512);

  db.prepare(`UPDATE organizations SET
    ai_summary=?, ai_trust_score=?, ai_confidence=?, ai_verified=1,
    tags=?, enrichment_status='done', last_enriched=datetime('now'), data_source='ai_enriched'
    WHERE id=?`)
    .run(result.ai_summary, result.ai_trust_score || 0.8, result.ai_confidence || 0.8,
      JSON.stringify(result.suggested_tags || []), orgId);

  return result;
}

// ── Discover organizations for a country/category ────────────────────────────
async function discoverOrganizations(countryCode, category, count = 10) {
  const countryNames = { US: 'United States', CA: 'Canada', MX: 'Mexico' };
  const countryName = countryNames[countryCode] || countryCode;

  if (!AI_AVAILABLE) {
    return generateMockOrgs(countryCode, category, count);
  }

  const result = await askClaude(`
Generate ${count} real, well-known ${category} organizations from ${countryName}.
Return a JSON array of objects with these exact keys:
[{
  "name": "Official organization name",
  "website": "https://official-website.com",
  "description": "2-3 sentence description of what they do",
  "city": "City name",
  "region_code": "State/Province abbreviation",
  "phone": "+1-xxx-xxx-xxxx or null",
  "email": "contact@example.com or null",
  "founded": "YYYY or null",
  "logo": "single relevant emoji",
  "tags": ["tag1","tag2","tag3"],
  "trust_score": 0.0-1.0
}]

Requirements:
- Only include real, verifiable organizations with actual websites
- Diverse mix of cities and regions within ${countryName}
- Focus on well-established, reputable organizations
- Websites must be real (use known official domains)
`, 2048);

  return Array.isArray(result) ? result : [];
}

// ── Validate a website URL ────────────────────────────────────────────────────
async function validateOrganization(name, website, countryCode) {
  if (!AI_AVAILABLE) {
    return { valid: true, confidence: 0.8, reason: 'Mock validation (no API key configured)' };
  }
  return await askClaude(`
Is this a real, legitimate organization?
Name: ${name}
Website: ${website}
Country: ${countryCode}

Return JSON: { "valid": boolean, "confidence": 0.0-1.0, "reason": "brief explanation" }
`, 256);
}

// ── Auto-categorize from name/website ────────────────────────────────────────
async function categorizeOrganization(name, website, description = '') {
  if (!AI_AVAILABLE) {
    return { category: 'Private', confidence: 0.7 };
  }
  return await askClaude(`
What category best fits this organization?
Name: ${name}, Website: ${website}, Description: ${description}
Categories: Government, NGO, Technology, Banking, Education, Healthcare, Private, Media, Transport, Energy, Legal, Real Estate, Agriculture, Defense, Sports, Arts
Return JSON: { "category": "CategoryName", "confidence": 0.0-1.0 }
`, 128);
}

// ── Batch enrich pending organizations ───────────────────────────────────────
async function processPendingEnrichments(limit = 5) {
  const pending = db.prepare(`SELECT id FROM organizations WHERE enrichment_status='pending' LIMIT ?`).all(limit);
  const results = [];
  for (const { id } of pending) {
    db.prepare(`UPDATE organizations SET enrichment_status='processing' WHERE id=?`).run(id);
    try {
      const r = await enrichOrganization(id);
      results.push({ id, status: 'done' });
    } catch (e) {
      db.prepare(`UPDATE organizations SET enrichment_status='failed' WHERE id=?`).run(id);
      results.push({ id, status: 'failed', error: e.message });
    }
    await new Promise(r => setTimeout(r, 300)); // rate limit
  }
  return results;
}

// ── Mock orgs for when no API key is set ─────────────────────────────────────
function generateMockOrgs(countryCode, category, count) {
  const templates = {
    US: {
      Government: [
        { name: 'U.S. Department of Health and Human Services', website: 'https://www.hhs.gov', city: 'Washington', region_code: 'DC', logo: '🏛️', founded: '1953', tags: ['Federal', 'Health', 'Human Services'] },
        { name: 'U.S. Environmental Protection Agency', website: 'https://www.epa.gov', city: 'Washington', region_code: 'DC', logo: '🌿', founded: '1970', tags: ['Federal', 'Environment', 'Regulation'] },
        { name: 'U.S. Small Business Administration', website: 'https://www.sba.gov', city: 'Washington', region_code: 'DC', logo: '💼', founded: '1953', tags: ['Federal', 'Small Business', 'Loans'] },
      ],
      Technology: [
        { name: 'Google LLC', website: 'https://www.google.com', city: 'Mountain View', region_code: 'CA', logo: '🔍', founded: '1998', tags: ['Search', 'Cloud', 'AI'] },
        { name: 'Microsoft Corporation', website: 'https://www.microsoft.com', city: 'Redmond', region_code: 'WA', logo: '💻', founded: '1975', tags: ['Software', 'Cloud', 'Enterprise'] },
        { name: 'Apple Inc.', website: 'https://www.apple.com', city: 'Cupertino', region_code: 'CA', logo: '🍎', founded: '1976', tags: ['Hardware', 'Software', 'Consumer Tech'] },
      ],
      Banking: [
        { name: 'JPMorgan Chase & Co.', website: 'https://www.jpmorganchase.com', city: 'New York', region_code: 'NY', logo: '🏦', founded: '1799', tags: ['Investment Banking', 'Retail Banking', 'Finance'] },
        { name: 'Bank of America', website: 'https://www.bankofamerica.com', city: 'Charlotte', region_code: 'NC', logo: '💳', founded: '1904', tags: ['Retail Banking', 'Investment', 'Wealth Management'] },
      ],
    },
    CA: {
      Government: [
        { name: 'Government of Canada', website: 'https://www.canada.ca', city: 'Ottawa', region_code: 'ON', logo: '🍁', founded: '1867', tags: ['Federal', 'Government', 'National'] },
        { name: 'Canada Revenue Agency', website: 'https://www.canada.ca/en/revenue-agency.html', city: 'Ottawa', region_code: 'ON', logo: '💰', founded: '1999', tags: ['Tax', 'Revenue', 'Federal'] },
      ],
      Technology: [
        { name: 'Shopify Inc.', website: 'https://www.shopify.com', city: 'Ottawa', region_code: 'ON', logo: '🛒', founded: '2006', tags: ['E-Commerce', 'SaaS', 'Platform'] },
        { name: 'OpenText Corporation', website: 'https://www.opentext.com', city: 'Waterloo', region_code: 'ON', logo: '📄', founded: '1991', tags: ['Information Management', 'AI', 'Cloud'] },
      ],
    },
    MX: {
      Government: [
        { name: 'Gobierno de México', website: 'https://www.gob.mx', city: 'Mexico City', region_code: 'CDMX', logo: '🦅', founded: '1821', tags: ['Federal', 'Government', 'National'] },
        { name: 'Servicio de Administración Tributaria', website: 'https://www.sat.gob.mx', city: 'Mexico City', region_code: 'CDMX', logo: '🏛️', founded: '1997', tags: ['Tax', 'Revenue', 'Federal'] },
      ],
      Technology: [
        { name: 'Mercado Libre Mexico', website: 'https://www.mercadolibre.com.mx', city: 'Mexico City', region_code: 'CDMX', logo: '🛒', founded: '1999', tags: ['E-Commerce', 'Marketplace', 'Fintech'] },
      ],
    },
  };

  const catTemplates = (templates[countryCode] || templates.US)[category] || [];
  return catTemplates.slice(0, count).map(t => ({
    ...t,
    description: `${t.name} is a leading ${category.toLowerCase()} organization serving ${countryCode === 'US' ? 'the United States' : countryCode === 'CA' ? 'Canada' : 'Mexico'} and its communities.`,
    phone: null, email: null, trust_score: 0.85,
  }));
}

module.exports = { enrichOrganization, discoverOrganizations, validateOrganization, categorizeOrganization, processPendingEnrichments, AI_AVAILABLE };
