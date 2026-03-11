import React from 'react';
import { Line } from 'react-chartjs-2';
import '../styles/ActivityLineChart.css';

function ActivityLineChart() {
  // Placeholder: Replace with real data
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Minutes Listened',
        data: [120, 150, 90, 200, 180, 75, 100],
        fill: false,
        borderColor: '#1db954',
        tension: 0.1,
      },
    ],
  };

  return (
    <section className="activity-line-chart">
      <h3>Listening Activity</h3>
      <Line data={data} />
    </section>
  );
}

export default ActivityLineChart;
