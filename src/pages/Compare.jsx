
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { packages } from '../data/data';
import Footer from '../components/Footer';

const ROWS = [
  { key: 'duration', label: 'Duration' },
  { key: 'category', label: 'Category' },
  { key: 'maxGroup', label: 'Max Group Size', fmt: v => v + ' guests' },
  { key: 'difficulty', label: 'Difficulty Level' },
  { key: 'season', label: 'Best Season' },
  { key: 'rating', label: 'Rating' },
  { key: 'reviews', label: 'Reviews', fmt: v => v.toLocaleString() + ' verified' },
  { key: 'price', label: 'Price Per Person', fmt: v => '₹' + v.toLocaleString() },
  { key: 'originalPrice', label: 'Original Price', fmt: v => '₹' + v.toLocaleString() },
];

export default function Compare() {
  const [selected, setSelected] = useState([1, 2, 3]);
  const nav = useNavigate();

  const toggle = id => {
    if (selected.includes(id)) { setSelected(s => s.filter(x => x !== id)); }
    else if (selected.length < 3) { setSelected(s => [...s, id]); }
  };

  const compared = packages.filter(p => selected.includes(p.id));

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', fontFamily: 'Outfit, sans-serif', color: '#E8EDF5' }}>
      {/* Header */}
      <div style={{ paddingTop: '7rem', paddingBottom: '3rem', textAlign: 'center', borderBottom: '1px solid rgba(79,195,247,0.08)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(79,195,247,0.07) 0%,transparent 60%)' }} />
        <div style={{ position: 'relative' }}>
          <p style={{ color: '#4FC3F7', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '1rem' }}>◈ SIDE BY SIDE</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 300, marginBottom: '0.8rem', lineHeight: 1.05 }}>
            Compare <em style={{ color: '#4FC3F7', fontStyle: 'italic' }}>Expeditions</em>
          </h1>
          <p style={{ color: '#8892A4' }}>Select up to 3 expeditions to compare side by side</p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 3rem 6rem' }}>
        {/* Package picker */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '3rem', justifyContent: 'center' }}>
          {packages.map(p => (
            <button key={p.id} onClick={() => toggle(p.id)} style={{
              padding: '0.55rem 1.1rem', borderRadius: 4,
              background: selected.includes(p.id) ? `${p.color}18` : 'transparent',
              border: `1px solid ${selected.includes(p.id) ? p.color + '60' : 'rgba(255,255,255,0.1)'}`,
              color: selected.includes(p.id) ? p.color : '#8892A4',
              fontFamily: 'Outfit,sans-serif', fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s',
            }}>
              {selected.includes(p.id) ? '◈' : '○'} {p.name}
            </button>
          ))}
        </div>

        {compared.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#8892A4' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌍</div>
            <p>Select expeditions above to compare them</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0', minWidth: 700 }}>
              <thead>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', color: '#8892A4', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', width: 160, fontWeight: 400 }}>Feature</th>
                  {compared.map(pkg => (
                    <th key={pkg.id} style={{ padding: '1.5rem 1.2rem', textAlign: 'center', background: `${pkg.color}08`, border: `1px solid ${pkg.color}20`, borderBottom: `2px solid ${pkg.color}`, position: 'relative' }}>
                      <div style={{ fontSize: '0.62rem', color: pkg.badgeColor, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{pkg.badge}</div>
                      <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.2rem', fontWeight: 600, color: '#E8EDF5', marginBottom: '0.3rem' }}>{pkg.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#8892A4', fontStyle: 'italic' }}>{pkg.subtitle}</div>
                      <button onClick={() => nav('/expeditions/' + pkg.id)} style={{ marginTop: '0.8rem', background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, border: 'none', color: '#000', padding: '0.4rem 1rem', borderRadius: 4, fontSize: '0.72rem', cursor: 'pointer', fontFamily: 'Outfit,sans-serif', fontWeight: 600 }}>
                        View Details
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, ri) => (
                  <tr key={row.key} style={{ background: ri % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
                    <td style={{ padding: '0.9rem 1rem', color: '#8892A4', fontSize: '0.82rem', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      {row.label}
                    </td>
                    {compared.map(pkg => (
                      <td key={pkg.id} style={{ padding: '0.9rem 1.2rem', textAlign: 'center', fontSize: '0.85rem', color: '#E8EDF5', borderBottom: '1px solid rgba(255,255,255,0.04)', border: `0 solid ${pkg.color}20`, borderLeft: `1px solid ${pkg.color}15`, borderRight: `1px solid ${pkg.color}15` }}>
                        {row.fmt ? row.fmt(pkg[row.key]) : pkg[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                {/* Highlights row */}
                <tr>
                  <td style={{ padding: '1.2rem 1rem', color: '#8892A4', fontSize: '0.82rem', fontWeight: 500, verticalAlign: 'top' }}>Key Highlights</td>
                  {compared.map(pkg => (
                    <td key={pkg.id} style={{ padding: '1.2rem', border: `1px solid ${pkg.color}15`, verticalAlign: 'top' }}>
                      {pkg.highlights.slice(0, 4).map((h, i) => (
                        <div key={i} style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem', fontSize: '0.75rem', color: '#E8EDF5' }}>
                          <span style={{ color: pkg.color, flexShrink: 0 }}>◈</span> {h}
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>
                {/* Price CTA row */}
                <tr style={{ background: 'rgba(79,195,247,0.03)' }}>
                  <td style={{ padding: '1.5rem 1rem', fontFamily: 'Cormorant Garamond,serif', fontSize: '1rem', color: '#E8EDF5', fontWeight: 600 }}>Book Now</td>
                  {compared.map(pkg => (
                    <td key={pkg.id} style={{ padding: '1.5rem 1.2rem', textAlign: 'center', border: `1px solid ${pkg.color}20` }}>
                      <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.8rem', fontWeight: 700, color: pkg.color, marginBottom: '0.2rem' }}>₹{pkg.price.toLocaleString()}</div>
                      <div style={{ fontSize: '0.68rem', color: '#8892A4', marginBottom: '0.9rem' }}>
                        <span style={{ textDecoration: 'line-through', marginRight: '0.3rem', opacity: 0.5 }}>₹{pkg.originalPrice.toLocaleString()}</span>/ person
                      </div>
                      <button onClick={() => nav('/expeditions/' + pkg.id)} style={{ background: `linear-gradient(135deg,${pkg.color},${pkg.color}80)`, border: 'none', color: '#000', padding: '0.65rem 1.5rem', borderRadius: 4, fontSize: '0.82rem', cursor: 'pointer', fontFamily: 'Outfit,sans-serif', fontWeight: 700 }}>
                        Apply →
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
