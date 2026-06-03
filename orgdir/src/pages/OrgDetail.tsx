import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ORGANIZATIONS, CATEGORIES } from '../data/organizations';
import OrgCard from '../components/OrgCard';

export default function OrgDetail() {
  const { id } = useParams<{ id: string }>();
  const org = ORGANIZATIONS.find(o => o.id === id);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState<{ name: string; text: string; rating: number; date: string }[]>([
    { name: 'Amara K.', text: 'Very helpful organization, easy to reach.', rating: 5, date: '2024-11-10' },
    { name: 'Mohamed B.', text: 'Good services but response time could improve.', rating: 4, date: '2024-10-22' },
  ]);

  if (!org) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ fontSize: 64 }}>🔍</div>
      <h2 style={{ fontSize: 24, marginTop: 16 }}>Organization not found</h2>
      <Link to="/" style={{ color: '#0066ff', marginTop: 12, display: 'inline-block' }}>← Back to Home</Link>
    </div>
  );

  const cat = CATEGORIES.find(c => c.id === org.category);
  const related = ORGANIZATIONS.filter(o => o.category === org.category && o.id !== org.id).slice(0, 3);

  const submitReview = () => {
    if (!reviewText.trim()) return;
    setReviews(prev => [{ name: 'You', text: reviewText, rating: reviewRating, date: new Date().toISOString().slice(0, 10) }, ...prev]);
    setReviewText('');
    setReviewRating(5);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>
        ← Back to Home
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
        {/* Main */}
        <div>
          {/* Header */}
          <div style={{ background: '#fff', borderRadius: 20, padding: 28, border: '1px solid #e5e7eb', marginBottom: 20 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{
                width: 80, height: 80, borderRadius: 18,
                background: cat?.bg || '#f5f7fa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 40, border: '1px solid #e5e7eb', flexShrink: 0,
              }}>{org.logo}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1a1a2e' }}>{org.name}</h1>
                  {org.verified && <span style={{
                    background: '#d1fae5', color: '#065f46',
                    fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                  }}>✓ Verified</span>}
                  {org.featured && <span style={{
                    background: '#fef3c7', color: '#92400e',
                    fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                  }}>⭐ Featured</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, flexWrap: 'wrap' }}>
                  <span style={{
                    background: cat?.bg, color: cat?.color,
                    fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
                  }}>{cat?.icon} {org.category}</span>
                  <span style={{ color: '#6b7280', fontSize: 14 }}>📍 {org.location}</span>
                  {org.founded && <span style={{ color: '#6b7280', fontSize: 14 }}>🗓 Est. {org.founded}</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <span style={{ color: '#f59e0b', fontSize: 18 }}>{'★'.repeat(Math.floor(org.rating))}</span>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{org.rating}</span>
                  <span style={{ color: '#9ca3af', fontSize: 14 }}>({org.reviews.toLocaleString()} reviews)</span>
                </div>
              </div>
            </div>

            <p style={{ marginTop: 20, fontSize: 15, color: '#374151', lineHeight: 1.7 }}>{org.description}</p>

            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              {org.tags.map(tag => (
                <span key={tag} style={{
                  background: '#f0f4ff', color: '#0066ff',
                  fontSize: 12, fontWeight: 500, padding: '5px 12px', borderRadius: 20,
                }}>{tag}</span>
              ))}
            </div>

            <a href={org.website} target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              marginTop: 20, background: '#0066ff', color: '#fff',
              padding: '14px 28px', borderRadius: 12, fontWeight: 700, fontSize: 15,
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#0052cc'}
              onMouseLeave={e => e.currentTarget.style.background = '#0066ff'}
            >🔗 Visit Official Website</a>
          </div>

          {/* Contact */}
          {(org.phone || org.email) && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb', marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Contact Information</h2>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                {org.phone && (
                  <a href={`tel:${org.phone}`} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 20px', background: '#f5f7fa', borderRadius: 12,
                    color: '#1a1a2e', fontWeight: 500,
                  }}>📞 {org.phone}</a>
                )}
                {org.email && (
                  <a href={`mailto:${org.email}`} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 20px', background: '#f5f7fa', borderRadius: 12,
                    color: '#1a1a2e', fontWeight: 500,
                  }}>✉️ {org.email}</a>
                )}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb', marginBottom: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>User Reviews</h2>

            {/* Add Review */}
            <div style={{ background: '#f5f7fa', borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <p style={{ fontWeight: 600, marginBottom: 10, fontSize: 14 }}>Leave a Review</p>
              <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => setReviewRating(s)} style={{
                    fontSize: 22, background: 'none',
                    color: s <= reviewRating ? '#f59e0b' : '#d1d5db',
                  }}>★</button>
                ))}
              </div>
              <textarea
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                placeholder="Share your experience..."
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 10,
                  border: '1px solid #e5e7eb', resize: 'vertical', minHeight: 80,
                  fontSize: 14, background: '#fff',
                }}
              />
              <button onClick={submitReview} style={{
                marginTop: 10, background: '#0066ff', color: '#fff',
                padding: '10px 20px', borderRadius: 8, fontWeight: 600, fontSize: 14,
              }}>Submit Review</button>
            </div>

            {/* Review List */}
            {reviews.map((rev, i) => (
              <div key={i} style={{ padding: '16px 0', borderTop: i > 0 ? '1px solid #e5e7eb' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%', background: '#e0e7ff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, color: '#4338ca', fontSize: 13,
                    }}>{rev.name[0]}</div>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{rev.name}</span>
                    <span style={{ color: '#f59e0b', fontSize: 13 }}>{'★'.repeat(rev.rating)}</span>
                  </div>
                  <span style={{ color: '#9ca3af', fontSize: 12 }}>{rev.date}</span>
                </div>
                <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.6 }}>{rev.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #e5e7eb', marginBottom: 16 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Quick Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: '🌐', label: 'Website', val: org.website.replace('https://', ''), href: org.website },
                { icon: '📍', label: 'Location', val: org.location },
                { icon: '🗂', label: 'Category', val: org.category },
                ...(org.founded ? [{ icon: '🗓', label: 'Founded', val: org.founded }] : []),
                { icon: '⭐', label: 'Rating', val: `${org.rating}/5 (${org.reviews.toLocaleString()} reviews)` },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14 }}>
                  <span style={{ width: 22, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ color: '#9ca3af', fontSize: 11, fontWeight: 600, textTransform: 'uppercase' }}>{item.label}</div>
                    {(item as any).href
                      ? <a href={(item as any).href} target="_blank" rel="noopener noreferrer" style={{ color: '#0066ff' }}>{item.val}</a>
                      : <div style={{ color: '#1a1a2e', fontWeight: 500 }}>{item.val}</div>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Related Organizations</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {related.map(rel => (
                  <Link key={rel.id} to={`/org/${rel.id}`} style={{
                    display: 'flex', gap: 10, alignItems: 'center',
                    padding: 10, background: '#f5f7fa', borderRadius: 10,
                    transition: 'background 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = '#e0e7ff'}
                    onMouseLeave={e => e.currentTarget.style.background = '#f5f7fa'}
                  >
                    <span style={{ fontSize: 24 }}>{rel.logo}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{rel.name}</div>
                      <div style={{ fontSize: 11, color: '#6b7280' }}>{rel.location}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
