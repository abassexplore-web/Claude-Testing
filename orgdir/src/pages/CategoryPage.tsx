import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import OrgCard from '../components/OrgCard';
import Spinner, { ErrorState } from '../components/Spinner';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [sort, setSort] = useState<'rating' | 'reviews' | 'name'>('rating');

  const { data: cat, loading: catLoading } = useApi(() => api.getCategory(category!), [category]);
  const { data: res, loading: orgsLoading, error } = useApi(
    () => api.getOrganizations({ category: category!, sort, limit: '100' }),
    [category, sort]
  );

  const orgs = res?.data || [];

  if (catLoading) return <Spinner text="Loading category..." />;
  if (!cat) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h2>Category not found</h2>
      <Link to="/" style={{ color: '#0066ff', marginTop: 12, display: 'inline-block' }}>← Back</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>← Back to Home</Link>

      <div style={{ background: cat.bg, borderRadius: 20, padding: '32px 28px', marginBottom: 28, border: `1px solid ${cat.color}22`, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: 18, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, boxShadow: `0 4px 16px ${cat.color}30` }}>{cat.icon}</div>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: cat.color }}>{cat.label}</h1>
          <p style={{ color: '#6b7280', marginTop: 4 }}>{cat.count} organizations in this category</p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700 }}>All {cat.label} Organizations</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['rating', 'reviews', 'name'] as const).map(s => (
            <button key={s} onClick={() => setSort(s)} style={{ padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, background: sort === s ? '#0066ff' : '#fff', color: sort === s ? '#fff' : '#6b7280', border: `1px solid ${sort === s ? '#0066ff' : '#e5e7eb'}`, transition: 'all 0.15s' }}>
              {s === 'rating' ? 'Top Rated' : s === 'reviews' ? 'Most Reviewed' : 'A-Z'}
            </button>
          ))}
        </div>
      </div>

      {orgsLoading ? <Spinner /> : error ? <ErrorState message={error} /> : orgs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7280' }}>
          <div style={{ fontSize: 48 }}>{cat.icon}</div>
          <p style={{ marginTop: 16 }}>No organizations yet in this category.</p>
          <Link to="/admin" style={{ color: '#0066ff', marginTop: 8, display: 'inline-block', fontWeight: 600 }}>Add one →</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {orgs.map((org: any) => <OrgCard key={org.id} org={org} />)}
        </div>
      )}
    </div>
  );
}
