import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import OrgCard from '../components/OrgCard';
import Spinner from '../components/Spinner';

export default function Home() {
  const [query, setQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const navigate = useNavigate();

  const { data: countries } = useApi(() => api.getCountries(), []);
  const { data: categories, loading: catsLoading } = useApi(() => api.getCategories(), []);
  const { data: featuredRes, loading: featLoading } = useApi(
    () => api.getFeatured(selectedCountry || undefined),
    [selectedCountry]
  );
  const { data: topRes, loading: topLoading } = useApi(
    () => api.getOrganizations({ sort: 'rating', limit: '6', ...(selectedCountry ? { country: selectedCountry } : {}) }),
    [selectedCountry]
  );
  const { data: stats } = useApi(() => api.getStats(), []);
  const { data: locationStats } = useApi(() => api.getLocationStats(), []);

  const featured = featuredRes || [];
  const topRated = topRes?.data || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCountry) params.set('country', selectedCountry);
    navigate(`/search?${params.toString()}`);
  };

  const activeCountry = (countries || []).find((c: any) => c.code === selectedCountry);

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #050520 0%, #0d1140 35%, #0a2a6e 65%, #0066ff 100%)',
        padding: '70px 20px 60px', textAlign: 'center', color: '#fff',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(108,99,255,0.25) 0%, transparent 55%), radial-gradient(circle at 85% 20%, rgba(0,200,150,0.15) 0%, transparent 45%), radial-gradient(circle at 50% 100%, rgba(0,102,255,0.2) 0%, transparent 50%)' }} />
        <div style={{ position: 'relative', maxWidth: 760, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 20, padding: '6px 16px', fontSize: 13, marginBottom: 20, border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)' }}>
            🤖 AI-Powered · 🌎 North America · 🔄 Auto-Updated
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 5.5vw, 58px)', fontWeight: 800, lineHeight: 1.12, marginBottom: 16, letterSpacing: '-1px' }}>
            The Global Directory of<br />
            <span style={{ background: 'linear-gradient(90deg, #60a5fa, #a78bfa, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Trusted Organizations</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.85, marginBottom: 10, lineHeight: 1.65, maxWidth: 580, margin: '0 auto 32px' }}>
            AI-powered discovery of verified government agencies, corporations, nonprofits, healthcare systems, banks, universities, and more — across the United States, Canada, and Mexico.
          </p>

          {/* Country selector */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            <button onClick={() => setSelectedCountry('')} style={{ padding: '8px 18px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.3)', background: !selectedCountry ? 'rgba(255,255,255,0.2)' : 'transparent', color: '#fff', fontWeight: !selectedCountry ? 700 : 400, fontSize: 14, cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
              🌎 All Countries
            </button>
            {(countries || []).map((c: any) => (
              <button key={c.code} onClick={() => setSelectedCountry(selectedCountry === c.code ? '' : c.code)} style={{ padding: '8px 18px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.3)', background: selectedCountry === c.code ? 'rgba(255,255,255,0.2)' : 'transparent', color: '#fff', fontWeight: selectedCountry === c.code ? 700 : 400, fontSize: 14, cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
                {c.flag} {c.name}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearch} style={{ display: 'flex', maxWidth: 600, margin: '0 auto' }}>
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder={`Search ${activeCountry ? activeCountry.name : 'North America'}...`}
              style={{ flex: 1, padding: '16px 20px', fontSize: 16, border: 'none', borderRadius: '14px 0 0 14px', background: 'rgba(255,255,255,0.96)', color: '#1a1a2e' }}
            />
            <button type="submit" style={{ padding: '16px 28px', background: '#0066ff', color: '#fff', borderRadius: '0 14px 14px 0', fontSize: 16, fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Search
            </button>
          </form>

          {/* Stats bar */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 36, flexWrap: 'wrap' }}>
            {[
              { n: stats?.total ?? '—', label: 'Organizations' },
              { n: stats?.countries ?? 3, label: 'Countries' },
              { n: stats?.categories ?? 14, label: 'Categories' },
              { n: stats?.aiEnriched ?? '—', label: 'AI Verified' },
              { n: stats?.totalReviews ?? '—', label: 'Reviews' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: '#93c5fd' }}>{String(s.n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</div>
                <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Country Coverage */}
      {!selectedCountry && (
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px', overflowX: 'auto' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {(locationStats?.byCountry || []).map((c: any) => (
              <button key={c.code} onClick={() => setSelectedCountry(c.code)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 12, border: '1.5px solid #e5e7eb', background: '#f9fafb', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#0066ff'; e.currentTarget.style.background = '#eff6ff'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.background = '#f9fafb'; }}
              >
                <span style={{ fontSize: 24 }}>{c.flag}</span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: '#6b7280' }}>{c.org_count} organizations</div>
                </div>
              </button>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 12, border: '1.5px dashed #d1d5db', background: '#fafafa' }}>
              <span style={{ fontSize: 24 }}>🌍</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#9ca3af' }}>More Coming</div>
                <div style={{ fontSize: 12, color: '#d1d5db' }}>Global expansion</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px' }}>

        {/* AI Badge */}
        <div style={{ background: 'linear-gradient(135deg, #ede9fe, #fce7f3)', border: '1px solid #c4b5fd', borderRadius: 16, padding: '16px 24px', marginBottom: 32, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 32 }}>🤖</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, color: '#5b21b6', marginBottom: 2 }}>AI-Powered Directory Engine</p>
            <p style={{ fontSize: 13, color: '#7c3aed' }}>
              Continuously discovering, validating, and enriching organizational data using Claude AI. {stats?.aiStats?.enriched || 0} organizations AI-verified · {stats?.aiStats?.queuedDiscoveries || 0} in discovery queue
            </p>
          </div>
          <Link to="/search?sort=trust" style={{ background: '#7c3aed', color: '#fff', padding: '10px 18px', borderRadius: 10, fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap' }}>View AI Verified →</Link>
        </div>

        {/* Categories */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>Browse by Sector</h2>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>14 categories covering every major industry</p>
            </div>
            <Link to="/categories" style={{ color: '#0066ff', fontWeight: 600, fontSize: 14 }}>See all →</Link>
          </div>
          {catsLoading ? <Spinner text="Loading..." /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 10 }}>
              {(categories || []).map((cat: any) => (
                <Link key={cat.id} to={`/category/${cat.id}${selectedCountry ? `?country=${selectedCountry}` : ''}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: cat.bg, borderRadius: 14, padding: '14px 6px', textAlign: 'center', border: `1px solid ${cat.color}22`, transition: 'all 0.2s', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 20px ${cat.color}25`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <div style={{ fontSize: 26, marginBottom: 6 }}>{cat.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: cat.color, lineHeight: 1.3 }}>{cat.label}</div>
                    <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 2 }}>{cat.count}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Featured */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>⭐ Featured Organizations</h2>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>{activeCountry ? `Top picks in ${activeCountry.name}` : 'Highlighted across North America'}</p>
            </div>
          </div>
          {featLoading ? <Spinner /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 16 }}>
              {featured.map((org: any) => <OrgCard key={org.id} org={org} />)}
            </div>
          )}
        </section>

        {/* Top Rated */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>🏆 Top Rated</h2>
              <p style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>Highest rated by users {activeCountry ? `in ${activeCountry.name}` : 'across the platform'}</p>
            </div>
            <Link to={`/search?sort=rating${selectedCountry ? `&country=${selectedCountry}` : ''}`} style={{ color: '#0066ff', fontWeight: 600, fontSize: 14 }}>View all →</Link>
          </div>
          {topLoading ? <Spinner /> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 16 }}>
              {topRated.map((org: any, i: number) => (
                <div key={org.id} style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', top: -8, left: 12, zIndex: 1, width: 26, height: 26, borderRadius: '50%', background: i === 0 ? '#f59e0b' : i === 1 ? '#9ca3af' : i === 2 ? '#cd7c3c' : '#e5e7eb', color: i < 3 ? '#fff' : '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, boxShadow: '0 2px 6px rgba(0,0,0,0.15)' }}>{i + 1}</div>
                  <OrgCard org={org} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <div style={{ background: 'linear-gradient(135deg, #0066ff, #6c63ff)', borderRadius: 20, padding: '40px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20, color: '#fff' }}>
          <div>
            <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Is your organization listed?</h3>
            <p style={{ opacity: 0.85, fontSize: 14 }}>Get discovered by millions. Submit your organization for free — our AI will verify and enrich your profile.</p>
          </div>
          <Link to="/admin" style={{ background: '#fff', color: '#0066ff', padding: '14px 28px', borderRadius: 12, fontWeight: 700, fontSize: 15, flexShrink: 0 }}>Add Organization →</Link>
        </div>
      </div>
    </div>
  );
}
