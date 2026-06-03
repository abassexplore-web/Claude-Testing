import React, { useState, useCallback, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import OrgCard from '../components/OrgCard';
import Spinner from '../components/Spinner';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState<string>(searchParams.get('sort') || 'rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [aiVerified, setAiVerified] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const { data: categories } = useApi(() => api.getCategories(), []);
  const { data: countries } = useApi(() => api.getCountries(), []);
  const { data: regions } = useApi(() => country ? api.getRegions(country) : Promise.resolve([]), [country]);

  const doSearch = useCallback(async () => {
    setLoading(true);
    const params: Record<string, string> = { limit: '100', sort };
    const q = searchParams.get('q') || '';
    if (q) params.q = q;
    if (country) params.country = country;
    if (region) params.region = region;
    if (category) params.category = category;
    if (verifiedOnly) params.verified = 'true';
    if (aiVerified) params.ai_verified = 'true';
    try {
      const res = await api.getOrganizations(params);
      setResults(res.data); setTotal(res.total);
    } catch { }
    setLoading(false);
  }, [searchParams, country, region, category, sort, verifiedOnly, aiVerified]);

  useEffect(() => { doSearch(); }, [doSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const p: Record<string, string> = {};
    if (query.trim()) p.q = query.trim();
    if (country) p.country = country;
    if (sort !== 'rating') p.sort = sort;
    setSearchParams(p);
  };

  const reset = () => {
    setQuery(''); setCountry(''); setRegion(''); setCategory('');
    setSort('rating'); setVerifiedOnly(false); setAiVerified(false); setSearchParams({});
  };

  return (
    <div style={{ maxWidth: 1260, margin: '0 auto', padding: '32px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, marginBottom: 16, display: 'inline-block' }}>← Home</Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800 }}>
          {searchParams.get('q') ? `"${searchParams.get('q')}"` : 'Browse All Organizations'}
          <span style={{ fontSize: 14, color: '#6b7280', fontWeight: 400, marginLeft: 10 }}>{total} results</span>
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 20 }}>
        {/* Filters */}
        <aside>
          <div style={{ background: '#fff', borderRadius: 16, padding: 18, border: '1px solid #e5e7eb', position: 'sticky', top: 80 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 14, fontSize: 14 }}>Filters</h3>
            <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..."
                style={{ width: '100%', padding: '9px 12px', borderRadius: 9, border: '1.5px solid #e5e7eb', fontSize: 13, background: '#f9fafb', marginBottom: 8 }} />
              <button type="submit" style={{ width: '100%', padding: '9px', background: '#0066ff', color: '#fff', borderRadius: 9, fontWeight: 600, fontSize: 13 }}>Search</button>
            </form>

            {/* Country */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Country</label>
              <select value={country} onChange={e => { setCountry(e.target.value); setRegion(''); }} style={{ width: '100%', padding: '9px 10px', borderRadius: 9, border: '1.5px solid #e5e7eb', fontSize: 13, background: '#f9fafb' }}>
                <option value="">🌎 All Countries</option>
                {(countries || []).map((c: any) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
              </select>
            </div>

            {/* Region */}
            {country && (regions || []).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>State / Province</label>
                <select value={region} onChange={e => setRegion(e.target.value)} style={{ width: '100%', padding: '9px 10px', borderRadius: 9, border: '1.5px solid #e5e7eb', fontSize: 13, background: '#f9fafb' }}>
                  <option value="">All Regions</option>
                  {(regions || []).filter((r: any) => r.org_count > 0).map((r: any) => <option key={r.code} value={r.code}>{r.name} ({r.org_count})</option>)}
                </select>
              </div>
            )}

            {/* Category */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', padding: '9px 10px', borderRadius: 9, border: '1.5px solid #e5e7eb', fontSize: 13, background: '#f9fafb' }}>
                <option value="">All Categories</option>
                {(categories || []).map((c: any) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>

            {/* Sort */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Sort By</label>
              {([['rating','Top Rated'],['reviews','Most Reviewed'],['trust','AI Trust Score'],['newest','Recently Added'],['name','Name A-Z']] as const).map(([val, lbl]) => (
                <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6, cursor: 'pointer', fontSize: 13 }}>
                  <input type="radio" checked={sort === val} onChange={() => setSort(val)} /> {lbl}
                </label>
              ))}
            </div>

            {/* Toggles */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontSize: 13 }}>
                <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} /> ✅ Verified Only
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontSize: 13 }}>
                <input type="checkbox" checked={aiVerified} onChange={e => setAiVerified(e.target.checked)} /> 🤖 AI Verified
              </label>
            </div>

            <button onClick={reset} style={{ marginTop: 14, width: '100%', padding: '9px', background: '#f5f7fa', color: '#6b7280', borderRadius: 9, fontWeight: 600, fontSize: 13, border: '1px solid #e5e7eb', cursor: 'pointer' }}>Reset Filters</button>
          </div>
        </aside>

        {/* Results */}
        <div>
          {loading ? <Spinner /> : results.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: 64 }}>🔍</div>
              <h3 style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>No results found</h3>
              <p style={{ color: '#6b7280', marginTop: 8 }}>Try adjusting your filters or search query.</p>
              <button onClick={reset} style={{ marginTop: 16, padding: '10px 24px', background: '#0066ff', color: '#fff', borderRadius: 10, fontWeight: 600, border: 'none', cursor: 'pointer' }}>Clear Filters</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
              {results.map((org: any) => <OrgCard key={org.id} org={org} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
