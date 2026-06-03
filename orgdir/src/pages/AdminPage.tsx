import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import Spinner from '../components/Spinner';

type Tab = 'dashboard' | 'organizations' | 'add' | 'analytics';

const BLANK = { name: '', category: 'Government', description: '', website: '', logo: '🏢', location: '', verified: false, featured: false, phone: '', email: '', founded: '', tags: '' };

// ── Login Screen ────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { token } = await api.login(form.username, form.password);
      localStorage.setItem('admin_token', token);
      onLogin();
    } catch (e: any) {
      setError(e.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f7fa' }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 40, border: '1px solid #e5e7eb', width: '100%', maxWidth: 400, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🔐</div>
          <h1 style={{ fontSize: 22, fontWeight: 800 }}>Admin Login</h1>
          <p style={{ color: '#6b7280', fontSize: 14, marginTop: 4 }}>Sign in to manage the directory</p>
        </div>
        <form onSubmit={submit}>
          {[['username', 'Username', 'text'], ['password', 'Password', 'password']].map(([k, l, t]) => (
            <div key={k} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>{l}</label>
              <input type={t} value={(form as any)[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} required
                style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14 }} />
            </div>
          ))}
          {error && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 12 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#0066ff', color: '#fff', borderRadius: 12, fontWeight: 700, fontSize: 15 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: 12, marginTop: 16 }}>Default: admin / admin123</p>
      </div>
    </div>
  );
}

// ── Admin Dashboard ─────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(() => !!localStorage.getItem('admin_token'));
  const [tab, setTab] = useState<Tab>('dashboard');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ ...BLANK });
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const { data: stats, reload: reloadStats } = useApi(() => api.getStats(), [authed]);
  const { data: orgsRes, reload: reloadOrgs, loading: orgsLoading } = useApi(
    () => api.getOrganizations({ limit: '200', sort: 'newest' }), [authed]
  );
  const { data: categories } = useApi(() => api.getCategories(), []);

  const orgs = orgsRes?.data || [];
  const filtered = orgs.filter((o: any) => o.name.toLowerCase().includes(search.toLowerCase()) || o.category.toLowerCase().includes(search.toLowerCase()));

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3500); };

  const logout = () => { localStorage.removeItem('admin_token'); setAuthed(false); };

  const handleSave = async () => {
    if (!form.name || !form.website || !form.description || !form.location) {
      showToast('❌ Name, website, description and location are required'); return;
    }
    setSaving(true);
    try {
      const payload = { ...form, tags: form.tags.split(',').map((t: string) => t.trim()).filter(Boolean) };
      if (editId) { await api.updateOrganization(editId, payload); showToast('✅ Organization updated'); }
      else { await api.createOrganization(payload); showToast('✅ Organization added'); }
      setForm({ ...BLANK }); setEditId(null); setTab('organizations');
      reloadOrgs(); reloadStats();
    } catch (e: any) { showToast(`❌ ${e.message}`); }
    setSaving(false);
  };

  const handleEdit = (org: any) => {
    setForm({ name: org.name, category: org.category, description: org.description, website: org.website, logo: org.logo, location: org.location, verified: Boolean(org.verified), featured: Boolean(org.featured), phone: org.phone || '', email: org.email || '', founded: org.founded || '', tags: (org.tags || []).join(', ') });
    setEditId(String(org.id));
    setTab('add');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this organization? This cannot be undone.')) return;
    setDeleting(id);
    try { await api.deleteOrganization(id); reloadOrgs(); reloadStats(); showToast('✅ Deleted'); }
    catch (e: any) { showToast(`❌ ${e.message}`); }
    setDeleting(null);
  };

  const handleToggleVerify = async (id: string) => {
    try { await api.toggleVerify(id); reloadOrgs(); }
    catch (e: any) { showToast(`❌ ${e.message}`); }
  };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  const navItems: { id: Tab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'organizations', label: 'Organizations', icon: '🏢' },
    { id: 'add', label: editId ? 'Edit Org' : 'Add New', icon: '➕' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)', background: '#f5f7fa' }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: 80, right: 20, background: '#1a1a2e', color: '#fff', padding: '12px 20px', borderRadius: 12, zIndex: 999, fontSize: 14, fontWeight: 600, boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
          {toast}
        </div>
      )}

      {/* Sidebar */}
      <aside style={{ width: 220, background: '#fff', borderRight: '1px solid #e5e7eb', padding: '24px 12px', display: 'flex', flexDirection: 'column', gap: 4, position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflowY: 'auto' }}>
        <div style={{ padding: '8px 12px 20px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase' }}>Admin Panel</div>
        </div>
        {navItems.map(item => (
          <button key={item.id} onClick={() => { if (item.id !== 'add') { setEditId(null); setForm({ ...BLANK }); } setTab(item.id); }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 12, fontSize: 14, fontWeight: 600, background: tab === item.id ? '#eff6ff' : 'transparent', color: tab === item.id ? '#0066ff' : '#6b7280', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
            {item.icon} {item.label}
          </button>
        ))}
        <div style={{ marginTop: 'auto', borderTop: '1px solid #e5e7eb', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 10, fontSize: 13, color: '#6b7280' }}>← Back to Site</Link>
          <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 10, fontSize: 13, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>🚪 Sign Out</button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: '32px 28px', overflowY: 'auto' }}>

        {/* Dashboard */}
        {tab === 'dashboard' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Dashboard</h1>
            <p style={{ color: '#6b7280', marginBottom: 28 }}>Overview of your organization directory</p>
            {!stats ? <Spinner /> : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
                  {[
                    { label: 'Total Organizations', value: stats.total, icon: '🏢', color: '#0066ff', bg: '#eff6ff' },
                    { label: 'Verified', value: stats.verified, icon: '✅', color: '#10b981', bg: '#d1fae5' },
                    { label: 'Featured', value: stats.featured, icon: '⭐', color: '#f59e0b', bg: '#fef3c7' },
                    { label: 'Total Reviews', value: stats.totalReviews, icon: '💬', color: '#6c63ff', bg: '#ede9fe' },
                    { label: 'Locations', value: stats.locations, icon: '📍', color: '#0ea5e9', bg: '#e0f2fe' },
                  ].map(s => (
                    <div key={s.label} style={{ background: s.bg, borderRadius: 16, padding: '20px 24px', border: `1px solid ${s.color}22` }}>
                      <div style={{ fontSize: 28 }}>{s.icon}</div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginTop: 8 }}>{s.value}</div>
                      <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
                  <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Category Breakdown</h2>
                  {stats.byCategory.map((row: any) => {
                    const pct = stats.total ? (row.count / stats.total) * 100 : 0;
                    const cat = (categories || []).find((c: any) => c.id === row.category);
                    return (
                      <div key={row.category} style={{ marginBottom: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                          <span>{cat?.icon} {row.category}</span>
                          <span style={{ fontWeight: 700 }}>{row.count} <span style={{ color: '#9ca3af', fontWeight: 400 }}>· ★ {Number(row.avg_rating).toFixed(1)}</span></span>
                        </div>
                        <div style={{ height: 6, background: '#f3f4f6', borderRadius: 6 }}>
                          <div style={{ height: '100%', width: `${pct}%`, background: cat?.color || '#0066ff', borderRadius: 6 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* Organizations Table */}
        {tab === 'organizations' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <h1 style={{ fontSize: 24, fontWeight: 800 }}>All Organizations</h1>
              <button onClick={() => { setEditId(null); setForm({ ...BLANK }); setTab('add'); }} style={{ background: '#0066ff', color: '#fff', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: 14 }}>+ Add New</button>
            </div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search organizations..."
              style={{ width: '100%', padding: '12px 16px', borderRadius: 12, border: '1.5px solid #e5e7eb', fontSize: 14, marginBottom: 16, background: '#fff' }} />

            {orgsLoading ? <Spinner /> : (
              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
                  <thead>
                    <tr style={{ background: '#f5f7fa', borderBottom: '1px solid #e5e7eb' }}>
                      {['Organization', 'Category', 'Location', 'Rating', 'Status', 'Actions'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((org: any, i: number) => (
                      <tr key={org.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 20 }}>{org.logo}</span>
                            <div>
                              <div style={{ fontWeight: 600, fontSize: 14 }}>{org.name}</div>
                              <div style={{ fontSize: 12, color: '#9ca3af' }}>{org.website.replace('https://', '').replace('http://', '')}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px', fontSize: 13 }}>{org.category}</td>
                        <td style={{ padding: '12px 16px', fontSize: 13, color: '#6b7280' }}>{org.location}</td>
                        <td style={{ padding: '12px 16px', fontSize: 13 }}><span style={{ color: '#f59e0b' }}>★</span> {org.rating} <span style={{ color: '#9ca3af', fontSize: 11 }}>({org.review_count})</span></td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                            {org.verified && <span style={{ fontSize: 11, padding: '2px 8px', background: '#d1fae5', color: '#065f46', borderRadius: 12, fontWeight: 600 }}>Verified</span>}
                            {org.featured && <span style={{ fontSize: 11, padding: '2px 8px', background: '#fef3c7', color: '#92400e', borderRadius: 12, fontWeight: 600 }}>Featured</span>}
                          </div>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <button onClick={() => handleEdit(org)} style={{ padding: '5px 10px', background: '#eff6ff', color: '#0066ff', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>Edit</button>
                            <button onClick={() => handleToggleVerify(String(org.id))} style={{ padding: '5px 10px', background: org.verified ? '#fef3c7' : '#d1fae5', color: org.verified ? '#92400e' : '#065f46', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                              {org.verified ? 'Unverify' : 'Verify'}
                            </button>
                            <button onClick={() => handleDelete(String(org.id))} disabled={deleting === String(org.id)} style={{ padding: '5px 10px', background: '#fee2e2', color: '#991b1b', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                              {deleting === String(org.id) ? '...' : 'Delete'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && <p style={{ textAlign: 'center', padding: '32px', color: '#9ca3af' }}>No organizations match your search.</p>}
              </div>
            )}
          </div>
        )}

        {/* Add / Edit Form */}
        {tab === 'add' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>{editId ? 'Edit Organization' : 'Add New Organization'}</h1>
            <div style={{ background: '#fff', borderRadius: 16, padding: 28, border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                {[
                  { key: 'name', label: 'Organization Name *', placeholder: 'e.g. Ministry of Health' },
                  { key: 'website', label: 'Official Website *', placeholder: 'https://www.example.gov.sl' },
                  { key: 'phone', label: 'Phone', placeholder: '+232-22-000-000' },
                  { key: 'email', label: 'Email', placeholder: 'info@example.org' },
                  { key: 'location', label: 'Location *', placeholder: 'Freetown, Sierra Leone' },
                  { key: 'founded', label: 'Founded Year', placeholder: '1960' },
                  { key: 'logo', label: 'Logo Emoji', placeholder: '🏛️' },
                  { key: 'tags', label: 'Tags (comma-separated)', placeholder: 'Health, Public, Government' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>{field.label}</label>
                    <input value={(form as any)[field.key]} onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))} placeholder={field.placeholder}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb' }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Category *</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb' }}>
                    {(categories || []).map((c: any) => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Description *</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description..."
                  style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb', minHeight: 100, resize: 'vertical' }} />
              </div>

              <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="checkbox" checked={form.verified} onChange={e => setForm(f => ({ ...f, verified: e.target.checked }))} /> ✅ Mark as Verified
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                  <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} /> ⭐ Feature this Organization
                </label>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button onClick={handleSave} disabled={saving} style={{ background: saving ? '#9ca3af' : '#0066ff', color: '#fff', padding: '14px 32px', borderRadius: 12, fontWeight: 700, fontSize: 15 }}>
                  {saving ? 'Saving...' : editId ? 'Save Changes' : 'Add Organization'}
                </button>
                <button onClick={() => { setForm({ ...BLANK }); setEditId(null); setTab('organizations'); }} style={{ background: '#f5f7fa', color: '#6b7280', padding: '14px 24px', borderRadius: 12, fontWeight: 600, fontSize: 15, border: '1px solid #e5e7eb' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Analytics */}
        {tab === 'analytics' && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Analytics</h1>
            <p style={{ color: '#6b7280', marginBottom: 28 }}>Live platform statistics</p>
            {!stats ? <Spinner /> : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
                  <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Top by Reviews</h3>
                  {stats.mostReviewed.map((org: any, i: number) => (
                    <div key={org.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', width: 16 }}>{i + 1}</span>
                      <span style={{ fontSize: 18 }}>{org.logo}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{org.name}</div>
                        <div style={{ height: 4, background: '#f3f4f6', borderRadius: 4, marginTop: 4 }}>
                          <div style={{ height: '100%', borderRadius: 4, background: '#0066ff', width: `${(org.review_count / stats.mostReviewed[0].review_count) * 100}%` }} />
                        </div>
                      </div>
                      <span style={{ fontSize: 12, color: '#6b7280', flexShrink: 0 }}>{org.review_count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
                  <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Top Rated</h3>
                  {stats.topRated.map((org: any, i: number) => (
                    <div key={org.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', width: 16 }}>{i + 1}</span>
                      <span style={{ fontSize: 18 }}>{org.logo}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{org.name}</div>
                        <div style={{ height: 4, background: '#f3f4f6', borderRadius: 4, marginTop: 4 }}>
                          <div style={{ height: '100%', borderRadius: 4, background: '#f59e0b', width: `${(org.rating / 5) * 100}%` }} />
                        </div>
                      </div>
                      <span style={{ fontSize: 12, color: '#f59e0b', flexShrink: 0 }}>★ {org.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
