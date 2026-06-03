import React from 'react';
import { Link } from 'react-router-dom';

interface Props { org: any; size?: 'normal' | 'large'; }

function Stars({ rating }: { rating: number }) {
  const r = Number(rating) || 0;
  return (
    <span>
      <span style={{ color: '#f59e0b', fontSize: 12 }}>{'★'.repeat(Math.floor(r))}{'☆'.repeat(5 - Math.floor(r))}</span>
      <span style={{ color: '#9ca3af', fontSize: 11, marginLeft: 3 }}>{r.toFixed(1)}</span>
    </span>
  );
}

function TrustBadge({ score, source }: { score: number; source: string }) {
  if (!score && source !== 'ai_discovered' && source !== 'ai_enriched') return null;
  const pct = Math.round((score || 0) * 100);
  const color = pct >= 90 ? '#10b981' : pct >= 70 ? '#f59e0b' : '#9ca3af';
  return (
    <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 10, background: `${color}18`, color, fontWeight: 700, border: `1px solid ${color}30` }}>
      🤖 {pct}% trust
    </span>
  );
}

export default function OrgCard({ org, size = 'normal' }: Props) {
  const isLarge = size === 'large';
  const reviewCount = org.review_count ?? org.reviews ?? 0;
  const tags: string[] = Array.isArray(org.tags) ? org.tags : [];

  return (
    <Link to={`/org/${org.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div style={{
        background: '#fff', borderRadius: 16, padding: isLarge ? 24 : 16,
        border: '1px solid #e5e7eb', transition: 'all 0.2s', cursor: 'pointer',
        height: '100%', display: 'flex', flexDirection: 'column', gap: 10,
        position: 'relative', overflow: 'hidden',
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,102,255,0.11)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = '#bfdbfe'; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = '#e5e7eb'; }}
      >
        {/* Badges */}
        <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 4 }}>
          {org.featured && <span style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)', color:'#fff', fontSize:9, fontWeight:700, padding:'2px 7px', borderRadius:10 }}>FEATURED</span>}
          {org.data_source === 'ai_discovered' && <span style={{ background:'#ede9fe', color:'#7c3aed', fontSize:9, fontWeight:700, padding:'2px 7px', borderRadius:10 }}>AI DISCOVERED</span>}
        </div>

        <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
          <div style={{ width: isLarge ? 60 : 46, height: isLarge ? 60 : 46, borderRadius: 12, background: '#f5f7fa', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isLarge ? 28 : 22, flexShrink: 0, border: '1px solid #e5e7eb' }}>{org.logo}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: isLarge ? 16 : 14, fontWeight: 700, color: '#1a1a2e', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '90%' }}>{org.name}</h3>
              {org.verified && <span title="Verified" style={{ fontSize: 12, flexShrink: 0 }}>✅</span>}
            </div>
            <div style={{ fontSize: 11, color: '#6b7280', marginTop: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
              {org.country_flag && <span>{org.country_flag}</span>}
              📍 {org.city ? `${org.city}, ` : ''}{org.country_code}
            </div>
            <div style={{ marginTop: 3, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Stars rating={org.rating} />
              <span style={{ fontSize: 10, color: '#9ca3af' }}>({Number(reviewCount).toLocaleString()})</span>
              <TrustBadge score={org.ai_trust_score} source={org.data_source} />
            </div>
          </div>
        </div>

        <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden', flex: 1 }}>
          {org.ai_summary || org.description}
        </p>

        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {tags.slice(0, 3).map((tag: string) => (
            <span key={tag} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 20, background: '#f0f4ff', color: '#0066ff', fontWeight: 500 }}>{tag}</span>
          ))}
        </div>

        <div style={{ marginTop: 'auto', padding: '7px 11px', background: '#f8faff', borderRadius: 8, fontSize: 11, color: '#0066ff', fontWeight: 600, border: '1px solid #dbeafe', display: 'flex', alignItems: 'center', gap: 4 }}>
          🔗 {(org.website || '').replace('https://', '').replace('http://', '')}
        </div>
      </div>
    </Link>
  );
}
