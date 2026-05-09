
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { packages } from '../data/data';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

export default function ExpeditionDetail() {
  const { id } = useParams();
  const pkg = packages.find(p => p.id === parseInt(id));
  const [tab, setTab] = useState('itinerary');
  const [activeDay, setActiveDay] = useState(0);
  const [bookForm, setBookForm] = useState({ name: '', email: '', phone: '', guests: '1', date: '', message: '' });
  const [booked, setBooked] = useState(false);
  const { wishlist, toggleWishlist } = useAuth();
  const nav = useNavigate();

  if (!pkg) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', background: '#0D0D0D', color: '#E8EDF5', fontFamily: 'Outfit,sans-serif' }}>
      <div style={{ fontSize: '3rem' }}>🌍</div>
      <h2 style={{ fontFamily: 'Cormorant Garamond,serif' }}>Expedition not found</h2>
      <Link to="/expeditions" style={{ color: '#4FC3F7' }}>← Back to Expeditions</Link>
    </div>
  );

  const wished = wishlist.includes(pkg.id);
  const TABS = ['itinerary', 'inclusions', 'book'];

  return (
    <div style={{ background: '#0D0D0D', color: '#E8EDF5', fontFamily: 'Outfit,sans-serif' }}>
      {/* Hero */}
      <div style={{ height: '65vh', background: pkg.grad, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,rgba(13,13,13,0.2) 0%,rgba(13,13,13,0.85) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence baseFrequency=\'0.9\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.5\'/%3E%3C/svg%3E")', backgroundSize: '200px' }} />
        <div style={{ position: 'absolute', top: '1.5rem', left: '3rem' }}>
          <Link to="/expeditions" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '5rem' }}>
            ← All Expeditions
          </Link>
        </div>
        <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', right: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: `1px solid ${pkg.badgeColor}40`, color: pkg.badgeColor, fontSize: '0.65rem', letterSpacing: '2.5px', textTransform: 'uppercase', padding: '0.3rem 0.8rem', borderRadius: 2, display: 'inline-block', marginBottom: '0.8rem' }}>{pkg.badge}</div>
            <h1 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 300, color: '#fff', lineHeight: 1.05, marginBottom: '0.5rem' }}>{pkg.name}</h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', fontStyle: 'italic' }}>{pkg.subtitle}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button onClick={() => toggleWishlist(pkg.id)} style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '0.6rem 1rem', borderRadius: 4, cursor: 'pointer', fontSize: '0.875rem', fontFamily: 'Outfit,sans-serif' }}>
              {wished ? '❤️ Saved' : '🤍 Save'}
            </button>
            <div style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, padding: '0.6rem 1.2rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2rem', fontWeight: 700, color: pkg.color, lineHeight: 1 }}>₹{pkg.price.toLocaleString()}</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>per person · incl. flights</div>
            </div>
          </div>
        </div>
      </div>

      {/* Meta strip */}
      <div style={{ background: '#111118', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '1.2rem 3rem', display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Duration', val: pkg.duration },
            { label: 'Route', val: pkg.route.split('→')[0] + ' →...' },
            { label: 'Max Group', val: pkg.maxGroup + ' guests' },
            { label: 'Difficulty', val: pkg.difficulty },
            { label: 'Best Season', val: pkg.season },
            { label: 'Rating', val: `⭐ ${pkg.rating} (${pkg.reviews})` },
          ].map(item => (
            <div key={item.label} style={{ fontSize: '0.8rem' }}>
              <span style={{ color: '#8892A4', letterSpacing: '0.5px' }}>{item.label}: </span>
              <span style={{ color: '#E8EDF5', fontWeight: 500 }}>{item.val}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 3rem', display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem', alignItems: 'start' }}>
        {/* Left */}
        <div>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: '0.8rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', letterSpacing: '0.5px',
                color: tab === t ? pkg.color : '#8892A4',
                borderBottom: tab === t ? `2px solid ${pkg.color}` : '2px solid transparent',
                marginBottom: '-1px', textTransform: 'capitalize', fontWeight: tab === t ? 500 : 400,
              }}>
                {t === 'book' ? '✈ Book' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {tab === 'itinerary' && (
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '2rem' }}>
              {/* Day selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {pkg.itinerary.map((day, i) => (
                  <button key={i} onClick={() => setActiveDay(i)} style={{
                    padding: '0.6rem 0.8rem', background: i === activeDay ? `${pkg.color}15` : 'none',
                    border: `1px solid ${i === activeDay ? pkg.color + '40' : 'rgba(255,255,255,0.07)'}`,
                    borderRadius: 4, cursor: 'pointer', textAlign: 'left',
                    color: i === activeDay ? pkg.color : '#8892A4',
                    fontFamily: 'Outfit,sans-serif', fontSize: '0.78rem', fontWeight: i === activeDay ? 500 : 400,
                    transition: 'all 0.2s',
                  }}>
                    Day {day.day} — {day.title}
                  </button>
                ))}
              </div>
              {/* Day detail */}
              <div style={{ background: '#111118', border: `1px solid ${pkg.color}25`, borderRadius: 8, padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                  <div style={{ background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, color: '#000', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>{pkg.itinerary[activeDay].day}</div>
                  <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.4rem', fontWeight: 600, color: '#E8EDF5' }}>{pkg.itinerary[activeDay].title}</h3>
                </div>
                <p style={{ color: '#8892A4', lineHeight: 1.75, fontSize: '0.9rem' }}>{pkg.itinerary[activeDay].desc}</p>
              </div>
            </div>
          )}

          {tab === 'inclusions' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ background: '#111118', border: '1px solid rgba(0,255,179,0.15)', borderRadius: 8, padding: '2rem' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem', color: '#00FFB3', marginBottom: '1.2rem', fontWeight: 600 }}>✓ What's Included</h3>
                {pkg.inclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.55rem 0', borderBottom: i < pkg.inclusions.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', fontSize: '0.875rem', color: '#E8EDF5' }}>
                    <span style={{ color: '#00FFB3', flexShrink: 0 }}>✓</span> {item}
                  </div>
                ))}
              </div>
              <div style={{ background: '#111118', border: '1px solid rgba(255,79,163,0.15)', borderRadius: 8, padding: '2rem' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem', color: '#FF4FA3', marginBottom: '1.2rem', fontWeight: 600 }}>✕ Not Included</h3>
                {pkg.exclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.55rem 0', borderBottom: i < pkg.exclusions.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', fontSize: '0.875rem', color: '#E8EDF5' }}>
                    <span style={{ color: '#FF4FA3', flexShrink: 0 }}>✕</span> {item}
                  </div>
                ))}
              </div>
              <div style={{ background: '#111118', border: `1px solid ${pkg.color}20`, borderRadius: 8, padding: '2rem', gridColumn: 'span 2' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem', color: pkg.color, marginBottom: '1.2rem', fontWeight: 600 }}>✦ Expedition Highlights</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  {pkg.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.6rem', padding: '0.6rem 0.8rem', background: `${pkg.color}08`, borderRadius: 4, fontSize: '0.82rem', color: '#E8EDF5' }}>
                      <span style={{ color: pkg.color }}>◈</span> {h}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'book' && (
            <div style={{ background: '#111118', border: `1px solid ${pkg.color}25`, borderRadius: 8, padding: '2.5rem' }}>
              {booked ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
                  <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2rem', fontWeight: 300, color: '#4FC3F7', marginBottom: '1rem' }}>Application Received!</h3>
                  <p style={{ color: '#8892A4', lineHeight: 1.7 }}>Our expedition team will contact you within 24 hours to confirm availability and discuss your bespoke itinerary.</p>
                </div>
              ) : (
                <>
                  <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.6rem', fontWeight: 300, marginBottom: '0.5rem', color: '#E8EDF5' }}>Apply for this Expedition</h3>
                  <p style={{ color: '#8892A4', fontSize: '0.85rem', marginBottom: '2rem' }}>Spots are extremely limited. Submit your application and our team will respond within 24 hours.</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    {[['name', 'Full Name', 'text', 'Your full name'], ['email', 'Email Address', 'email', 'you@email.com'], ['phone', 'Phone / WhatsApp', 'tel', '+91 98765 43210'], ['guests', 'Number of Guests', 'number', '1']].map(([key, label, type, placeholder]) => (
                      <div key={key}>
                        <label style={{ fontSize: '0.72rem', color: '#8892A4', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                        <input type={type} placeholder={placeholder} value={bookForm[key]} onChange={e => setBookForm(p => ({ ...p, [key]: e.target.value }))}
                          style={{ width: '100%', padding: '0.75rem', background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, color: '#E8EDF5', fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none' }}
                          onFocus={e => e.target.style.borderColor = pkg.color}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                        />
                      </div>
                    ))}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.72rem', color: '#8892A4', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Preferred Departure Month</label>
                    <input type="month" value={bookForm.date} onChange={e => setBookForm(p => ({ ...p, date: e.target.value }))}
                      style={{ width: '100%', padding: '0.75rem', background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, color: '#E8EDF5', fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none', colorScheme: 'dark' }}
                    />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ fontSize: '0.72rem', color: '#8892A4', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Special Requirements or Questions</label>
                    <textarea value={bookForm.message} onChange={e => setBookForm(p => ({ ...p, message: e.target.value }))} rows={3}
                      style={{ width: '100%', padding: '0.75rem', background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, color: '#E8EDF5', fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none', resize: 'vertical' }}
                    />
                  </div>
                  <button onClick={() => setBooked(true)} style={{ width: '100%', padding: '1rem', background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, border: 'none', borderRadius: 4, color: '#000', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', letterSpacing: '0.5px' }}>
                    Submit Expedition Application →
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '0.72rem', color: '#8892A4', marginTop: '0.8rem' }}>No payment required at this stage. Our team will reach out within 24 hours.</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ position: 'sticky', top: '5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ background: '#111118', border: `1px solid ${pkg.color}20`, borderRadius: 8, padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2.5rem', fontWeight: 700, color: pkg.color, lineHeight: 1 }}>₹{pkg.price.toLocaleString()}</div>
            <div style={{ fontSize: '0.75rem', color: '#8892A4', marginTop: '0.3rem', marginBottom: '1.2rem' }}>
              <span style={{ textDecoration: 'line-through', marginRight: '0.4rem', opacity: 0.5 }}>₹{pkg.originalPrice.toLocaleString()}</span>
              per person · all-inclusive
            </div>
            <button onClick={() => setTab('book')} style={{ width: '100%', padding: '0.9rem', background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, border: 'none', borderRadius: 4, color: '#000', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', marginBottom: '0.75rem' }}>
              Apply for This Expedition
            </button>
            <button onClick={() => nav('/compare')} style={{ width: '100%', padding: '0.8rem', background: 'transparent', border: `1px solid ${pkg.color}40`, borderRadius: 4, color: pkg.color, fontFamily: 'Outfit,sans-serif', fontSize: '0.85rem', cursor: 'pointer' }}>
              Compare Packages
            </button>
          </div>

          <div style={{ background: '#111118', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '1.5rem' }}>
            <h4 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1rem', marginBottom: '1rem', color: '#E8EDF5', fontWeight: 600 }}>At a Glance</h4>
            {[['Duration', pkg.duration], ['Route', pkg.route.substring(0, 35) + '...'], ['Group Size', 'Max ' + pkg.maxGroup + ' guests'], ['Difficulty', pkg.difficulty], ['Best Season', pkg.season]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: '0.8rem' }}>
                <span style={{ color: '#8892A4' }}>{k}</span>
                <span style={{ color: '#E8EDF5', fontWeight: 500, textAlign: 'right', maxWidth: '55%' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
