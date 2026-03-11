import React from 'react';
import '../styles/DarkTheme.css';

function LoginPage() {
  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Spotify Analytics</h1>
        <p>Analyze your music listening habits</p>
        <button className="spotify-btn" onClick={handleLogin}>
          Log in with Spotify
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
