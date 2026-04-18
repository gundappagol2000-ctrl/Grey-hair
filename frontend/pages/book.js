import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM',
];

export default function Book() {
  const router = useRouter();
  const { email: prefillEmail } = router.query;

  const [form, setForm] = useState({
    name: '', age: '', phone: '', email: prefillEmail || '',
    greyLevel: '', date: '', time: '', notes: ''
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const update = (field, val) => setForm(f => ({ ...f, [field]: val }));

  const tomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const handleSubmit = async () => {
    setLoading(true); setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');
      setSuccess(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div style={css.successWrap}>
      <div style={css.successCard}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
        <h2 style={css.successH2}>Appointment Booked!</h2>
        <p style={css.successP}>
          We&apos;ll call you at <strong>{form.phone}</strong> to confirm your slot for <strong>{form.date}</strong> at <strong>{form.time}</strong>.
        </p>
        <p style={css.successP}>Check your email <strong>{form.email}</strong> for details.</p>
        <Link href="/" style={css.btn}>← Back to Home</Link>
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Book Appointment | GreyHair.in</title>
        <meta name="description" content="Book a free grey hair consultation with GreyHair.in doctors. Get a comprehensive blood test and personalized treatment plan." />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <nav style={css.nav}>
        <Link href="/" style={css.logo}><span style={{color:'#1a6b3c'}}>Grey</span>Hair.in</Link>
        <Link href="/login" style={css.navLink}>Login / Sign Up</Link>
      </nav>

      <main style={css.main}>
        <div style={css.card}>
          <div style={css.header}>
            <h1 style={css.title}>Book Your Free Consultation</h1>
            <p style={css.subtitle}>Doctor-led grey hair diagnosis. No commitment required.</p>
            <div style={css.steps}>
              {['Your Info', 'Schedule', 'Confirm'].map((label, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    ...css.stepCircle,
                    background: step > i + 1 ? '#1a6b3c' : step === i + 1 ? '#1a6b3c' : '#e5e7eb',
                    color: step >= i + 1 ? '#fff' : '#999',
                  }}>{step > i + 1 ? '✓' : i + 1}</div>
                  <span style={{ fontSize: 13, color: step === i + 1 ? '#1a6b3c' : '#999', fontWeight: 500 }}>{label}</span>
                  {i < 2 && <div style={{ width: 32, height: 2, background: step > i + 1 ? '#1a6b3c' : '#e5e7eb', margin: '0 4px' }} />}
                </div>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div style={css.formSection}>
              <h3 style={css.sectionTitle}>Tell us about yourself</h3>
              <div style={css.grid2}>
                <div style={css.field}>
                  <label style={css.label}>Full Name *</label>
                  <input style={css.input} placeholder="Your name" value={form.name} onChange={e => update('name', e.target.value)} />
                </div>
                <div style={css.field}>
                  <label style={css.label}>Age *</label>
                  <input style={css.input} type="number" placeholder="e.g. 26" value={form.age} onChange={e => update('age', e.target.value)} />
                </div>
              </div>
              <div style={css.grid2}>
                <div style={css.field}>
                  <label style={css.label}>Phone Number *</label>
                  <input style={css.input} placeholder="10-digit mobile number" value={form.phone} onChange={e => update('phone', e.target.value)} />
                </div>
                <div style={css.field}>
                  <label style={css.label}>Email Address *</label>
                  <input style={css.input} type="email" placeholder="you@email.com" value={form.email} onChange={e => update('email', e.target.value)} />
                </div>
              </div>
              <div style={css.field}>
                <label style={css.label}>How severe is your greying?</label>
                <div style={css.optionGroup}>
                  {['Just started (a few strands)', 'Moderate (10–30%)', 'Significant (30–60%)', 'Extensive (60%+)'].map(opt => (
                    <button key={opt} style={{ ...css.option, ...(form.greyLevel === opt ? css.optionActive : {}) }}
                      onClick={() => update('greyLevel', opt)}>{opt}</button>
                  ))}
                </div>
              </div>
              <div style={css.field}>
                <label style={css.label}>Any additional notes (optional)</label>
                <textarea style={{ ...css.input, height: 80, resize: 'vertical' }} placeholder="Any symptoms, medical history, or concerns..." value={form.notes} onChange={e => update('notes', e.target.value)} />
              </div>
              <button style={css.btn} onClick={() => {
                if (!form.name || !form.phone || !form.email) { setError('Please fill in required fields'); return; }
                setError(''); setStep(2);
              }}>Continue →</button>
              {error && <p style={css.error}>{error}</p>}
            </div>
          )}

          {step === 2 && (
            <div style={css.formSection}>
              <h3 style={css.sectionTitle}>Choose your slot</h3>
              <div style={css.field}>
                <label style={css.label}>Preferred Date *</label>
                <input style={css.input} type="date" min={tomorrow()} value={form.date} onChange={e => update('date', e.target.value)} />
              </div>
              <div style={css.field}>
                <label style={css.label}>Preferred Time *</label>
                <div style={css.timeGrid}>
                  {timeSlots.map(slot => (
                    <button key={slot}
                      style={{ ...css.timeSlot, ...(form.time === slot ? css.timeSlotActive : {}) }}
                      onClick={() => update('time', slot)}>{slot}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button style={css.btnGhost} onClick={() => setStep(1)}>← Back</button>
                <button style={css.btn} onClick={() => {
                  if (!form.date || !form.time) { setError('Please select date and time'); return; }
                  setError(''); setStep(3);
                }}>Continue →</button>
              </div>
              {error && <p style={css.error}>{error}</p>}
            </div>
          )}

          {step === 3 && (
            <div style={css.formSection}>
              <h3 style={css.sectionTitle}>Confirm your booking</h3>
              <div style={css.confirmCard}>
                {[
                  ['👤 Name', form.name],
                  ['📱 Phone', form.phone],
                  ['📧 Email', form.email],
                  ['🎂 Age', form.age],
                  ['💈 Greying', form.greyLevel],
                  ['📅 Date', form.date],
                  ['🕐 Time', form.time],
                ].map(([label, val]) => val ? (
                  <div key={label} style={css.confirmRow}>
                    <span style={{ color: '#666', fontSize: 14 }}>{label}</span>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{val}</span>
                  </div>
                ) : null)}
              </div>
              <div style={css.noteBox}>
                📞 Our doctor will call you at <strong>{form.phone}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong>. First consultation is <strong>free</strong>.
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button style={css.btnGhost} onClick={() => setStep(2)}>← Back</button>
                <button style={{ ...css.btn, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Booking...' : 'Confirm Appointment ✓'}
                </button>
              </div>
              {error && <p style={css.error}>{error}</p>}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

const css = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0 32px', height:64, borderBottom:'1px solid #eee', fontFamily:"'DM Sans', sans-serif" },
  logo: { fontFamily:"'Fraunces', serif", fontSize:22, fontWeight:700, textDecoration:'none', color:'#0d1117' },
  navLink: { fontSize:14, color:'#444', textDecoration:'none' },
  main: { minHeight:'100vh', background:'#f8f9fa', padding:'40px 20px', fontFamily:"'DM Sans', sans-serif" },
  card: { maxWidth:680, margin:'0 auto', background:'#fff', borderRadius:20, boxShadow:'0 4px 24px rgba(0,0,0,0.08)', overflow:'hidden' },
  header: { background:'linear-gradient(135deg, #0d1117, #1a2d1e)', color:'#fff', padding:'40px 40px 32px' },
  title: { fontFamily:"'Fraunces', serif", fontSize:28, fontWeight:700, marginBottom:8 },
  subtitle: { fontSize:15, color:'rgba(255,255,255,0.7)', marginBottom:28 },
  steps: { display:'flex', alignItems:'center', flexWrap:'wrap', gap:4 },
  stepCircle: { width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700 },
  formSection: { padding:'32px 40px 40px' },
  sectionTitle: { fontSize:18, fontWeight:600, marginBottom:24, color:'#0d1117' },
  grid2: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 },
  field: { marginBottom:16 },
  label: { display:'block', fontSize:13, fontWeight:600, color:'#333', marginBottom:6 },
  input: { width:'100%', padding:'12px 14px', borderRadius:8, border:'1.5px solid #e5e7eb', fontSize:15, outline:'none', fontFamily:"'DM Sans', sans-serif", transition:'border-color 0.2s' },
  optionGroup: { display:'flex', flexDirection:'column', gap:8 },
  option: { padding:'10px 14px', borderRadius:8, border:'1.5px solid #e5e7eb', background:'#fff', fontSize:14, cursor:'pointer', textAlign:'left', fontFamily:"'DM Sans', sans-serif" },
  optionActive: { border:'1.5px solid #1a6b3c', background:'#f0faf4', color:'#1a6b3c', fontWeight:600 },
  timeGrid: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:8 },
  timeSlot: { padding:'10px 4px', borderRadius:8, border:'1.5px solid #e5e7eb', background:'#fff', fontSize:13, cursor:'pointer', fontFamily:"'DM Sans', sans-serif" },
  timeSlotActive: { border:'1.5px solid #1a6b3c', background:'#f0faf4', color:'#1a6b3c', fontWeight:600 },
  btn: { display:'inline-flex', alignItems:'center', padding:'12px 28px', background:'#1a6b3c', color:'#fff', border:'none', borderRadius:8, fontSize:15, fontWeight:600, cursor:'pointer', textDecoration:'none', fontFamily:"'DM Sans', sans-serif" },
  btnGhost: { padding:'12px 20px', border:'1.5px solid #e5e7eb', background:'#fff', borderRadius:8, fontSize:15, cursor:'pointer', fontFamily:"'DM Sans', sans-serif" },
  confirmCard: { background:'#f8f9fa', borderRadius:12, padding:'20px 24px', marginBottom:20 },
  confirmRow: { display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #eee' },
  noteBox: { background:'#f0faf4', border:'1px solid #b8e6cc', borderRadius:10, padding:'14px 18px', fontSize:14, color:'#1a2d1e', marginBottom:24 },
  error: { color:'#dc2626', fontSize:14, marginTop:12 },
  successWrap: { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fa', fontFamily:"'DM Sans', sans-serif" },
  successCard: { background:'#fff', borderRadius:20, padding:'60px 48px', textAlign:'center', boxShadow:'0 4px 24px rgba(0,0,0,0.08)', maxWidth:480 },
  successH2: { fontFamily:"'Fraunces', serif", fontSize:32, fontWeight:700, marginBottom:16 },
  successP: { fontSize:16, color:'#555', lineHeight:1.7, marginBottom:12 },
};
