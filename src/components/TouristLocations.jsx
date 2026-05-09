import { useEffect, useState } from 'react';
import { fetchTouristPlaces } from '../services/touristApi';

export default function TouristLocations() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    fetchTouristPlaces().then(setPlaces);
  }, []);

  return (
    <section style={{ padding: '5rem 3rem', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <p style={{ color: '#4FC3F7', letterSpacing: '3px', fontSize: '0.75rem' }}>LIVE TOURIST API</p>
        <h2 style={{ fontSize: '2.5rem', color: 'white' }}>Trending Tourist Locations</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
        {places.map((place, index) => (
          <div key={index} style={{ background: '#111827', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
            <img src={place.image} alt={place.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <h3 style={{ color: 'white', marginBottom: '0.6rem' }}>{place.title}</h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.5' }}>
                {place.description.slice(0, 120)}...
              </p>
              <a href={place.url} target="_blank" rel="noreferrer" style={{ color: '#4FC3F7', textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}>
                Explore More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
