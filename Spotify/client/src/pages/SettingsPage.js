import React from 'react';
import Sidebar from '../components/Sidebar';
import '../styles/DarkTheme.css';

function SettingsPage() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="dashboard-main">
        <h2>Settings</h2>
        <p>Settings and account management coming soon.</p>
      </main>
    </div>
  );
}

export default SettingsPage;
