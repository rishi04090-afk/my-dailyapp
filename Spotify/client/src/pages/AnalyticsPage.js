import React from 'react';
import Sidebar from '../components/Sidebar';
import GenrePieChart from '../components/GenrePieChart';
import ActivityLineChart from '../components/ActivityLineChart';
import '../styles/DarkTheme.css';

function AnalyticsPage() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard-main">
        <h2>Analytics</h2>
        <GenrePieChart />
        <ActivityLineChart />
      </main>
    </div>
  );
}

export default AnalyticsPage;
