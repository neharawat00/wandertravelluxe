
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { packages, categoryIcons } from '../data/data';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

const CATS = ['All', 'Polar', 'Trekking', 'Arctic', 'Ocean', 'Desert', 'Cultural'];

export default function Expeditions() {
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('popular');
  const [search, setSearch] = useState('');
  const { wishlist, toggleWishlist } = useAuth();
  const nav = useNavigate();

  let list = packages.filter(p =>
    (cat === 'All' || p.category === cat) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.route.toLowerCase().includes(search.toLowerCase()) ||
     p.subtitle.toLowerCase().includes(search.toLowerCase()))
  );
  if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  if (sort === 'popular') list = [...list].sort((a, b) => b.reviews - a.reviews);

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', fontFamily: 'Outfit, sans-serif' }}>
      {/* Hero */}
      <div style={{ paddingTop: '7rem', paddingBottom: '4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(79,195,247,0.1) 0%,transparent 60%)' }} />
        <div style={{ position: 'relative' }}>
          <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>◈ ALL EXPEDITIONS</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,6vw,5rem)', fontWeight: 300, color: '#E8EDF5', marginBottom: '1rem', lineHeight: 1.05 }}>
            Choose Your<br /><em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Adventure</em>
          </h1>
          <p style={{ color: '#8892A4', fontSize: '1rem', maxWidth: 520, margin: '0 auto' }}>
            Six continents. Six extraordinary expeditions. One rule: no ordinary.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 3rem 3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          {/* Search */}
          <input
            type="text" placeholder="Search expeditions..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              background: '#111118', border: '1px solid rgba(79,195,247,0.2)',
              borderRadius: 4, padding: '0.7rem 1.2rem', color: '#E8EDF5',
              fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none',
              width: 280,
            }}
          />
          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            background: '#111118', border: '1px solid rgba(79,195,247,0.2)',
            borderRadius: 4, padding: '0.7rem 1.2rem', color: '#E8EDF5',
            fontFamily: 'Outfit,sans-serif', fontSize: '0.875rem', outline: 'none', cursor: 'pointer',
          }}>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '0.5rem 1.2rem', borderRadius: 4, border: '1px solid',
              borderColor: cat === c ? '#4FC3F7' : 'rgba(255,255,255,0.1)',
              background: cat === c ? 'rgba(79,195,247,0.12)' : 'transparent',
              color: cat === c ? '#4FC3F7' : '#8892A4',
              fontFamily: 'Outfit,sans-serif', fontSize: '0.82rem', cursor: 'pointer',
              letterSpacing: '0.3px',
            }}>
              {categoryIcons[c] || ''} {c}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(360px,1fr))', gap: '1.2rem' }}>
          {list.map(pkg => {
            const wished = wishlist.includes(pkg.id);
            return (
              <div key={pkg.id} style={{
                background: '#111118', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 8, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s',
                position: 'relative',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = pkg.color + '40'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.4)`; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              onClick={() => nav('/expeditions/' + pkg.id)}
              >
                <div style={{ height: 200, background: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.45)), url(${pkg.image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'}) center/cover`, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.25, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence baseFrequency=\'0.9\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.4\'/%3E%3C/svg%3E")', backgroundSize: '200px' }} />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: `1px solid ${pkg.badgeColor}40`, color: pkg.badgeColor, fontSize: '0.62rem', letterSpacing: '2px', textTransform: 'uppercase', padding: '0.28rem 0.75rem', borderRadius: 2 }}>{pkg.badge}</div>
                  <button
                    onClick={e => { e.stopPropagation(); toggleWishlist(pkg.id); }}
                    style={{ position: 'absolute', top: '0.8rem', right: '0.8rem', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: 34, height: 34, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >{wished ? '❤️' : '🤍'}</button>
                  <div style={{ position: 'absolute', bottom: '0.8rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem' }}>⏱ {pkg.duration}</span>
                    <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem' }}>👥 Max {pkg.maxGroup}</span>
                  </div>
                </div>
                <div style={{ padding: '1.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <h3 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.25rem', fontWeight: 600, color: '#E8EDF5' }}>{pkg.name}</h3>
                    <span style={{ color: pkg.color, fontSize: '0.78rem' }}>⭐ {pkg.rating}</span>
                  </div>
                  <p style={{ color: '#8892A4', fontSize: '0.75rem', fontStyle: 'italic', marginBottom: '0.6rem' }}>{pkg.subtitle}</p>
                  <p style={{ color: '#8892A4', fontSize: '0.75rem', marginBottom: '1rem' }}>📍 {pkg.route}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1.2rem' }}>
                    {pkg.highlights.slice(0, 2).map((h, i) => (
                      <span key={i} style={{ background: `${pkg.color}10`, color: pkg.color, fontSize: '0.68rem', padding: '0.2rem 0.55rem', borderRadius: 2 }}>✓ {h}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.72rem', color: '#8892A4', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.2rem 0.6rem', borderRadius: 2 }}>🎯 {pkg.difficulty}</span>
                    <span style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.2rem 0.6rem', borderRadius: 2 }}>🗓 {pkg.season}</span>
                    <span style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.2rem 0.6rem', borderRadius: 2 }}>💬 {pkg.reviews} reviews</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                      <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.6rem', fontWeight: 700, color: pkg.color, lineHeight: 1 }}>₹{pkg.price.toLocaleString()}</div>
                      <div style={{ fontSize: '0.68rem', color: '#8892A4' }}>
                        <span style={{ textDecoration: 'line-through', marginRight: '0.3rem', opacity: 0.5 }}>₹{pkg.originalPrice.toLocaleString()}</span>per person
                      </div>
                    </div>
                    <button style={{ background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, color: '#000', border: 'none', padding: '0.6rem 1.2rem', borderRadius: 4, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Outfit,sans-serif' }}>
                      Details →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {list.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#8892A4' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔭</div>
            <p>No expeditions match your search.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
