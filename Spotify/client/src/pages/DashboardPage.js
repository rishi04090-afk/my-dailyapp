import React from 'react';
import Sidebar from '../components/Sidebar';
import TopArtists from '../components/TopArtists';
import TopTracks from '../components/TopTracks';
import ListeningSummary from '../components/ListeningSummary';
import GenrePieChart from '../components/GenrePieChart';
import ActivityLineChart from '../components/ActivityLineChart';
import RecentlyPlayed from '../components/RecentlyPlayed';
import '../styles/DarkTheme.css';

function DashboardPage() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard-main">
        <h2>Dashboard</h2>
        <ListeningSummary />
        <div className="dashboard-row">
          <TopArtists />
          <TopTracks />
        </div>
        <div className="dashboard-row">
          <GenrePieChart />
          <ActivityLineChart />
        </div>
        <RecentlyPlayed />
      </main>
    </div>
  );
}

export default DashboardPage;
