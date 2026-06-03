import React from 'react';
import { Link } from 'react-router-dom';
import { Organization } from '../data/organizations';

interface Props {
  org: Organization;
  size?: 'normal' | 'large';
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ color: '#f59e0b', fontSize: 12 }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#6b7280', marginLeft: 4 }}>{rating.toFixed(1)}</span>
    </span>
  );
}

export default function OrgCard({ org, size = 'normal' }: Props) {
  const isLarge = size === 'large';
  return (
    <Link to={`/org/${org.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: isLarge ? 24 : 16,
        border: '1px solid #e5e7eb',
        transition: 'all 0.2s',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,102,255,0.12)';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.borderColor = '#c7d7fd';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.borderColor = '#e5e7eb';
        }}
      >
        {org.featured && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: 'linear-gradient(135deg, #f59e0b, #f97316)',
            color: '#fff', fontSize: 10, fontWeight: 700,
            padding: '2px 8px', borderRadius: 12,
          }}>FEATURED</div>
        )}

        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{
            width: isLarge ? 60 : 48, height: isLarge ? 60 : 48,
            borderRadius: 12, background: '#f5f7fa',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: isLarge ? 28 : 22, flexShrink: 0,
            border: '1px solid #e5e7eb',
          }}>{org.logo}</div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <h3 style={{
                fontSize: isLarge ? 17 : 15,
                fontWeight: 700, color: '#1a1a2e',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>{org.name}</h3>
              {org.verified && <span title="Verified" style={{ fontSize: 14, flexShrink: 0 }}>✅</span>}
            </div>
            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
              📍 {org.location}
            </div>
            <StarRating rating={org.rating} />
            <span style={{ fontSize: 11, color: '#9ca3af', marginLeft: 4 }}>({org.reviews.toLocaleString()})</span>
          </div>
        </div>

        <p style={{
          fontSize: 13, color: '#6b7280', lineHeight: 1.5,
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical' as const, overflow: 'hidden',
        }}>{org.description}</p>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {org.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{
              fontSize: 11, padding: '3px 8px', borderRadius: 20,
              background: '#f0f4ff', color: '#0066ff', fontWeight: 500,
            }}>{tag}</span>
          ))}
        </div>

        <div style={{
          marginTop: 'auto',
          padding: '8px 12px',
          background: '#f0f4ff',
          borderRadius: 8,
          fontSize: 12,
          color: '#0066ff',
          fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>🔗 {org.website.replace('https://', '')}</div>
      </div>
    </Link>
  );
}
