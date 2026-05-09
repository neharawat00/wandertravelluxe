
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { testimonials, stats, monthlyData, expeditions, packages } from '../data/data';
import Footer from '../components/Footer';
import TouristLocations from '../components/TouristLocations';

function CountUp({ value, suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 2200, steps = 80, inc = value / steps;
        let c = 0, i = 0;
        const t = setInterval(() => {
          i++; c = Math.min(c + inc, value);
          setCount(c);
          if (i >= steps) clearInterval(t);
        }, dur / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  return (
    <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : Math.round(count).toLocaleString()}{suffix}</span>
  );
}

export default function Home() {
  const [activeTest, setActiveTest] = useState(0);
  const [hoveredExp, setHoveredExp] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setActiveTest(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: '#0D0D0D', color: '#E8EDF5', fontFamily: 'Outfit, sans-serif' }}>

      {/* ── HERO ── */}
      <section style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>

        {/* Video background */}
        <video autoPlay muted loop playsInline style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', opacity: 0.2,
        }}>
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>

        {/* Aurora gradient blobs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', top: '15%', left: '10%',
            width: 600, height: 300, borderRadius: '50%',
            background: 'radial-gradient(ellipse,rgba(79,195,247,0.25) 0%,transparent 70%)',
            animation: 'aurora 8s ease-in-out infinite', filter: 'blur(40px)',
          }} />
          <div style={{
            position: 'absolute', top: '30%', right: '5%',
            width: 500, height: 250, borderRadius: '50%',
            background: 'radial-gradient(ellipse,rgba(179,71,255,0.2) 0%,transparent 70%)',
            animation: 'aurora 10s ease-in-out infinite 2s', filter: 'blur(50px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '20%', left: '30%',
            width: 400, height: 200, borderRadius: '50%',
            background: 'radial-gradient(ellipse,rgba(0,255,179,0.15) 0%,transparent 70%)',
            animation: 'aurora 12s ease-in-out infinite 4s', filter: 'blur(60px)',
          }} />
        </div>

        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'linear-gradient(rgba(79,195,247,1) 1px,transparent 1px),linear-gradient(90deg,rgba(79,195,247,1) 1px,transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 880, padding: '0 2rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            background: 'rgba(79,195,247,0.08)', border: '1px solid rgba(79,195,247,0.25)',
            color: '#4FC3F7', fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase',
            padding: '0.5rem 1.4rem', borderRadius: 4, marginBottom: '2rem',
            animation: 'fadeUp 0.8s ease both',
          }}>
            ◈ Ultra-Premium Expedition Travel · Est. 2016
          </div>

          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(3.5rem,8vw,7.5rem)', fontWeight: 300,
            lineHeight: 0.95, marginBottom: '2rem', letterSpacing: '-2px',
            animation: 'fadeUp 0.8s ease 0.15s both',
          }}>
            The World's<br />
            <em style={{
              fontStyle: 'italic', fontWeight: 600,
              background: 'linear-gradient(135deg,#4FC3F7,#B347FF,#00FFB3)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              animation: 'glow 4s ease-in-out infinite',
            }}>Last Wild Places</em>
          </h1>

          <p style={{
            fontSize: '1.1rem', color: 'rgba(232,237,245,0.65)', maxWidth: 560, margin: '0 auto 3rem',
            lineHeight: 1.8, animation: 'fadeUp 0.8s ease 0.3s both', fontWeight: 300,
          }}>
            Polar bears on Arctic ice. Tribal festivals in Papua New Guinea. Private yachts in the Galápagos. Maximum 12 guests. Zero compromise.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeUp 0.8s ease 0.45s both' }}>
            <Link to="/expeditions" style={{
              background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
              color: '#fff', padding: '1rem 2.5rem', borderRadius: 4,
              fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
              boxShadow: '0 0 40px rgba(79,195,247,0.3), 0 0 80px rgba(179,71,255,0.15)',
              letterSpacing: '0.5px',
            }}>View Expeditions →</Link>
            <Link to="/compare" style={{
              background: 'transparent', color: '#E8EDF5',
              border: '1px solid rgba(232,237,245,0.2)',
              padding: '1rem 2.5rem', borderRadius: 4,
              fontWeight: 400, fontSize: '0.95rem', textDecoration: 'none', letterSpacing: '0.5px',
            }}>Compare Packages</Link>
          </div>

          {/* Stat pills */}
          <div style={{
            display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '4rem', flexWrap: 'wrap',
            animation: 'fadeUp 0.8s ease 0.6s both',
          }}>
            {[
              { label: 'Max group', val: '12 pax' },
              { label: 'Countries', val: '68' },
              { label: 'Satisfaction', val: '99.2%' },
              { label: 'Expeditions', val: '2,840+' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 4, padding: '0.6rem 1.2rem', textAlign: 'center',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.3rem', fontWeight: 600, color: '#4FC3F7' }}>{s.val}</div>
                <div style={{ fontSize: '0.7rem', color: '#8892A4', letterSpacing: '1px', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll line */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          color: 'rgba(79,195,247,0.4)', fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase',
        }}>
          <div style={{ width: 1, height: 50, background: 'linear-gradient(to bottom,rgba(79,195,247,0.5),transparent)' }} />
          SCROLL
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ borderTop: '1px solid rgba(79,195,247,0.1)', borderBottom: '1px solid rgba(79,195,247,0.1)', background: 'rgba(79,195,247,0.03)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: '2rem 1.5rem', textAlign: 'center',
              borderRight: i < 3 ? '1px solid rgba(79,195,247,0.08)' : 'none',
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond,serif', fontSize: '2.8rem', fontWeight: 600,
                background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1,
              }}>
                <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </div>
              <div style={{ color: '#8892A4', fontSize: '0.75rem', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '0.4rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPEDITIONS GRID ── */}
      <section style={{ padding: '7rem 3rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>◈ FEATURED EXPEDITIONS</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, lineHeight: 1.1 }}>
              Places Most Travellers<br /><em style={{ fontStyle: 'italic', color: '#4FC3F7' }}>Never Reach</em>
            </h2>
          </div>
          <Link to="/expeditions" style={{ color: '#4FC3F7', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.5px', borderBottom: '1px solid rgba(79,195,247,0.4)', paddingBottom: '2px' }}>
            All expeditions →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.2rem' }}>
          {expeditions.map((e, i) => (
            <div key={e.id}
              style={{
                borderRadius: 8, overflow: 'hidden', cursor: 'pointer', position: 'relative',
                height: i === 0 ? 480 : 340,
                gridColumn: i === 0 ? 'span 2' : 'span 1',
                background: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.7)), url(${e.image}) center/cover`,
                border: hoveredExp === e.id ? `1px solid ${e.color}` : '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.4s ease',
                transform: hoveredExp === e.id ? 'scale(1.01)' : 'scale(1)',
                boxShadow: hoveredExp === e.id ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${e.color}30` : 'none',
              }}
              onMouseOver={() => setHoveredExp(e.id)}
              onMouseOut={() => setHoveredExp(null)}
              onClick={() => nav('/expeditions/' + e.id)}
            >
              {/* Noise texture overlay */}
              <div style={{ position: 'absolute', inset: 0, opacity: 0.3, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")', backgroundSize: '200px' }} />
              {/* Gradient overlay */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.92) 0%,rgba(0,0,0,0.1) 55%,transparent 100%)' }} />
              {/* Tag */}
              <div style={{
                position: 'absolute', top: '1.2rem', left: '1.2rem',
                background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
                border: `1px solid ${e.color}40`,
                color: e.color, fontSize: '0.65rem', letterSpacing: '2px', textTransform: 'uppercase',
                padding: '0.3rem 0.8rem', borderRadius: 2,
              }}>{e.tag}</div>
              {/* Icon */}
              <div style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', fontSize: '1.8rem' }}>{e.icon}</div>
              {/* Info */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.8rem' }}>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{e.region}</p>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', color: '#fff', fontSize: i === 0 ? '2.2rem' : '1.6rem', fontWeight: 600, lineHeight: 1.1, marginBottom: '0.3rem' }}>{e.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', marginBottom: '1rem', fontStyle: 'italic' }}>{e.tagline}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>⏱ {e.days} Days</span>
                  <span style={{ fontFamily: 'Cormorant Garamond,serif', color: e.color, fontSize: '1.2rem', fontWeight: 700 }}>
                    ₹{e.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO SECTION ── */}
      <section style={{ padding: '7rem 3rem', background: '#111118', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(79,195,247,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '2rem' }}>◈ OUR PHILOSOPHY</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 300, lineHeight: 1.2, marginBottom: '2.5rem' }}>
            "We believe the most<br />
            <em style={{ fontStyle: 'italic', color: '#4FC3F7' }}>transformative travel</em><br />
            happens at the edges of the world."
          </h2>
          <p style={{ color: '#8892A4', fontSize: '1rem', lineHeight: 1.85, maxWidth: 620, margin: '0 auto 3rem', fontWeight: 300 }}>
            Every WanderLuxe expedition is limited to 12 guests maximum. Every guide has spent years — often decades — in their destination. Every detail, from the 600-thread-count expedition sleeping bag to the marine biologist on your yacht, is considered obsessively.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', marginTop: '4rem' }}>
            {[
              { icon: '◎', title: 'Small Groups Only', desc: 'Maximum 12 guests. Never more. The wildlife barely notices you.' },
              { icon: '◈', title: 'Expert-Led Always', desc: 'Glaciologists on ice. Marine biologists at sea. Anthropologists in the field.' },
              { icon: '◇', title: 'Zero Compromise', desc: 'Business class flights. The finest local lodges. Every meal a memory.' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: '2rem', border: '1px solid rgba(79,195,247,0.1)',
                borderRadius: 8, textAlign: 'left',
                background: 'rgba(79,195,247,0.02)',
              }}>
                <div style={{ fontSize: '1.5rem', color: '#4FC3F7', marginBottom: '1rem', fontFamily: 'monospace' }}>{item.icon}</div>
                <h4 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.6rem', color: '#E8EDF5' }}>{item.title}</h4>
                <p style={{ color: '#8892A4', fontSize: '0.86rem', lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PACKAGES ── */}
      <section style={{ padding: '7rem 3rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem' }}>
          <div>
            <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>◈ CURATED PACKAGES</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300 }}>
              Each One, <em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Unrepeatable</em>
            </h2>
          </div>
          <Link to="/expeditions" style={{ color: '#4FC3F7', textDecoration: 'none', fontSize: '0.875rem', borderBottom: '1px solid rgba(79,195,247,0.4)', paddingBottom: '2px' }}>All packages →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(360px,1fr))', gap: '1.2rem' }}>
          {packages.slice(0, 3).map(pkg => (
            <div key={pkg.id} style={{
              background: '#111118', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 8, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s',
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = pkg.color + '40'; e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${pkg.color}15`; e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = ''; }}
            onClick={() => nav('/expeditions/' + pkg.id)}
            >
              <div style={{ height: 220, background: pkg.grad, position: 'relative', overflow: 'hidden' }}>
                <img 
                  src={pkg.image} 
                  alt={pkg.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.25))' }} />
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.3\'/%3E%3C/svg%3E")', backgroundSize: '200px', opacity: 0.15 }} />
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: `1px solid ${pkg.badgeColor}40`, color: pkg.badgeColor, fontSize: '0.62rem', letterSpacing: '2px', textTransform: 'uppercase', padding: '0.28rem 0.75rem', borderRadius: 2 }}>{pkg.badge}</div>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.4)', color: '#E8EDF5', fontSize: '0.72rem', padding: '0.28rem 0.7rem', borderRadius: 2 }}>{pkg.category}</div>
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>👥 Max {pkg.maxGroup}</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>⭐ {pkg.rating} ({pkg.reviews})</span>
                </div>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.3rem', fontWeight: 600, marginBottom: '0.2rem', color: '#E8EDF5' }}>{pkg.name}</h3>
                <p style={{ color: '#8892A4', fontSize: '0.78rem', marginBottom: '0.8rem', fontStyle: 'italic' }}>{pkg.subtitle}</p>
                <p style={{ color: '#8892A4', fontSize: '0.78rem', marginBottom: '1.2rem' }}>📍 {pkg.route}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.2rem' }}>
                  {pkg.highlights.slice(0, 3).map((h, i) => (
                    <span key={i} style={{ background: `${pkg.color}12`, color: pkg.color, fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: 2, border: `1px solid ${pkg.color}25` }}>✓ {h}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.7rem', fontWeight: 700, color: pkg.color, lineHeight: 1 }}>₹{pkg.price.toLocaleString()}</div>
                    <div style={{ fontSize: '0.7rem', color: '#8892A4' }}>
                      <span style={{ textDecoration: 'line-through', marginRight: '0.4rem', opacity: 0.5 }}>₹{pkg.originalPrice.toLocaleString()}</span>per person
                    </div>
                  </div>
                  <button style={{ background: `linear-gradient(135deg,${pkg.color},${pkg.color}99)`, color: '#000', border: 'none', padding: '0.6rem 1.3rem', borderRadius: 4, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Outfit,sans-serif' }}>
                    Apply →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ANALYTICS ── */}
      <section style={{ padding: '7rem 3rem', background: '#0D0D0D' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>◈ EXPEDITION DATA</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300 }}>
              Annual <em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Growth & Impact</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ background: '#111118', border: '1px solid rgba(79,195,247,0.1)', borderRadius: 8, padding: '2rem' }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.1rem', marginBottom: '1.5rem', color: '#E8EDF5', fontWeight: 400 }}>Monthly Bookings 2024</h3>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4FC3F7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4FC3F7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: '#8892A4', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8892A4', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid rgba(79,195,247,0.2)', borderRadius: 8, color: '#E8EDF5', fontSize: 12 }} />
                  <Area type="monotone" dataKey="bookings" stroke="#4FC3F7" strokeWidth={2} fill="url(#gb)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: '#111118', border: '1px solid rgba(179,71,255,0.1)', borderRadius: 8, padding: '2rem' }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.1rem', marginBottom: '1.5rem', color: '#E8EDF5', fontWeight: 400 }}>Revenue by Month (₹ Lakhs)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyData}>
                  <defs>
                    <linearGradient id="gp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#B347FF" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#B347FF" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: '#8892A4', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8892A4', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => (v / 100000).toFixed(0) + 'L'} />
                  <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid rgba(179,71,255,0.2)', borderRadius: 8, color: '#E8EDF5', fontSize: 12 }} formatter={v => ['₹' + (v / 100000).toFixed(1) + 'L', 'Revenue']} />
                  <Bar dataKey="revenue" fill="url(#gp)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '7rem 3rem', background: '#111118' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '0.8rem' }}>◈ FIELD REPORTS</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 300, marginBottom: '4rem' }}>
            From Those Who<br /><em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Went There</em>
          </h2>
          <div style={{ position: 'relative', minHeight: 260 }}>
            {testimonials.map((t, i) => (
              <div key={t.id} style={{
                position: i === activeTest ? 'relative' : 'absolute',
                top: 0, left: 0, right: 0,
                opacity: i === activeTest ? 1 : 0,
                transition: 'opacity 0.7s ease',
              }}>
                <div style={{ fontSize: '0.7rem', color: '#4FC3F7', letterSpacing: '2px', marginBottom: '1rem', textTransform: 'uppercase' }}>
                  {'★'.repeat(t.rating)}
                </div>
                <p style={{
                  fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(1.1rem,2.5vw,1.5rem)',
                  fontStyle: 'italic', fontWeight: 300, lineHeight: 1.65, color: 'rgba(232,237,245,0.85)', marginBottom: '2rem',
                }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#4FC3F7,#B347FF)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.9rem', color: '#fff',
                  }}>{t.avatar}</div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#E8EDF5' }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#8892A4' }}>{t.profession} · {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2.5rem' }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTest(i)} style={{
                width: i === activeTest ? 32 : 8, height: 8, borderRadius: 4,
                background: i === activeTest ? '#4FC3F7' : 'rgba(255,255,255,0.15)',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '7rem 3rem', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(79,195,247,0.05),rgba(179,71,255,0.05))' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(79,195,247,0.08) 0%,transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.2rem,5vw,4rem)', fontWeight: 300, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Ready for the<br /><em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Extraordinary?</em>
          </h2>
          <p style={{ color: '#8892A4', fontSize: '1rem', lineHeight: 1.8, marginBottom: '3rem', fontWeight: 300 }}>
            Each expedition has limited spots. Our most popular departures sell out 8–14 months ahead. Don't let the extraordinary pass you by.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{ background: 'linear-gradient(135deg,#4FC3F7,#B347FF)', color: '#fff', padding: '1rem 2.5rem', borderRadius: 4, fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', boxShadow: '0 0 40px rgba(79,195,247,0.25)', letterSpacing: '0.5px' }}>
              Apply for an Expedition
            </Link>
            <Link to="/expeditions" style={{ background: 'transparent', color: '#E8EDF5', border: '1px solid rgba(232,237,245,0.2)', padding: '1rem 2.5rem', borderRadius: 4, fontWeight: 400, fontSize: '0.95rem', textDecoration: 'none' }}>
              Browse All Expeditions
            </Link>
          </div>
        </div>
      </section>

      <TouristLocations />
      <Footer />

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(35px)} to{opacity:1;transform:translateY(0)} }
        @keyframes aurora { 0%,100%{opacity:0.6;transform:translateX(0) scaleX(1)} 50%{opacity:1;transform:translateX(30px) scaleX(1.1)} }
        @keyframes glow { 0%,100%{filter:brightness(1)} 50%{filter:brightness(1.2)} }
      `}</style>
    </div>
  );
}
