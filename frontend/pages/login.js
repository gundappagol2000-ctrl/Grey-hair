import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true); setError('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Authentication failed');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      if (data.user.role === 'admin') router.push('/dashboard');
      else router.push('/book');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>{mode === 'login' ? 'Login' : 'Sign Up'} | GreyHair.in</title>
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <div style={s.page}>
        <div style={s.left}>
          <Link href="/" style={s.logo}><span style={{color:'#4ade80'}}>Grey</span>Hair.in</Link>
          <h2 style={s.leftH2}>Your grey hair has a root cause.<br />We&apos;ll find it.</h2>
          <div style={s.leftFeatures}>
            {['🔬 Blood-test based diagnosis', '👨‍⚕️ Licensed doctors only', '📋 Personalized treatment plan', '✅ 92% see improvement in 90 days'].map(f => (
              <div key={f} style={s.leftFeature}>{f}</div>
            ))}
          </div>
        </div>

        <div style={s.right}>
          <div style={s.card}>
            <div style={s.tabs}>
              <button style={{ ...s.tab, ...(mode === 'login' ? s.tabActive : {}) }} onClick={() => { setMode('login'); setError(''); }}>Login</button>
              <button style={{ ...s.tab, ...(mode === 'signup' ? s.tabActive : {}) }} onClick={() => { setMode('signup'); setError(''); }}>Sign Up</button>
            </div>

            <h1 style={s.title}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <p style={s.subtitle}>{mode === 'login' ? 'Login to manage your appointments and treatment plan.' : 'Join 500+ patients on their grey hair reversal journey.'}</p>

            {mode === 'signup' && (
              <div style={s.field}>
                <label style={s.label}>Full Name</label>
                <input style={s.input} placeholder="Your full name" value={form.name} onChange={e => update('name', e.target.value)} />
              </div>
            )}

            <div style={s.field}>
              <label style={s.label}>Email Address</label>
              <input style={s.input} type="email" placeholder="you@email.com" value={form.email} onChange={e => update('email', e.target.value)} />
            </div>

            {mode === 'signup' && (
              <div style={s.field}>
                <label style={s.label}>Phone Number</label>
                <input style={s.input} placeholder="10-digit mobile" value={form.phone} onChange={e => update('phone', e.target.value)} />
              </div>
            )}

            <div style={s.field}>
              <label style={s.label}>Password</label>
              <input style={s.input} type="password" placeholder="Min 6 characters" value={form.password} onChange={e => update('password', e.target.value)} />
            </div>

            {error && <div style={s.error}>{error}</div>}

            <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Login →' : 'Create Account →'}
            </button>

            <p style={s.switch}>
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button style={s.switchBtn} onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
                {mode === 'login' ? 'Sign up free' : 'Login'}
              </button>
            </p>

            <div style={s.orDivider}><span>or</span></div>
            <Link href="/book" style={s.bookBtn}>Book consultation without account →</Link>
          </div>
        </div>
      </div>
    </>
  );
}

const s = {
  page: { display:'flex', minHeight:'100vh', fontFamily:"'DM Sans', sans-serif" },
  left: { flex:1, background:'linear-gradient(160deg, #0d1117, #1a2d1e)', color:'#fff', padding:'60px 48px', display:'flex', flexDirection:'column', justifyContent:'center' },
  logo: { fontFamily:"'Fraunces', serif", fontSize:24, fontWeight:700, textDecoration:'none', color:'#fff', marginBottom:60 },
  leftH2: { fontFamily:"'Fraunces', serif", fontSize:32, fontWeight:700, lineHeight:1.3, marginBottom:40 },
  leftFeatures: { display:'flex', flexDirection:'column', gap:16 },
  leftFeature: { fontSize:15, color:'rgba(255,255,255,0.8)' },
  right: { flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 24px', background:'#f8f9fa' },
  card: { background:'#fff', borderRadius:20, padding:'40px', width:'100%', maxWidth:440, boxShadow:'0 4px 24px rgba(0,0,0,0.08)' },
  tabs: { display:'flex', marginBottom:28, border:'1.5px solid #e5e7eb', borderRadius:10, overflow:'hidden' },
  tab: { flex:1, padding:'10px', border:'none', background:'transparent', fontSize:14, fontWeight:500, cursor:'pointer', fontFamily:"'DM Sans', sans-serif" },
  tabActive: { background:'#1a6b3c', color:'#fff' },
  title: { fontFamily:"'Fraunces', serif", fontSize:26, fontWeight:700, marginBottom:6 },
  subtitle: { fontSize:14, color:'#666', marginBottom:24, lineHeight:1.6 },
  field: { marginBottom:16 },
  label: { display:'block', fontSize:13, fontWeight:600, color:'#333', marginBottom:6 },
  input: { width:'100%', padding:'12px 14px', borderRadius:8, border:'1.5px solid #e5e7eb', fontSize:15, outline:'none', fontFamily:"'DM Sans', sans-serif" },
  error: { background:'#fef2f2', border:'1px solid #fca5a5', color:'#dc2626', padding:'10px 14px', borderRadius:8, fontSize:14, marginBottom:16 },
  btn: { width:'100%', padding:'14px', background:'#1a6b3c', color:'#fff', border:'none', borderRadius:10, fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:"'DM Sans', sans-serif" },
  switch: { textAlign:'center', fontSize:14, color:'#666', marginTop:20 },
  switchBtn: { background:'none', border:'none', color:'#1a6b3c', fontWeight:600, cursor:'pointer', fontSize:14, fontFamily:"'DM Sans', sans-serif" },
  orDivider: { textAlign:'center', margin:'20px 0', color:'#ccc', fontSize:13, position:'relative' },
  bookBtn: { display:'block', textAlign:'center', color:'#1a6b3c', fontSize:14, fontWeight:500, textDecoration:'none' },
};
