import React from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import Spinner from '../components/Spinner';

export default function CategoriesPage() {
  const { data: categories, loading } = useApi(() => api.getCategories(), []);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px' }}>
      <Link to="/" style={{ color: '#6b7280', fontSize: 14, display: 'inline-block', marginBottom: 24 }}>← Home</Link>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>All Categories</h1>
      <p style={{ color: '#6b7280', marginBottom: 32 }}>Browse organizations by sector</p>

      {loading ? <Spinner /> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {(categories || []).map((cat: any) => (
            <Link key={cat.id} to={`/category/${cat.id}`} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb', transition: 'all 0.2s', height: '100%' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 24px ${cat.color}20`; e.currentTarget.style.borderColor = `${cat.color}50`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.transform = 'none'; }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 16 }}>{cat.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: cat.color }}>{cat.label}</h3>
                <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>{cat.count} organizations</p>
                <div style={{ marginTop: 12, color: cat.color, fontSize: 13, fontWeight: 600 }}>Browse →</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
