import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ORGANIZATIONS, CATEGORIES, Category, Organization } from '../data/organizations';

type Tab = 'dashboard' | 'organizations' | 'add' | 'analytics';

const BLANK_ORG: Omit<Organization, 'id'> = {
  name: '', category: 'Government', description: '', website: '',
  logo: '🏢', location: '', rating: 4.0, reviews: 0,
  verified: false, featured: false, tags: [], phone: '', email: '', founded: '',
};

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [orgs, setOrgs] = useState(ORGANIZATIONS);
  const [form, setForm] = useState({ ...BLANK_ORG });
  const [tagsInput, setTagsInput] = useState('');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const filtered = orgs.filter(o =>
    o.name.toLowerCase().includes(search.toLowerCase()) ||
    o.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    const org: Organization = {
      ...form,
      id: editId || String(Date.now()),
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean),
    };
    if (editId) {
      setOrgs(prev => prev.map(o => o.id === editId ? org : o));
    } else {
      setOrgs(prev => [...prev, org]);
    }
    setForm({ ...BLANK_ORG });
    setTagsInput('');
    setEditId(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setTab('organizations');
  };

  const handleEdit = (org: Organization) => {
    setForm({ ...org });
    setTagsInput(org.tags.join(', '));
    setEditId(org.id);
    setTab('add');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this organization?')) {
      setOrgs(prev => prev.filter(o => o.id !== id));
    }
  };

  const toggleVerified = (id: string) => {
    setOrgs(prev => prev.map(o => o.id === id ? { ...o, verified: !o.verified } : o));
  };

  const stats = {
    total: orgs.length,
    verified: orgs.filter(o => o.verified).length,
    featured: orgs.filter(o => o.featured).length,
    categories: new Set(orgs.map(o => o.category)).size,
  };

  const navItems: { id: Tab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'organizations', label: 'Organizations', icon: '🏢' },
    { id: 'add', label: editId ? 'Edit Org' : 'Add New', icon: '➕' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)', background: '#f5f7fa' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, background: '#fff', borderRight: '1px solid #e5e7eb',
        padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: 4,
        position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflowY: 'auto',
      }}>
        <div style={{ padding: '8px 12px 20px', marginBottom: 4 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase' }}>Admin Panel</div>
        </div>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setTab(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '12px 16px', borderRadius: 12, fontSize: 14, fontWeight: 600,
            background: tab === item.id ? '#eff6ff' : 'transparent',
            color: tab === item.id ? '#0066ff' : '#6b7280',
            border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer',
            transition: 'all 0.15s',
          }}>
            {item.icon} {item.label}
          </button>
        ))}
        <div style={{ marginTop: 'auto', borderTop: '1px solid #e5e7eb', paddingTop: 16 }}>
          <Link to="/" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 16px', borderRadius: 10, fontSize: 13, color: '#6b7280',
          }}>← Back to Site</Link>
        </div>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, padding: '32px 28px', overflowY: 'auto' }}>

        {/* Dashboard */}
        {tab === 'dashboard' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Dashboard</h1>
            <p style={{ color: '#6b7280', marginBottom: 28 }}>Overview of your organization directory</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
              {[
                { label: 'Total Organizations', value: stats.total, icon: '🏢', color: '#0066ff', bg: '#eff6ff' },
                { label: 'Verified', value: stats.verified, icon: '✅', color: '#10b981', bg: '#d1fae5' },
                { label: 'Featured', value: stats.featured, icon: '⭐', color: '#f59e0b', bg: '#fef3c7' },
                { label: 'Categories', value: stats.categories, icon: '🗂', color: '#6c63ff', bg: '#ede9fe' },
              ].map(stat => (
                <div key={stat.label} style={{
                  background: stat.bg, borderRadius: 16, padding: '20px 24px',
                  border: `1px solid ${stat.color}22`,
                }}>
                  <div style={{ fontSize: 32 }}>{stat.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: stat.color, marginTop: 8 }}>{stat.value}</div>
                  <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
              <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Category Breakdown</h2>
              {CATEGORIES.map(cat => {
                const count = orgs.filter(o => o.category === cat.id).length;
                const pct = stats.total ? (count / stats.total) * 100 : 0;
                return (
                  <div key={cat.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                      <span>{cat.icon} {cat.label}</span>
                      <span style={{ fontWeight: 700 }}>{count}</span>
                    </div>
                    <div style={{ height: 6, background: '#f3f4f6', borderRadius: 6 }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: cat.color, borderRadius: 6, transition: 'width 0.5s' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Organizations List */}
        {tab === 'organizations' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <h1 style={{ fontSize: 24, fontWeight: 800 }}>All Organizations</h1>
              <button onClick={() => { setEditId(null); setForm({ ...BLANK_ORG }); setTagsInput(''); setTab('add'); }} style={{
                background: '#0066ff', color: '#fff', padding: '10px 20px',
                borderRadius: 10, fontWeight: 700, fontSize: 14,
              }}>+ Add New</button>
            </div>

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search organizations..."
              style={{
                width: '100%', padding: '12px 16px', borderRadius: 12,
                border: '1.5px solid #e5e7eb', fontSize: 14, marginBottom: 16,
                background: '#fff',
              }}
            />

            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f5f7fa', borderBottom: '1px solid #e5e7eb' }}>
                    {['Organization', 'Category', 'Location', 'Rating', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((org, i) => (
                    <tr key={org.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontSize: 20 }}>{org.logo}</span>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{org.name}</div>
                            <div style={{ fontSize: 12, color: '#9ca3af' }}>{org.website.replace('https://', '')}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{org.category}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13, color: '#6b7280' }}>{org.location}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>
                        <span style={{ color: '#f59e0b' }}>★</span> {org.rating}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {org.verified && <span style={{ fontSize: 11, padding: '2px 8px', background: '#d1fae5', color: '#065f46', borderRadius: 12, fontWeight: 600 }}>Verified</span>}
                          {org.featured && <span style={{ fontSize: 11, padding: '2px 8px', background: '#fef3c7', color: '#92400e', borderRadius: 12, fontWeight: 600 }}>Featured</span>}
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => handleEdit(org)} style={{
                            padding: '5px 10px', background: '#eff6ff', color: '#0066ff',
                            borderRadius: 6, fontSize: 12, fontWeight: 600,
                          }}>Edit</button>
                          <button onClick={() => toggleVerified(org.id)} style={{
                            padding: '5px 10px', background: org.verified ? '#fef3c7' : '#d1fae5',
                            color: org.verified ? '#92400e' : '#065f46',
                            borderRadius: 6, fontSize: 12, fontWeight: 600,
                          }}>{org.verified ? 'Unverify' : 'Verify'}</button>
                          <button onClick={() => handleDelete(org.id)} style={{
                            padding: '5px 10px', background: '#fee2e2', color: '#991b1b',
                            borderRadius: 6, fontSize: 12, fontWeight: 600,
                          }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add/Edit Form */}
        {tab === 'add' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>
              {editId ? 'Edit Organization' : 'Add New Organization'}
            </h1>
            {saved && (
              <div style={{ background: '#d1fae5', border: '1px solid #6ee7b7', borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: '#065f46', fontWeight: 600 }}>
                ✅ Organization saved successfully!
              </div>
            )}

            <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                {[
                  { key: 'name', label: 'Organization Name *', placeholder: 'e.g. Ministry of Health' },
                  { key: 'website', label: 'Official Website *', placeholder: 'https://www.example.gov.sl' },
                  { key: 'phone', label: 'Phone', placeholder: '+232-22-000-000' },
                  { key: 'email', label: 'Email', placeholder: 'info@example.org' },
                  { key: 'location', label: 'Location', placeholder: 'Freetown, Sierra Leone' },
                  { key: 'founded', label: 'Founded Year', placeholder: '1960' },
                  { key: 'logo', label: 'Logo Emoji', placeholder: '🏛️' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>{field.label}</label>
                    <input
                      value={(form as any)[field.key] || ''}
                      onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      style={{
                        width: '100%', padding: '10px 14px', borderRadius: 10,
                        border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb',
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Category *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb' }}
                  >
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Tags (comma-separated)</label>
                  <input
                    value={tagsInput}
                    onChange={e => setTagsInput(e.target.value)}
                    placeholder="e.g. Health, Government, Public"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb' }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Description *</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Brief description of the organization..."
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: 10,
                    border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb',
                    minHeight: 100, resize: 'vertical',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="checkbox" checked={form.verified} onChange={e => setForm(f => ({ ...f, verified: e.target.checked }))} />
                  ✅ Mark as Verified
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
                  ⭐ Feature this Organization
                </label>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button onClick={handleSave} style={{
                  background: '#0066ff', color: '#fff', padding: '14px 32px',
                  borderRadius: 12, fontWeight: 700, fontSize: 15,
                }} disabled={!form.name || !form.website || !form.description}>
                  {editId ? 'Save Changes' : 'Add Organization'}
                </button>
                <button onClick={() => { setForm({ ...BLANK_ORG }); setTagsInput(''); setEditId(null); setTab('organizations'); }} style={{
                  background: '#f5f7fa', color: '#6b7280', padding: '14px 24px',
                  borderRadius: 12, fontWeight: 600, fontSize: 15, border: '1px solid #e5e7eb',
                }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Analytics */}
        {tab === 'analytics' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Analytics</h1>
            <p style={{ color: '#6b7280', marginBottom: 28 }}>Platform performance overview</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
                <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Top Organizations by Reviews</h3>
                {[...orgs].sort((a, b) => b.reviews - a.reviews).slice(0, 8).map((org, i) => (
                  <div key={org.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', width: 16 }}>{i + 1}</span>
                    <span style={{ fontSize: 18 }}>{org.logo}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{org.name}</div>
                      <div style={{ height: 4, background: '#f3f4f6', borderRadius: 4, marginTop: 4 }}>
                        <div style={{
                          height: '100%', borderRadius: 4, background: '#0066ff',
                          width: `${(org.reviews / Math.max(...orgs.map(o => o.reviews))) * 100}%`,
                        }} />
                      </div>
                    </div>
                    <span style={{ fontSize: 12, color: '#6b7280', flexShrink: 0 }}>{org.reviews.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
                <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Top Rated Organizations</h3>
                {[...orgs].sort((a, b) => b.rating - a.rating).slice(0, 8).map((org, i) => (
                  <div key={org.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', width: 16 }}>{i + 1}</span>
                    <span style={{ fontSize: 18 }}>{org.logo}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{org.name}</div>
                      <div style={{ height: 4, background: '#f3f4f6', borderRadius: 4, marginTop: 4 }}>
                        <div style={{
                          height: '100%', borderRadius: 4, background: '#f59e0b',
                          width: `${(org.rating / 5) * 100}%`,
                        }} />
                      </div>
                    </div>
                    <span style={{ fontSize: 12, color: '#f59e0b', flexShrink: 0 }}>★ {org.rating}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
