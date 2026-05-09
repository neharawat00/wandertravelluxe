
import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background: '#0D0D0D', borderTop: '1px solid rgba(79,195,247,0.08)', padding: '4rem 3rem 2rem', fontFamily: 'Outfit, sans-serif' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
              ✦ Wander<span style={{ color: '#4FC3F7' }}>Luxe</span>
            </div>
            <p style={{ color: '#8892A4', fontSize: '0.87rem', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: 280 }}>
              Ultra-premium expedition travel for those who refuse ordinary. Small groups. Extraordinary places. Guides who wrote the book on them.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {['IG', 'YT', 'LI', 'X'].map(s => (
                <div key={s} style={{
                  width: 34, height: 34, borderRadius: '50%',
                  border: '1px solid rgba(79,195,247,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', cursor: 'pointer', color: '#8892A4', fontWeight: 600,
                }}>{s}</div>
              ))}
            </div>
          </div>
          {[
            { title: 'Expeditions', links: ['Arctic Svalbard', 'Patagonia', 'Iceland', 'Galápagos', 'Sahara', 'Papua New Guinea'] },
            { title: 'Company', links: ['About Us', 'Our Guides', 'Sustainability', 'Press', 'Careers', 'Contact'] },
            { title: 'Policies', links: ['Terms & Conditions', 'Privacy Policy', 'Cancellation Policy', 'Travel Insurance', 'Safety Standards', 'Responsible Travel'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#E8EDF5', fontWeight: 600, marginBottom: '1rem', fontSize: '0.875rem', letterSpacing: '0.5px' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {col.links.map(l => (
                  <li key={l}><Link to="/" style={{ color: '#8892A4', textDecoration: 'none', fontSize: '0.84rem' }}>{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{ color: '#8892A4', fontSize: '0.8rem' }}>© 2026 WanderLuxe Expeditions. All rights reserved.</span>
          <span style={{ color: '#4FC3F7', fontSize: '0.8rem' }}>Designed for those who seek the extraordinary</span>
        </div>
      </div>
    </footer>
  );
}
