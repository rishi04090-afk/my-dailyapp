import React from 'react';
import { Pie } from 'react-chartjs-2';
import '../styles/GenrePieChart.css';

function GenrePieChart() {
  // Placeholder: Replace with real data
  const data = {
    labels: ['Pop', 'Rock', 'Hip-Hop'],
    datasets: [
      {
        data: [40, 30, 30],
        backgroundColor: ['#1db954', '#191414', '#535353'],
      },
    ],
  };

  return (
    <section className="genre-pie-chart">
      <h3>Top Genres</h3>
      <Pie data={data} />
    </section>
  );
}

export default GenrePieChart;
