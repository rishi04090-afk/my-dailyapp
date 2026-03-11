import React from 'react';
import '../styles/TopArtists.css';

function TopArtists() {
  // Placeholder: Replace with real data
  const artists = [
    { name: 'Artist 1', plays: 120 },
    { name: 'Artist 2', plays: 110 },
    { name: 'Artist 3', plays: 100 },
  ];

  return (
    <section className="top-artists">
      <h3>Top Artists</h3>
      <ol>
        {artists.map((artist, i) => (
          <li key={i}>{artist.name} <span>{artist.plays} plays</span></li>
        ))}
      </ol>
    </section>
  );
}

export default TopArtists;
