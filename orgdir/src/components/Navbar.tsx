import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e5e7eb',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', gap: 16, height: 64 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #0066ff, #6c63ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18,
          }}>🌐</div>
          <span style={{ fontWeight: 800, fontSize: 20, color: '#1a1a2e', letterSpacing: '-0.5px' }}>
            OrgDir<span style={{ color: '#0066ff' }}>SL</span>
          </span>
        </Link>

        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 480, display: 'flex' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search organizations, categories..."
              style={{
                width: '100%',
                padding: '10px 16px 10px 40px',
                border: '1.5px solid #e5e7eb',
                borderRadius: 24,
                fontSize: 14,
                background: '#f5f7fa',
                transition: 'all 0.2s',
              }}
              onFocus={e => { e.target.style.borderColor = '#0066ff'; e.target.style.background = '#fff'; }}
              onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.background = '#f5f7fa'; }}
            />
          </div>
        </form>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 'auto' }}>
          <Link to="/categories" style={{
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 500,
            color: '#6b7280', display: 'none',
          }}>Categories</Link>
          <Link to="/admin" style={{
            padding: '8px 16px', borderRadius: 8, fontSize: 14, fontWeight: 600,
            background: '#0066ff', color: '#fff',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = '#0052cc')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0066ff')}
          >Admin</Link>
        </div>
      </div>
    </nav>
  );
}
