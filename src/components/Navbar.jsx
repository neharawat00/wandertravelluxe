
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drop, setDrop] = useState(false);
  const { user, logout } = useAuth();
  const loc = useLocation();
  const nav = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '0.75rem 3rem' : '1.5rem 3rem',
      background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(79,195,247,0.12)' : 'none',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      transition: 'all 0.4s ease',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem', boxShadow: '0 0 20px rgba(79,195,247,0.5)',
        }}>✦</div>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 700,
          color: '#fff', letterSpacing: '0.5px',
        }}>
          Wander<span style={{ color: '#4FC3F7' }}>Luxe</span>
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '0', alignItems: 'center' }}>
        {[['/', 'Home'], ['/expeditions', 'Expeditions'], ['/compare', 'Compare']].map(([path, label]) => {
          const active = loc.pathname === path;
          return (
            <Link key={path} to={path} style={{
              textDecoration: 'none', padding: '0.5rem 1rem',
              fontSize: '0.875rem', fontFamily: 'Outfit, sans-serif', fontWeight: 500,
              color: active ? '#4FC3F7' : 'rgba(255,255,255,0.65)',
              borderBottom: active ? '1px solid #4FC3F7' : '1px solid transparent',
              transition: 'all 0.2s', letterSpacing: '0.3px',
            }}>{label}</Link>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {user ? (
          <div style={{ position: 'relative' }}>
            <button onClick={() => setDrop(!drop)} style={{
              display: 'flex', alignItems: 'center', gap: '0.6rem',
              background: 'rgba(79,195,247,0.1)', border: '1px solid rgba(79,195,247,0.25)',
              borderRadius: '50px', padding: '0.4rem 1rem 0.4rem 0.4rem',
              cursor: 'pointer', color: '#E8EDF5',
              fontFamily: 'Outfit, sans-serif', fontSize: '0.875rem',
            }}>
              <span style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 700, color: '#fff',
              }}>{user.avatar}</span>
              {user.name}
            </button>
            {drop && <div onClick={() => setDrop(false)} style={{ position: 'fixed', inset: 0, zIndex: 199 }} />}
            {drop && (
              <div style={{
                position: 'absolute', top: '115%', right: 0, minWidth: 180,
                background: '#1A1A1A', border: '1px solid rgba(79,195,247,0.15)',
                borderRadius: 12, overflow: 'hidden', zIndex: 200,
                boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
              }}>
                <div style={{ padding: '0.8rem 1rem', fontSize: '0.78rem', color: '#8892A4', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{user.email}</div>
                <button onClick={() => { logout(); setDrop(false); nav('/'); }} style={{
                  width: '100%', padding: '0.8rem 1rem', background: 'none', border: 'none',
                  textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem',
                  color: '#FF4FA3', fontFamily: 'Outfit, sans-serif',
                }}>→ Sign Out</button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login" style={{
              textDecoration: 'none', padding: '0.5rem 1.1rem', borderRadius: '50px',
              fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.15)', fontFamily: 'Outfit, sans-serif',
            }}>Sign In</Link>
            <Link to="/register" style={{
              textDecoration: 'none', padding: '0.55rem 1.4rem', borderRadius: '50px',
              fontSize: '0.875rem', fontWeight: 600, fontFamily: 'Outfit, sans-serif',
              background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
              color: '#fff', boxShadow: '0 0 24px rgba(79,195,247,0.35)',
            }}>Apply Now</Link>
          </>
        )}
      </div>
    </nav>
  );
}
