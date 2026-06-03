import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useApi } from '../hooks/useApi';
import Spinner from '../components/Spinner';

type Tab = 'dashboard' | 'organizations' | 'add' | 'analytics' | 'ai';
const BLANK = { name:'', category:'Government', description:'', website:'', logo:'🏢', country_code:'US', region_code:'', city:'', location:'', verified:false, featured:false, phone:'', email:'', founded:'', tags:'' };

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [form, setForm] = useState({ username:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError('');
    try { const { token } = await api.login(form.username, form.password); localStorage.setItem('admin_token', token); onLogin(); }
    catch (e: any) { setError(e.message || 'Invalid credentials'); }
    finally { setLoading(false); }
  };
  return (
    <div style={{ minHeight:'calc(100vh - 64px)', display:'flex', alignItems:'center', justifyContent:'center', background:'#f5f7fa' }}>
      <div style={{ background:'#fff', borderRadius:20, padding:40, border:'1px solid #e5e7eb', width:'100%', maxWidth:400, boxShadow:'0 4px 24px rgba(0,0,0,0.08)' }}>
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:48, marginBottom:8 }}>🔐</div>
          <h1 style={{ fontSize:22, fontWeight:800 }}>Admin Login</h1>
          <p style={{ color:'#6b7280', fontSize:14, marginTop:4 }}>Manage the global directory</p>
        </div>
        <form onSubmit={submit}>
          {[['username','Username','text'],['password','Password','password']].map(([k,l,t]) => (
            <div key={k} style={{ marginBottom:16 }}>
              <label style={{ fontSize:13, fontWeight:600, color:'#374151', display:'block', marginBottom:6 }}>{l}</label>
              <input type={t} value={(form as any)[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))} required
                style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:14 }} />
            </div>
          ))}
          {error && <p style={{ color:'#ef4444', fontSize:13, marginBottom:12 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ width:'100%', padding:'14px', background:'#0066ff', color:'#fff', borderRadius:12, fontWeight:700, fontSize:15, border:'none', cursor:'pointer' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={{ textAlign:'center', color:'#9ca3af', fontSize:12, marginTop:16 }}>Default: admin / admin123</p>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => !!localStorage.getItem('admin_token'));
  const [tab, setTab] = useState<Tab>('dashboard');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({...BLANK});
  const [editId, setEditId] = useState<string|null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [deleting, setDeleting] = useState<string|null>(null);
  const [aiRunning, setAiRunning] = useState(false);

  const { data:stats, reload:reloadStats } = useApi(()=>api.getStats(),[authed]);
  const { data:orgsRes, reload:reloadOrgs, loading:orgsLoading } = useApi(()=>api.getOrganizations({ limit:'200', sort:'newest' }),[authed]);
  const { data:categories } = useApi(()=>api.getCategories(),[]);
  const { data:countries } = useApi(()=>api.getCountries(),[]);
  const { data:aiStatus, reload:reloadAI } = useApi(()=>api.getAiStatus(),[authed]);
  const { data:queue, reload:reloadQueue } = useApi(()=>api.getQueue(),[authed]);

  const orgs = orgsRes?.data || [];
  const filtered = orgs.filter((o:any)=>o.name.toLowerCase().includes(search.toLowerCase())||o.category.toLowerCase().includes(search.toLowerCase())||o.country_code?.includes(search.toUpperCase()));

  const showToast = (msg:string) => { setToast(msg); setTimeout(()=>setToast(''),3500); };
  const logout = () => { localStorage.removeItem('admin_token'); setAuthed(false); };

  const handleSave = async () => {
    if(!form.name||!form.website||!form.description||!form.location){ showToast('❌ Name, website, description and location are required'); return; }
    setSaving(true);
    try {
      const payload = {...form, tags:form.tags.split(',').map((t:string)=>t.trim()).filter(Boolean)};
      if(editId){await api.updateOrganization(editId,payload);showToast('✅ Updated');}
      else{await api.createOrganization(payload);showToast('✅ Organization added');}
      setForm({...BLANK}); setEditId(null); setTab('organizations'); reloadOrgs(); reloadStats();
    } catch(e:any){showToast(`❌ ${e.message}`);}
    setSaving(false);
  };

  const handleEdit = (org:any) => {
    setForm({ name:org.name,category:org.category,description:org.description,website:org.website,logo:org.logo,country_code:org.country_code||'US',region_code:org.region_code||'',city:org.city||'',location:org.location,verified:Boolean(org.verified),featured:Boolean(org.featured),phone:org.phone||'',email:org.email||'',founded:org.founded||'',tags:(org.tags||[]).join(', ') });
    setEditId(String(org.id)); setTab('add');
  };

  const handleDelete = async (id:string) => {
    if(!window.confirm('Delete this organization?')) return;
    setDeleting(id);
    try{ await api.deleteOrganization(id); reloadOrgs(); reloadStats(); showToast('✅ Deleted'); }
    catch(e:any){showToast(`❌ ${e.message}`);}
    setDeleting(null);
  };

  const runEnrichBatch = async () => {
    setAiRunning(true);
    try{ const r=await api.enrichBatch(5); showToast(`✅ Enriched ${r.processed} organizations`); reloadOrgs(); reloadStats(); reloadAI(); }
    catch(e:any){showToast(`❌ ${e.message}`);}
    setAiRunning(false);
  };

  const runDiscover = async (country:string, category:string) => {
    setAiRunning(true);
    try{ const r=await api.discoverOrgs(country, category, 5); showToast(`✅ Discovered ${r.inserted} new organizations`); reloadOrgs(); reloadStats(); reloadAI(); }
    catch(e:any){showToast(`❌ ${e.message}`);}
    setAiRunning(false);
  };

  const processQueue = async () => {
    setAiRunning(true);
    try{ await api.processQueue(5); showToast('✅ Queue processed'); reloadQueue(); reloadAI(); }
    catch(e:any){showToast(`❌ ${e.message}`);}
    setAiRunning(false);
  };

  if(!authed) return <LoginScreen onLogin={()=>setAuthed(true)} />;

  const navItems:{id:Tab;label:string;icon:string}[] = [
    {id:'dashboard',label:'Dashboard',icon:'📊'},
    {id:'organizations',label:'Organizations',icon:'🏢'},
    {id:'add',label:editId?'Edit Org':'Add New',icon:'➕'},
    {id:'analytics',label:'Analytics',icon:'📈'},
    {id:'ai',label:'AI Engine',icon:'🤖'},
  ];

  return (
    <div style={{ display:'flex', minHeight:'calc(100vh - 64px)', background:'#f5f7fa' }}>
      {toast && <div style={{ position:'fixed', top:80, right:20, background:'#1a1a2e', color:'#fff', padding:'12px 20px', borderRadius:12, zIndex:999, fontSize:14, fontWeight:600, boxShadow:'0 4px 16px rgba(0,0,0,0.2)' }}>{toast}</div>}

      <aside style={{ width:220, background:'#fff', borderRight:'1px solid #e5e7eb', padding:'24px 12px', display:'flex', flexDirection:'column', gap:4, position:'sticky', top:64, height:'calc(100vh - 64px)', overflowY:'auto' }}>
        <div style={{ padding:'8px 12px 16px' }}><div style={{ fontSize:12, fontWeight:700, color:'#9ca3af', textTransform:'uppercase' }}>Admin Panel</div></div>
        {navItems.map(item=>(
          <button key={item.id} onClick={()=>{ if(item.id!=='add'){setEditId(null);setForm({...BLANK});} setTab(item.id); }} style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 16px', borderRadius:12, fontSize:14, fontWeight:600, background:tab===item.id?'#eff6ff':'transparent', color:tab===item.id?'#0066ff':'#6b7280', border:'none', width:'100%', textAlign:'left', cursor:'pointer' }}>
            {item.icon} {item.label}
            {item.id==='ai' && (aiStatus?.enrichment?.pending||0)>0 && <span style={{ marginLeft:'auto', background:'#ef4444', color:'#fff', borderRadius:10, fontSize:10, padding:'1px 6px', fontWeight:700 }}>{aiStatus.enrichment.pending}</span>}
          </button>
        ))}
        <div style={{ marginTop:'auto', borderTop:'1px solid #e5e7eb', paddingTop:16, display:'flex', flexDirection:'column', gap:4 }}>
          <Link to="/" style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 16px', borderRadius:10, fontSize:13, color:'#6b7280' }}>← Back to Site</Link>
          <button onClick={logout} style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 16px', borderRadius:10, fontSize:13, color:'#ef4444', background:'none', border:'none', cursor:'pointer', textAlign:'left' }}>🚪 Sign Out</button>
        </div>
      </aside>

      <main style={{ flex:1, padding:'32px 24px', overflowY:'auto', maxWidth:'calc(100vw - 220px)' }}>

        {/* Dashboard */}
        {tab==='dashboard' && (
          <div>
            <h1 style={{ fontSize:24, fontWeight:800, marginBottom:4 }}>Dashboard</h1>
            <p style={{ color:'#6b7280', marginBottom:24 }}>Global directory overview</p>
            {!stats?<Spinner/>:(
              <>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:14, marginBottom:28 }}>
                  {[
                    {label:'Organizations',value:stats.total,icon:'🏢',color:'#0066ff',bg:'#eff6ff'},
                    {label:'Countries',value:stats.countries,icon:'🌎',color:'#0ea5e9',bg:'#e0f2fe'},
                    {label:'Verified',value:stats.verified,icon:'✅',color:'#10b981',bg:'#d1fae5'},
                    {label:'AI Verified',value:stats.aiEnriched,icon:'🤖',color:'#7c3aed',bg:'#ede9fe'},
                    {label:'Featured',value:stats.featured,icon:'⭐',color:'#f59e0b',bg:'#fef3c7'},
                    {label:'Reviews',value:stats.totalReviews,icon:'💬',color:'#6c63ff',bg:'#ede9fe'},
                  ].map(s=>(
                    <div key={s.label} style={{ background:s.bg, borderRadius:14, padding:'18px 20px', border:`1px solid ${s.color}22` }}>
                      <div style={{ fontSize:26 }}>{s.icon}</div>
                      <div style={{ fontSize:26, fontWeight:800, color:s.color, marginTop:6 }}>{s.value}</div>
                      <div style={{ fontSize:11, color:'#6b7280', marginTop:2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div style={{ background:'#fff', borderRadius:16, padding:20, border:'1px solid #e5e7eb' }}>
                    <h3 style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>By Country</h3>
                    {(stats.byCountry||[]).map((row:any)=>(
                      <div key={row.country_code} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                        <span style={{ fontSize:20 }}>{row.flag}</span>
                        <div style={{ flex:1 }}>
                          <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, fontWeight:600 }}>
                            <span>{row.name}</span><span>{row.count}</span>
                          </div>
                          <div style={{ height:4, background:'#f3f4f6', borderRadius:4, marginTop:4 }}>
                            <div style={{ height:'100%', borderRadius:4, background:'#0066ff', width:`${(row.count/stats.total)*100}%` }}/>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background:'#fff', borderRadius:16, padding:20, border:'1px solid #e5e7eb' }}>
                    <h3 style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>Recently Added</h3>
                    {(stats.recentlyAdded||[]).map((org:any)=>(
                      <Link key={org.id} to={`/org/${org.id}`} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:'1px solid #f3f4f6', textDecoration:'none' }}>
                        <span style={{ fontSize:18 }}>{org.logo}</span>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ fontSize:13, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{org.name}</div>
                          <div style={{ fontSize:11, color:'#9ca3af' }}>{org.category} · {org.country_code}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Organizations */}
        {tab==='organizations' && (
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18, flexWrap:'wrap', gap:10 }}>
              <h1 style={{ fontSize:22, fontWeight:800 }}>All Organizations</h1>
              <button onClick={()=>{ setEditId(null);setForm({...BLANK});setTab('add'); }} style={{ background:'#0066ff', color:'#fff', padding:'10px 20px', borderRadius:10, fontWeight:700, fontSize:14, border:'none', cursor:'pointer' }}>+ Add New</button>
            </div>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, category, country..."
              style={{ width:'100%', padding:'11px 16px', borderRadius:12, border:'1.5px solid #e5e7eb', fontSize:14, marginBottom:16, background:'#fff' }}/>
            {orgsLoading?<Spinner/>:(
              <div style={{ background:'#fff', borderRadius:16, border:'1px solid #e5e7eb', overflow:'auto' }}>
                <table style={{ width:'100%', borderCollapse:'collapse', minWidth:750 }}>
                  <thead>
                    <tr style={{ background:'#f5f7fa', borderBottom:'1px solid #e5e7eb' }}>
                      {['Organization','Category','Country','Rating','Status','Actions'].map(h=>(
                        <th key={h} style={{ padding:'11px 14px', textAlign:'left', fontSize:11, fontWeight:700, color:'#6b7280', textTransform:'uppercase', whiteSpace:'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((org:any,i:number)=>(
                      <tr key={org.id} style={{ borderBottom:i<filtered.length-1?'1px solid #f3f4f6':'none' }}>
                        <td style={{ padding:'11px 14px' }}>
                          <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                            <span style={{ fontSize:18 }}>{org.logo}</span>
                            <div>
                              <div style={{ fontWeight:600, fontSize:13 }}>{org.name}</div>
                              <div style={{ fontSize:11, color:'#9ca3af' }}>{(org.website||'').replace('https://','').slice(0,35)}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding:'11px 14px', fontSize:13 }}>{org.category}</td>
                        <td style={{ padding:'11px 14px', fontSize:13 }}>{org.country_flag||''} {org.country_code}</td>
                        <td style={{ padding:'11px 14px', fontSize:13 }}><span style={{ color:'#f59e0b' }}>★</span> {org.rating} <span style={{ color:'#d1d5db', fontSize:11 }}>({org.review_count})</span></td>
                        <td style={{ padding:'11px 14px' }}>
                          <div style={{ display:'flex', gap:3, flexWrap:'wrap' }}>
                            {org.verified&&<span style={{ fontSize:10, padding:'2px 7px', background:'#d1fae5', color:'#065f46', borderRadius:10, fontWeight:600 }}>Verified</span>}
                            {org.featured&&<span style={{ fontSize:10, padding:'2px 7px', background:'#fef3c7', color:'#92400e', borderRadius:10, fontWeight:600 }}>Featured</span>}
                            {org.ai_verified&&<span style={{ fontSize:10, padding:'2px 7px', background:'#ede9fe', color:'#5b21b6', borderRadius:10, fontWeight:600 }}>AI ✓</span>}
                          </div>
                        </td>
                        <td style={{ padding:'11px 14px' }}>
                          <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>
                            <button onClick={()=>handleEdit(org)} style={{ padding:'4px 9px', background:'#eff6ff', color:'#0066ff', borderRadius:6, fontSize:11, fontWeight:600, border:'none', cursor:'pointer' }}>Edit</button>
                            <button onClick={()=>api.toggleVerify(String(org.id)).then(reloadOrgs)} style={{ padding:'4px 9px', background:org.verified?'#fef3c7':'#d1fae5', color:org.verified?'#92400e':'#065f46', borderRadius:6, fontSize:11, fontWeight:600, border:'none', cursor:'pointer' }}>{org.verified?'Unverify':'Verify'}</button>
                            <button onClick={()=>handleDelete(String(org.id))} disabled={deleting===String(org.id)} style={{ padding:'4px 9px', background:'#fee2e2', color:'#991b1b', borderRadius:6, fontSize:11, fontWeight:600, border:'none', cursor:'pointer' }}>{deleting===String(org.id)?'...':'Del'}</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length===0&&<p style={{ textAlign:'center', padding:'32px', color:'#9ca3af' }}>No matches found.</p>}
              </div>
            )}
          </div>
        )}

        {/* Add/Edit */}
        {tab==='add' && (
          <div>
            <h1 style={{ fontSize:22, fontWeight:800, marginBottom:22 }}>{editId?'Edit Organization':'Add New Organization'}</h1>
            <div style={{ background:'#fff', borderRadius:16, padding:28, border:'1px solid #e5e7eb' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18 }}>
                {[
                  {key:'name',label:'Organization Name *',placeholder:'e.g. U.S. Department of Health'},
                  {key:'website',label:'Official Website *',placeholder:'https://www.example.gov'},
                  {key:'phone',label:'Phone',placeholder:'+1-202-000-0000'},
                  {key:'email',label:'Email',placeholder:'contact@example.org'},
                  {key:'city',label:'City',placeholder:'Washington'},
                  {key:'region_code',label:'State/Province',placeholder:'DC'},
                  {key:'location',label:'Display Location *',placeholder:'Washington D.C., USA'},
                  {key:'founded',label:'Founded',placeholder:'1953'},
                  {key:'logo',label:'Logo Emoji',placeholder:'🏛️'},
                  {key:'tags',label:'Tags (comma-separated)',placeholder:'Federal, Health, Public'},
                ].map(field=>(
                  <div key={field.key}>
                    <label style={{ fontSize:12, fontWeight:600, color:'#374151', display:'block', marginBottom:5 }}>{field.label}</label>
                    <input value={(form as any)[field.key]} onChange={e=>setForm(f=>({...f,[field.key]:e.target.value}))} placeholder={field.placeholder}
                      style={{ width:'100%', padding:'10px 13px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:13, background:'#f9fafb' }}/>
                  </div>
                ))}
                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:'#374151', display:'block', marginBottom:5 }}>Country</label>
                  <select value={form.country_code} onChange={e=>setForm(f=>({...f,country_code:e.target.value}))} style={{ width:'100%', padding:'10px 13px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:13, background:'#f9fafb' }}>
                    {(countries||[]).map((c:any)=><option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:12, fontWeight:600, color:'#374151', display:'block', marginBottom:5 }}>Category *</label>
                  <select value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))} style={{ width:'100%', padding:'10px 13px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:13, background:'#f9fafb' }}>
                    {(categories||[]).map((c:any)=><option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginTop:18 }}>
                <label style={{ fontSize:12, fontWeight:600, color:'#374151', display:'block', marginBottom:5 }}>Description *</label>
                <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} placeholder="Organization description..." style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:'1.5px solid #e5e7eb', fontSize:13, background:'#f9fafb', minHeight:90, resize:'vertical' }}/>
              </div>
              <div style={{ display:'flex', gap:20, marginTop:14 }}>
                <label style={{ display:'flex', alignItems:'center', gap:7, cursor:'pointer', fontSize:13 }}><input type="checkbox" checked={form.verified} onChange={e=>setForm(f=>({...f,verified:e.target.checked}))}/> ✅ Verified</label>
                <label style={{ display:'flex', alignItems:'center', gap:7, cursor:'pointer', fontSize:13 }}><input type="checkbox" checked={form.featured} onChange={e=>setForm(f=>({...f,featured:e.target.checked}))}/> ⭐ Featured</label>
              </div>
              <div style={{ display:'flex', gap:12, marginTop:22 }}>
                <button onClick={handleSave} disabled={saving} style={{ background:saving?'#9ca3af':'#0066ff', color:'#fff', padding:'13px 28px', borderRadius:12, fontWeight:700, fontSize:14, border:'none', cursor:'pointer' }}>{saving?'Saving...':editId?'Save Changes':'Add Organization'}</button>
                <button onClick={()=>{ setForm({...BLANK});setEditId(null);setTab('organizations'); }} style={{ background:'#f5f7fa', color:'#6b7280', padding:'13px 20px', borderRadius:12, fontWeight:600, fontSize:14, border:'1px solid #e5e7eb', cursor:'pointer' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Analytics */}
        {tab==='analytics' && (
          <div>
            <h1 style={{ fontSize:22, fontWeight:800, marginBottom:24 }}>Analytics</h1>
            {!stats?<Spinner/>:(
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18 }}>
                <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb' }}>
                  <h3 style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>Top Rated</h3>
                  {(stats.topRated||[]).map((org:any,i:number)=>(
                    <div key={org.id} style={{ display:'flex', alignItems:'center', gap:9, marginBottom:10 }}>
                      <span style={{ fontSize:11, fontWeight:700, color:'#9ca3af', width:16 }}>{i+1}</span>
                      <span style={{ fontSize:18 }}>{org.logo}</span>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontSize:12, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{org.name}</div>
                        <div style={{ height:4, background:'#f3f4f6', borderRadius:4, marginTop:3 }}>
                          <div style={{ height:'100%', borderRadius:4, background:'#f59e0b', width:`${(org.rating/5)*100}%` }}/>
                        </div>
                      </div>
                      <span style={{ fontSize:11, color:'#f59e0b', flexShrink:0 }}>★{org.rating}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb' }}>
                  <h3 style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>Most Reviewed</h3>
                  {(stats.mostReviewed||[]).map((org:any,i:number)=>(
                    <div key={org.id} style={{ display:'flex', alignItems:'center', gap:9, marginBottom:10 }}>
                      <span style={{ fontSize:11, fontWeight:700, color:'#9ca3af', width:16 }}>{i+1}</span>
                      <span style={{ fontSize:18 }}>{org.logo}</span>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontSize:12, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{org.name}</div>
                        <div style={{ height:4, background:'#f3f4f6', borderRadius:4, marginTop:3 }}>
                          <div style={{ height:'100%', borderRadius:4, background:'#0066ff', width:`${(org.review_count/stats.mostReviewed[0].review_count)*100}%` }}/>
                        </div>
                      </div>
                      <span style={{ fontSize:11, color:'#6b7280', flexShrink:0 }}>{org.review_count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb', gridColumn:'1/-1' }}>
                  <h3 style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>Category Breakdown</h3>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:10 }}>
                    {(stats.byCategory||[]).map((row:any)=>{
                      const cat=(categories||[]).find((c:any)=>c.id===row.category);
                      return (
                        <div key={row.category} style={{ padding:'10px 14px', background:'#f9fafb', borderRadius:10, border:'1px solid #e5e7eb' }}>
                          <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, fontWeight:600 }}>
                            <span>{cat?.icon} {row.category}</span>
                            <span style={{ color:'#0066ff' }}>{row.count}</span>
                          </div>
                          <div style={{ fontSize:11, color:'#9ca3af', marginTop:2 }}>★ {Number(row.avg_rating).toFixed(1)} avg</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* AI Engine */}
        {tab==='ai' && (
          <div>
            <h1 style={{ fontSize:22, fontWeight:800, marginBottom:4 }}>AI Engine</h1>
            <p style={{ color:'#6b7280', marginBottom:24 }}>Autonomous discovery, enrichment, and verification powered by Claude AI</p>

            {/* Status */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:14, marginBottom:24 }}>
              {[
                {label:'AI Available',value:aiStatus?.ai_available?'Yes':'No (no API key)',icon:'🤖',color:aiStatus?.ai_available?'#10b981':'#ef4444',bg:aiStatus?.ai_available?'#d1fae5':'#fee2e2'},
                {label:'Pending Enrichment',value:aiStatus?.enrichment?.pending||0,icon:'⏳',color:'#f59e0b',bg:'#fef3c7'},
                {label:'Enriched',value:aiStatus?.enrichment?.done||0,icon:'✅',color:'#10b981',bg:'#d1fae5'},
                {label:'Queue Pending',value:aiStatus?.discovery_queue?.pending||0,icon:'🔍',color:'#6c63ff',bg:'#ede9fe'},
                {label:'Queue Done',value:aiStatus?.discovery_queue?.done||0,icon:'🎯',color:'#0066ff',bg:'#eff6ff'},
              ].map(s=>(
                <div key={s.label} style={{ background:s.bg, borderRadius:14, padding:'16px 18px', border:`1px solid ${s.color}22` }}>
                  <div style={{ fontSize:22 }}>{s.icon}</div>
                  <div style={{ fontSize:20, fontWeight:800, color:s.color, marginTop:6 }}>{s.value}</div>
                  <div style={{ fontSize:11, color:'#6b7280', marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {!aiStatus?.ai_available && (
              <div style={{ background:'#fffbeb', border:'1px solid #fcd34d', borderRadius:12, padding:'14px 18px', marginBottom:20 }}>
                <p style={{ fontWeight:700, color:'#92400e', marginBottom:4 }}>⚠️ ANTHROPIC_API_KEY not configured</p>
                <p style={{ fontSize:13, color:'#92400e' }}>Add your Anthropic API key to <code>server/.env</code> to enable real AI features. Mock mode is active — all AI operations will use simulated responses.</p>
              </div>
            )}

            {/* Actions */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:24 }}>
              <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb' }}>
                <h3 style={{ fontWeight:700, marginBottom:4 }}>🔬 AI Enrichment</h3>
                <p style={{ fontSize:13, color:'#6b7280', marginBottom:16 }}>Run AI analysis on pending organizations to generate trust scores, summaries, and validate data.</p>
                <button onClick={runEnrichBatch} disabled={aiRunning} style={{ background:aiRunning?'#9ca3af':'#7c3aed', color:'#fff', padding:'11px 20px', borderRadius:10, fontWeight:700, fontSize:13, border:'none', cursor:'pointer', width:'100%' }}>
                  {aiRunning?'Processing...':'Enrich Next 5 Organizations'}
                </button>
              </div>
              <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb' }}>
                <h3 style={{ fontWeight:700, marginBottom:4 }}>🌎 AI Discovery</h3>
                <p style={{ fontSize:13, color:'#6b7280', marginBottom:12 }}>Discover and add new organizations by country and category using AI.</p>
                <div style={{ display:'flex', gap:8, marginBottom:10 }}>
                  <select id="disc-country" defaultValue="US" style={{ flex:1, padding:'8px 10px', borderRadius:8, border:'1px solid #e5e7eb', fontSize:12, background:'#f9fafb' }}>
                    {(countries||[]).map((c:any)=><option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
                  </select>
                  <select id="disc-cat" defaultValue="Technology" style={{ flex:1, padding:'8px 10px', borderRadius:8, border:'1px solid #e5e7eb', fontSize:12, background:'#f9fafb' }}>
                    {(categories||[]).map((c:any)=><option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>
                <button onClick={()=>{ const country=(document.getElementById('disc-country') as HTMLSelectElement)?.value||'US'; const cat=(document.getElementById('disc-cat') as HTMLSelectElement)?.value||'Technology'; runDiscover(country,cat); }} disabled={aiRunning} style={{ background:aiRunning?'#9ca3af':'#0066ff', color:'#fff', padding:'11px 20px', borderRadius:10, fontWeight:700, fontSize:13, border:'none', cursor:'pointer', width:'100%' }}>
                  {aiRunning?'Discovering...':'Discover 5 Organizations'}
                </button>
              </div>
            </div>

            {/* Discovery Queue */}
            <div style={{ background:'#fff', borderRadius:16, padding:22, border:'1px solid #e5e7eb' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                <h3 style={{ fontWeight:700 }}>Discovery Queue ({(queue||[]).length})</h3>
                <button onClick={processQueue} disabled={aiRunning} style={{ background:'#0066ff', color:'#fff', padding:'8px 16px', borderRadius:8, fontWeight:600, fontSize:13, border:'none', cursor:'pointer' }}>
                  {aiRunning?'Processing...':'Process Next 5'}
                </button>
              </div>
              <div style={{ overflow:'auto', maxHeight:320 }}>
                <table style={{ width:'100%', borderCollapse:'collapse', minWidth:500, fontSize:13 }}>
                  <thead>
                    <tr style={{ background:'#f5f7fa' }}>
                      {['Organization','Country','Status','Source'].map(h=><th key={h} style={{ padding:'8px 12px', textAlign:'left', fontSize:11, fontWeight:700, color:'#6b7280', textTransform:'uppercase' }}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {(queue||[]).map((item:any,i:number)=>(
                      <tr key={item.id} style={{ borderBottom:i<(queue||[]).length-1?'1px solid #f3f4f6':'none' }}>
                        <td style={{ padding:'8px 12px', fontWeight:500 }}>{item.org_name}</td>
                        <td style={{ padding:'8px 12px', color:'#6b7280' }}>{item.country_code}</td>
                        <td style={{ padding:'8px 12px' }}>
                          <span style={{ fontSize:11, padding:'2px 8px', borderRadius:10, fontWeight:600, background:item.status==='done'?'#d1fae5':item.status==='failed'?'#fee2e2':item.status==='processing'?'#fef3c7':'#f3f4f6', color:item.status==='done'?'#065f46':item.status==='failed'?'#991b1b':item.status==='processing'?'#92400e':'#6b7280' }}>
                            {item.status}
                          </span>
                        </td>
                        <td style={{ padding:'8px 12px', color:'#9ca3af', fontSize:12 }}>{item.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
