import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ORGANIZATIONS, CATEGORIES, Category } from '../data/organizations';
import OrgCard from '../components/OrgCard';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [sort, setSort] = useState<'rating' | 'reviews' | 'name'>('rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const q = searchParams.get('q') || '';

  const locations = Array.from(new Set(ORGANIZATIONS.map(o => o.location)));

  let results = ORGANIZATIONS.filter(org => {
    const matchesQ = !q || [org.name, org.description, org.category, ...org.tags]
      .some(f => f.toLowerCase().includes(q.toLowerCase()));
    const matchesCat = !selectedCategory || org.category === selectedCategory;
    const matchesLoc = !selectedLocation || org.location === selectedLocation;
    const matchesVerified = !verifiedOnly || org.verified;
    return matchesQ && matchesCat && matchesLoc && matchesVerified;
  });

  if (sort === 'rating') results = [...results].sort((a, b) => b.rating - a.rating);
  else if (sort === 'reviews') results = [...results].sort((a, b) => b.reviews - a.reviews);
  else results = [...results].sort((a, b) => a.name.localeCompare(b.name));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, marginBottom: 20, display: 'inline-block' }}>← Home</Link>

      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20 }}>
        {q ? `Results for "${q}"` : 'Browse All Organizations'}
        <span style={{ fontSize: 16, color: '#6b7280', fontWeight: 400, marginLeft: 10 }}>{results.length} found</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
        {/* Filters Sidebar */}
        <aside>
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #e5e7eb', position: 'sticky', top: 80 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Filters</h3>

            {/* Search */}
            <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search..."
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: 10,
                  border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa',
                }}
              />
              <button type="submit" style={{
                marginTop: 8, width: '100%', padding: '10px',
                background: '#0066ff', color: '#fff', borderRadius: 10, fontWeight: 600, fontSize: 14,
              }}>Search</button>
            </form>

            {/* Category */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Category</label>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value as Category | '')}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 10,
                  border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa',
                }}
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>

            {/* Location */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Location</label>
              <select
                value={selectedLocation}
                onChange={e => setSelectedLocation(e.target.value)}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: 10,
                  border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa',
                }}
              >
                <option value="">All Locations</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            {/* Sort */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Sort By</label>
              {(['rating', 'reviews', 'name'] as const).map(s => (
                <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="radio" checked={sort === s} onChange={() => setSort(s)} />
                  {s === 'rating' ? 'Top Rated' : s === 'reviews' ? 'Most Reviewed' : 'Name (A-Z)'}
                </label>
              ))}
            </div>

            {/* Verified */}
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} />
              ✅ Verified Only
            </label>

            {/* Reset */}
            <button onClick={() => {
              setQuery(''); setSelectedCategory(''); setSelectedLocation('');
              setSort('rating'); setVerifiedOnly(false); setSearchParams({});
            }} style={{
              marginTop: 16, width: '100%', padding: '10px',
              background: '#f5f7fa', color: '#6b7280', borderRadius: 10, fontWeight: 600, fontSize: 14,
              border: '1px solid #e5e7eb',
            }}>Reset Filters</button>
          </div>
        </aside>

        {/* Results */}
        <div>
          {results.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: 64 }}>🔍</div>
              <h3 style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>No results found</h3>
              <p style={{ color: '#6b7280', marginTop: 8 }}>Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {results.map(org => <OrgCard key={org.id} org={org} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
