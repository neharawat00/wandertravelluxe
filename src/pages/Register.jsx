
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', country: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();

  const handle = e => {
    e.preventDefault(); setErr('');
    if (form.password !== form.confirm) { setErr('Passwords do not match'); return; }
    setLoading(true);
    setTimeout(() => {
      const res = register(form.name, form.email, form.password);
      if (res.success) nav('/');
      else setErr(res.error);
      setLoading(false);
    }, 900);
  };

  const inp = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label style={{ fontSize: '0.68rem', color: '#8892A4', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>{label}</label>
      <input type={type} required placeholder={placeholder} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
        style={{ width: '100%', padding: '0.85rem 1rem', background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, color: '#E8EDF5', fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none' }}
        onFocus={e => e.target.style.borderColor = '#4FC3F7'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
      />
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'Outfit,sans-serif', background: '#0D0D0D' }}>
      {/* Left */}
      <div style={{ flex: '0 0 38%', background: 'linear-gradient(160deg,#111135 0%,#0D1A2D 50%,#0D1A10 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '-15%', width: 350, height: 250, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(0,255,179,0.15) 0%,transparent 70%)', filter: 'blur(50px)' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '-15%', width: 300, height: 200, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(79,195,247,0.15) 0%,transparent 70%)', filter: 'blur(50px)' }} />
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.8rem', fontWeight: 700, color: '#fff', marginBottom: '2rem' }}>✦ Wander<span style={{ color: '#4FC3F7' }}>Luxe</span></div>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2.2rem', fontWeight: 300, color: '#E8EDF5', lineHeight: 1.2, marginBottom: '1.5rem' }}>
            Join the World's Most<br /><em style={{ color: '#00FFB3', fontStyle: 'italic' }}>Exclusive</em> Travel Club
          </h2>
          <p style={{ color: '#8892A4', fontSize: '0.875rem', lineHeight: 1.8, marginBottom: '2rem' }}>Create your free account and gain access to limited-departure expeditions to the planet's last wild places.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {['◎ Priority access to new expeditions', '◈ Member-exclusive departure discounts', '◇ Personal expedition concierge', '✦ Curated adventure newsletter', '✸ Private expedition alumni community'].map(f => (
              <div key={f} style={{ background: 'rgba(79,195,247,0.05)', border: '1px solid rgba(79,195,247,0.12)', borderRadius: 6, padding: '0.65rem 1rem', textAlign: 'left', fontSize: '0.82rem', color: '#E8EDF5' }}>{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2.5rem', background: '#111118', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 480 }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#4FC3F7', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginBottom: '2rem' }}>← Back to Home</Link>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2rem', fontWeight: 300, marginBottom: '0.4rem', color: '#E8EDF5' }}>Create Account</h2>
          <p style={{ color: '#8892A4', fontSize: '0.875rem', marginBottom: '2rem' }}>
            Already a member?{' '}<Link to="/login" style={{ color: '#4FC3F7', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
          </p>
          {err && <div style={{ background: 'rgba(255,79,163,0.08)', border: '1px solid rgba(255,79,163,0.25)', color: '#FF4FA3', padding: '0.8rem 1rem', borderRadius: 6, fontSize: '0.85rem', marginBottom: '1.2rem' }}>⚠ {err}</div>}
          <form onSubmit={handle} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {inp('name', 'Full Name', 'text', 'Your full name')}
              {inp('phone', 'Phone / WhatsApp', 'tel', '+1 234 567 8900')}
            </div>
            {inp('email', 'Email Address', 'email', 'you@email.com')}
            <div>
              <label style={{ fontSize: '0.68rem', color: '#8892A4', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>COUNTRY OF RESIDENCE</label>
              <select value={form.country} onChange={e => setForm(p => ({ ...p, country: e.target.value }))} style={{ width: '100%', padding: '0.85rem 1rem', background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, color: form.country ? '#E8EDF5' : '#8892A4', fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none' }}>
                <option value="">Select country...</option>
                {['India', 'United Kingdom', 'United States', 'Australia', 'Canada', 'Singapore', 'UAE', 'Germany', 'France', 'Japan', 'Other'].map(c => <option key={c} value={c} style={{ color: '#1A1A1A' }}>{c}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {inp('password', 'Password', 'password', 'Min 6 characters')}
              {inp('confirm', 'Confirm Password', 'password', 'Repeat password')}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#8892A4', padding: '0.8rem 1rem', background: 'rgba(79,195,247,0.04)', borderRadius: 6, border: '1px solid rgba(79,195,247,0.1)', lineHeight: 1.6 }}>
              By creating an account you agree to our <a href="#" style={{ color: '#4FC3F7', textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: '#4FC3F7', textDecoration: 'none' }}>Privacy Policy</a>.
            </div>
            <button type="submit" disabled={loading} style={{ padding: '1rem', background: loading ? '#333' : 'linear-gradient(135deg,#4FC3F7,#B347FF)', border: 'none', borderRadius: 6, color: loading ? '#666' : '#fff', fontFamily: 'Outfit,sans-serif', fontWeight: 600, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 0 30px rgba(79,195,247,0.2)', letterSpacing: '0.5px' }}>
              {loading ? 'Creating account...' : '→ Create My Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
