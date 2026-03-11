import React from 'react';
import '../styles/RecentlyPlayed.css';

function RecentlyPlayed() {
  // Placeholder: Replace with real data
  const recent = [
    { track: 'Track A', artist: 'Artist X', playedAt: '2026-03-10' },
    { track: 'Track B', artist: 'Artist Y', playedAt: '2026-03-09' },
  ];

  return (
    <section className="recently-played">
      <h3>Recently Played</h3>
      <ul>
        {recent.map((item, i) => (
          <li key={i}>{item.track} by {item.artist} <span>{item.playedAt}</span></li>
        ))}
      </ul>
    </section>
  );
}

export default RecentlyPlayed;
