
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = e => {
    e.preventDefault(); setErr(''); setLoading(true);
    setTimeout(() => {
      const res = login(form.email, form.password);
      if (res.success) nav('/');
      else setErr(res.error);
      setLoading(false);
    }, 900);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'Outfit, sans-serif', background: '#0D0D0D' }}>
      {/* Left decorative */}
      <div style={{ flex: '0 0 45%', background: 'linear-gradient(160deg,#0D0D0D 0%,#111135 50%,#0D1A2D 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
        {/* Aurora blobs */}
        <div style={{ position: 'absolute', top: '10%', left: '-10%', width: 400, height: 300, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(79,195,247,0.2) 0%,transparent 70%)', filter: 'blur(40px)', animation: 'aurora 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '-10%', width: 350, height: 250, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(179,71,255,0.18) 0%,transparent 70%)', filter: 'blur(50px)', animation: 'aurora 11s ease-in-out infinite 3s' }} />
        {/* Grid */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'linear-gradient(rgba(79,195,247,1) 1px,transparent 1px),linear-gradient(90deg,rgba(79,195,247,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative', textAlign: 'center', maxWidth: 380 }}>
          <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '0.3rem' }}>✦ Wander<span style={{ color: '#4FC3F7' }}>Luxe</span></div>
          <div style={{ color: '#4FC3F7', fontSize: '0.65rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '3rem' }}>Ultra-Premium Expeditions</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2.6rem', fontWeight: 300, color: '#E8EDF5', lineHeight: 1.15, marginBottom: '1.5rem' }}>
            The World's<br /><em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Most Exclusive</em><br />Adventures Await
          </h2>
          <p style={{ color: '#8892A4', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '3rem' }}>Sign in to access your expedition dashboard, saved itineraries, and exclusive member-only departures.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {[['◎', 'Max 12 Guests'], ['◈', '68 Countries'], ['◇', '99.2% Satisfaction'], ['✦', 'Expert-Led Always']].map(([icon, label]) => (
              <div key={label} style={{ background: 'rgba(79,195,247,0.06)', border: '1px solid rgba(79,195,247,0.15)', borderRadius: 6, padding: '0.8rem', textAlign: 'center' }}>
                <div style={{ color: '#4FC3F7', fontSize: '1.2rem', marginBottom: '0.3rem', fontFamily: 'monospace' }}>{icon}</div>
                <div style={{ color: '#E8EDF5', fontSize: '0.75rem', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes aurora{0%,100%{opacity:0.6;transform:translateX(0)}50%{opacity:1;transform:translateX(20px)}}`}</style>
      </div>

      {/* Right form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2.5rem', background: '#0D0D0D' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#4FC3F7', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginBottom: '2.5rem' }}>← Back to Home</Link>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2.2rem', fontWeight: 300, marginBottom: '0.4rem', color: '#E8EDF5' }}>Sign In</h2>
          <p style={{ color: '#8892A4', fontSize: '0.875rem', marginBottom: '2rem' }}>
            New here?{' '}<Link to="/register" style={{ color: '#4FC3F7', textDecoration: 'none', fontWeight: 500 }}>Create a free account</Link>
          </p>
          {err && <div style={{ background: 'rgba(255,79,163,0.08)', border: '1px solid rgba(255,79,163,0.25)', color: '#FF4FA3', padding: '0.8rem 1rem', borderRadius: 6, fontSize: '0.85rem', marginBottom: '1.2rem' }}>⚠ {err}</div>}
          <form onSubmit={handle} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[['email', 'EMAIL', 'email', 'you@email.com'], ['password', 'PASSWORD', show ? 'text' : 'password', '••••••••']].map(([key, label, type, placeholder]) => (
              <div key={key}>
                <label style={{ fontSize: '0.68rem', color: '#8892A4', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>{label}</label>
                <div style={{ position: 'relative' }}>
                  <input type={type} required placeholder={placeholder} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                    style={{ width: '100%', padding: '0.9rem 1rem', background: '#111118', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, color: '#E8EDF5', fontFamily: 'Outfit,sans-serif', fontSize: '0.95rem', outline: 'none', paddingRight: key === 'password' ? '3rem' : '1rem' }}
                    onFocus={e => e.target.style.borderColor = '#4FC3F7'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                  {key === 'password' && <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#8892A4' }}>{show ? '🙈' : '👁'}</button>}
                </div>
              </div>
            ))}
            <div style={{ textAlign: 'right' }}><a href="#" style={{ color: '#4FC3F7', fontSize: '0.8rem', textDecoration: 'none' }}>Forgot password?</a></div>
            <button type="submit" disabled={loading} style={{ padding: '0.95rem', background: loading ? '#333' : 'linear-gradient(135deg,#4FC3F7,#B347FF)', border: 'none', borderRadius: 6, color: loading ? '#666' : '#fff', fontFamily: 'Outfit,sans-serif', fontWeight: 600, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 0 30px rgba(79,195,247,0.25)', letterSpacing: '0.5px' }}>
              {loading ? 'Signing in...' : '→ Access My Account'}
            </button>
          </form>
          <div style={{ marginTop: '2rem', padding: '1rem', background: '#111118', borderRadius: 8, border: '1px solid rgba(79,195,247,0.12)', fontSize: '0.78rem', color: '#8892A4' }}>
            <span style={{ color: '#4FC3F7', fontWeight: 500 }}>Demo: </span>
            Email: <code style={{ color: '#E8EDF5' }}>demo@wanderluxe.com</code> &nbsp;
            Password: <code style={{ color: '#E8EDF5' }}>demo123</code>
          </div>
        </div>
      </div>
    </div>
  );
}
