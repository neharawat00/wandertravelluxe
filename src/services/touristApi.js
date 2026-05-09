export async function fetchTouristPlaces() {
  const places = [
    'Svalbard','Patagonia','Iceland','Galapagos Islands','Kyoto'
  ];

  const results = await Promise.all(
    places.map(async (place) => {
      try {
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(place)}`);
        const data = await res.json();
        return {
          title: data.title || place,
          description: data.extract || 'Luxury travel destination',
          image: data.thumbnail?.source || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
          url: data.content_urls?.desktop?.page || '#'
        };
      } catch (e) {
        return null;
      }
    })
  );

  return results.filter(Boolean);
}
