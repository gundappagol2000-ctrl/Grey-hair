import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { router.push('/login'); return; }
    fetchData(token);
  }, []);

  const fetchData = async (token) => {
    try {
      const [apptRes, userRes] = await Promise.all([
        fetch(`${API}/api/appointments`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API}/api/admin/users`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (apptRes.status === 401 || userRes.status === 401) { router.push('/login'); return; }
      const appts = await apptRes.json();
      const usrs = await userRes.json();
      setAppointments(appts);
      setUsers(usrs);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    await fetch(`${API}/api/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    });
    setAppointments(a => a.map(x => x._id === id ? { ...x, status } : x));
  };

  const logout = () => { localStorage.clear(); router.push('/login'); };

  const filteredAppts = appointments.filter(a =>
    a.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.phone?.includes(search) ||
    a.email?.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    totalUsers: users.length,
  };

  return (
    <>
      <Head>
        <title>Admin Dashboard | GreyHair.in</title>
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <div style={s.layout}>
        {/* SIDEBAR */}
        <aside style={s.sidebar}>
          <Link href="/" style={s.logo}><span style={{color:'#4ade80'}}>Grey</span>Hair.in</Link>
          <nav style={s.nav}>
            {[
              { id: 'appointments', icon: '📅', label: 'Appointments' },
              { id: 'users', icon: '👥', label: 'Users' },
              { id: 'stats', icon: '📊', label: 'Overview' },
            ].map(item => (
              <button key={item.id} style={{ ...s.navBtn, ...(tab === item.id ? s.navBtnActive : {}) }}
                onClick={() => setTab(item.id)}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </nav>
          <button style={s.logout} onClick={logout}>🚪 Logout</button>
        </aside>

        {/* MAIN */}
        <main style={s.main}>
          <div style={s.header}>
            <h1 style={s.title}>
              {tab === 'appointments' ? 'Appointments' : tab === 'users' ? 'Users' : 'Overview'}
            </h1>
            {tab === 'appointments' && (
              <input style={s.search} placeholder="Search by name, phone, email..." value={search} onChange={e => setSearch(e.target.value)} />
            )}
          </div>

          {loading && <div style={s.loading}>Loading...</div>}

          {/* STATS OVERVIEW */}
          {tab === 'stats' && !loading && (
            <div>
              <div style={s.statsGrid}>
                {[
                  { label: 'Total Appointments', value: stats.total, color: '#1a6b3c' },
                  { label: 'Pending', value: stats.pending, color: '#f59e0b' },
                  { label: 'Confirmed', value: stats.confirmed, color: '#3b82f6' },
                  { label: 'Registered Users', value: stats.totalUsers, color: '#8b5cf6' },
                ].map(stat => (
                  <div key={stat.label} style={{ ...s.statCard, borderTop: `4px solid ${stat.color}` }}>
                    <div style={{ fontSize: 36, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                    <div style={{ fontSize: 14, color: '#666' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* APPOINTMENTS TABLE */}
          {tab === 'appointments' && !loading && (
            <div style={s.tableWrap}>
              <table style={s.table}>
                <thead>
                  <tr style={s.thead}>
                    {['Name', 'Phone', 'Email', 'Age', 'Date', 'Time', 'Greying Level', 'Status', 'Actions'].map(h => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredAppts.length === 0 ? (
                    <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: '#999' }}>No appointments found</td></tr>
                  ) : filteredAppts.map(appt => (
                    <tr key={appt._id} style={s.tr}>
                      <td style={s.td}><strong>{appt.name}</strong></td>
                      <td style={s.td}><a href={`tel:${appt.phone}`} style={{ color: '#1a6b3c' }}>{appt.phone}</a></td>
                      <td style={s.td}>{appt.email}</td>
                      <td style={s.td}>{appt.age}</td>
                      <td style={s.td}>{appt.date}</td>
                      <td style={s.td}>{appt.time}</td>
                      <td style={s.td}><span style={s.pill}>{appt.greyLevel || '—'}</span></td>
                      <td style={s.td}>
                        <span style={{ ...s.status, background: appt.status === 'confirmed' ? '#d1fae5' : appt.status === 'cancelled' ? '#fee2e2' : '#fef3c7', color: appt.status === 'confirmed' ? '#065f46' : appt.status === 'cancelled' ? '#991b1b' : '#92400e' }}>
                          {appt.status || 'pending'}
                        </span>
                      </td>
                      <td style={s.td}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button style={s.actionBtn} onClick={() => updateStatus(appt._id, 'confirmed')}>✓</button>
                          <button style={{ ...s.actionBtn, background: '#fef2f2', color: '#dc2626' }} onClick={() => updateStatus(appt._id, 'cancelled')}>✕</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* USERS TABLE */}
          {tab === 'users' && !loading && (
            <div style={s.tableWrap}>
              <table style={s.table}>
                <thead>
                  <tr style={s.thead}>
                    {['Name', 'Email', 'Phone', 'Role', 'Joined'].map(h => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr><td colSpan={5} style={{ padding: 40, textAlign: 'center', color: '#999' }}>No users found</td></tr>
                  ) : users.map(u => (
                    <tr key={u._id} style={s.tr}>
                      <td style={s.td}><strong>{u.name || '—'}</strong></td>
                      <td style={s.td}>{u.email}</td>
                      <td style={s.td}>{u.phone || '—'}</td>
                      <td style={s.td}><span style={{ ...s.status, background: u.role === 'admin' ? '#ede9fe' : '#f1f5f9', color: u.role === 'admin' ? '#5b21b6' : '#475569' }}>{u.role}</span></td>
                      <td style={s.td}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

const s = {
  layout: { display:'flex', minHeight:'100vh', fontFamily:"'DM Sans', sans-serif", background:'#f8f9fa' },
  sidebar: { width:220, background:'#0d1117', color:'#fff', padding:'28px 16px', display:'flex', flexDirection:'column', position:'sticky', top:0, height:'100vh' },
  logo: { fontFamily:"'Fraunces', serif", fontSize:20, fontWeight:700, textDecoration:'none', color:'#fff', marginBottom:40, display:'block' },
  nav: { display:'flex', flexDirection:'column', gap:4, flex:1 },
  navBtn: { display:'flex', alignItems:'center', gap:10, padding:'10px 14px', borderRadius:8, border:'none', background:'transparent', color:'rgba(255,255,255,0.7)', fontSize:14, fontWeight:500, cursor:'pointer', textAlign:'left', fontFamily:"'DM Sans', sans-serif" },
  navBtnActive: { background:'rgba(255,255,255,0.1)', color:'#fff' },
  logout: { padding:'10px 14px', borderRadius:8, border:'none', background:'transparent', color:'rgba(255,255,255,0.5)', fontSize:14, cursor:'pointer', textAlign:'left', fontFamily:"'DM Sans', sans-serif" },
  main: { flex:1, padding:'32px 32px' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28, flexWrap:'wrap', gap:16 },
  title: { fontFamily:"'Fraunces', serif", fontSize:28, fontWeight:700 },
  search: { padding:'10px 16px', borderRadius:8, border:'1.5px solid #e5e7eb', fontSize:14, outline:'none', width:280, fontFamily:"'DM Sans', sans-serif" },
  loading: { textAlign:'center', padding:60, color:'#999' },
  statsGrid: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:20, marginBottom:32 },
  statCard: { background:'#fff', borderRadius:12, padding:'24px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  tableWrap: { background:'#fff', borderRadius:12, boxShadow:'0 2px 8px rgba(0,0,0,0.06)', overflow:'auto' },
  table: { width:'100%', borderCollapse:'collapse', fontSize:14 },
  thead: { background:'#f8f9fa' },
  th: { padding:'14px 16px', textAlign:'left', fontWeight:600, color:'#444', borderBottom:'1px solid #e5e7eb', whiteSpace:'nowrap' },
  tr: { borderBottom:'1px solid #f1f5f9', transition:'background 0.15s' },
  td: { padding:'14px 16px', color:'#333', verticalAlign:'middle' },
  status: { padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:600 },
  pill: { padding:'4px 10px', borderRadius:20, fontSize:12, background:'#f1f5f9', color:'#475569' },
  actionBtn: { padding:'4px 10px', borderRadius:6, border:'none', background:'#f0faf4', color:'#1a6b3c', fontSize:13, cursor:'pointer', fontWeight:600 },
};
