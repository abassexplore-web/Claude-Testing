import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ORGANIZATIONS, CATEGORIES } from '../data/organizations';
import OrgCard from '../components/OrgCard';

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const featured = ORGANIZATIONS.filter(o => o.featured);
  const topRated = [...ORGANIZATIONS].sort((a, b) => b.rating - a.rating).slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a0a23 0%, #1a1a4e 40%, #0066ff 100%)',
        padding: '60px 20px',
        textAlign: 'center',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(108,99,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,200,150,0.2) 0%, transparent 40%)',
        }} />
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.1)', borderRadius: 20,
            padding: '6px 16px', fontSize: 13, marginBottom: 20,
            border: '1px solid rgba(255,255,255,0.2)',
          }}>
            <span>📍</span> Serving Sierra Leone & Beyond
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>
            Find Trusted Organizations<br />
            <span style={{ color: '#60a5fa' }}>All in One Place</span>
          </h1>
          <p style={{ fontSize: 18, opacity: 0.85, marginBottom: 32, lineHeight: 1.6 }}>
            Discover official websites, contact details, and services for government agencies,
            banks, schools, hospitals, NGOs, and more.
          </p>

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, maxWidth: 540, margin: '0 auto' }}>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search for an organization or category..."
              style={{
                flex: 1, padding: '16px 20px', fontSize: 16,
                border: 'none', borderRadius: '12px 0 0 12px',
                background: 'rgba(255,255,255,0.95)',
              }}
            />
            <button type="submit" style={{
              padding: '16px 24px', background: '#0066ff', color: '#fff',
              borderRadius: '0 12px 12px 0', fontSize: 16, fontWeight: 700,
              border: '2px solid #0066ff',
            }}>Search</button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32, flexWrap: 'wrap' }}>
            {[
              { n: ORGANIZATIONS.length + '+', label: 'Organizations' },
              { n: CATEGORIES.length, label: 'Categories' },
              { n: ORGANIZATIONS.filter(o => o.verified).length, label: 'Verified' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#60a5fa' }}>{stat.n}</div>
                <div style={{ fontSize: 13, opacity: 0.7 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px' }}>

        {/* Categories */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>Browse by Category</h2>
            <Link to="/categories" style={{ color: '#0066ff', fontWeight: 600, fontSize: 14 }}>See all →</Link>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gap: 12,
          }}>
            {CATEGORIES.map(cat => {
              const count = ORGANIZATIONS.filter(o => o.category === cat.id).length;
              return (
                <Link key={cat.id} to={`/category/${cat.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: cat.bg,
                    borderRadius: 16,
                    padding: '16px 8px',
                    textAlign: 'center',
                    border: `1px solid ${cat.color}22`,
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 20px ${cat.color}25`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: cat.color }}>{cat.label}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{count} orgs</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>⭐ Featured Organizations</h2>
              <p style={{ fontSize: 14, color: '#6b7280', marginTop: 2 }}>Highlighted trusted organizations in your area</p>
            </div>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 16,
          }}>
            {featured.map(org => <OrgCard key={org.id} org={org} />)}
          </div>
        </section>

        {/* Top Rated */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>🏆 Top Rated</h2>
              <p style={{ fontSize: 14, color: '#6b7280', marginTop: 2 }}>Highest rated organizations by users</p>
            </div>
            <Link to="/search" style={{ color: '#0066ff', fontWeight: 600, fontSize: 14 }}>View all →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {topRated.map((org, i) => (
              <div key={org.id} style={{ position: 'relative' }}>
                <div style={{
                  position: 'absolute', top: -8, left: 12, zIndex: 1,
                  width: 28, height: 28, borderRadius: '50%',
                  background: i === 0 ? '#f59e0b' : i === 1 ? '#9ca3af' : i === 2 ? '#cd7c3c' : '#e5e7eb',
                  color: i < 3 ? '#fff' : '#6b7280',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 800, boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                }}>{i + 1}</div>
                <OrgCard org={org} />
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section>
          <div style={{
            background: 'linear-gradient(135deg, #0066ff, #6c63ff)',
            borderRadius: 20,
            padding: '40px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 20,
            color: '#fff',
          }}>
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Is your organization listed?</h3>
              <p style={{ opacity: 0.85, fontSize: 15 }}>Help people find your official website. Submit your organization for free.</p>
            </div>
            <Link to="/admin" style={{
              background: '#fff', color: '#0066ff',
              padding: '14px 28px', borderRadius: 12,
              fontWeight: 700, fontSize: 15, flexShrink: 0,
            }}>Add Organization →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
