import React from 'react';
import '../styles/TopTracks.css';

function TopTracks() {
  // Placeholder: Replace with real data
  const tracks = [
    { name: 'Track 1', plays: 90 },
    { name: 'Track 2', plays: 85 },
    { name: 'Track 3', plays: 80 },
  ];

  return (
    <section className="top-tracks">
      <h3>Top Tracks</h3>
      <ol>
        {tracks.map((track, i) => (
          <li key={i}>{track.name} <span>{track.plays} plays</span></li>
        ))}
      </ol>
    </section>
  );
}

export default TopTracks;
