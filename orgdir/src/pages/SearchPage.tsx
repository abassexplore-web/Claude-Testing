import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import OrgCard from '../components/OrgCard';
import Spinner from '../components/Spinner';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [sort, setSort] = useState<'rating' | 'reviews' | 'name'>('rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const { data: categories } = useApi(() => api.getCategories(), []);
  const { data: locations } = useApi(() => api.getLocations(), []);

  const [results, setResults] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = { limit: '100', sort };
    const q = searchParams.get('q') || '';
    if (q) params.q = q;
    if (selectedCategory) params.category = selectedCategory;
    if (selectedLocation) params.location = selectedLocation;
    if (verifiedOnly) params.verified = 'true';
    try {
      const res = await api.getOrganizations(params);
      setResults(res.data);
      setTotal(res.total);
    } catch { }
    setLoading(false);
  }, [searchParams, selectedCategory, selectedLocation, sort, verifiedOnly]);

  useEffect(() => { search(); }, [search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const reset = () => {
    setQuery(''); setSelectedCategory(''); setSelectedLocation('');
    setSort('rating'); setVerifiedOnly(false); setSearchParams({});
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, marginBottom: 20, display: 'inline-block' }}>← Home</Link>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20 }}>
        {searchParams.get('q') ? `Results for "${searchParams.get('q')}"` : 'Browse All Organizations'}
        <span style={{ fontSize: 16, color: '#6b7280', fontWeight: 400, marginLeft: 10 }}>{total} found</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
        {/* Filters */}
        <aside>
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #e5e7eb', position: 'sticky', top: 80 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Filters</h3>
            <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..."
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa', marginBottom: 8 }} />
              <button type="submit" style={{ width: '100%', padding: '10px', background: '#0066ff', color: '#fff', borderRadius: 10, fontWeight: 600, fontSize: 14 }}>Search</button>
            </form>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Category</label>
              <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa' }}>
                <option value="">All Categories</option>
                {(categories || []).map((c: any) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Location</label>
              <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f5f7fa' }}>
                <option value="">All Locations</option>
                {(locations || []).map((l: string) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Sort By</label>
              {([['rating', 'Top Rated'], ['reviews', 'Most Reviewed'], ['name', 'Name (A-Z)']] as const).map(([val, lbl]) => (
                <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="radio" checked={sort === val} onChange={() => setSort(val as any)} /> {lbl}
                </label>
              ))}
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} /> ✅ Verified Only
            </label>

            <button onClick={reset} style={{ marginTop: 16, width: '100%', padding: '10px', background: '#f5f7fa', color: '#6b7280', borderRadius: 10, fontWeight: 600, fontSize: 14, border: '1px solid #e5e7eb' }}>Reset</button>
          </div>
        </aside>

        {/* Results */}
        <div>
          {loading ? <Spinner /> : results.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: 64 }}>🔍</div>
              <h3 style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>No results found</h3>
              <p style={{ color: '#6b7280', marginTop: 8 }}>Try adjusting your filters.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {results.map((org: any) => <OrgCard key={org.id} org={org} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
