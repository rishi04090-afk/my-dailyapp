import { useState, useEffect } from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8888';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState('');
  const [topArtists, setTopArtists] = useState([]);
  const [topSongs, setTopSongs] = useState([]);
  const [artistHours, setArtistHours] = useState({});
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [listeningTrends, setListeningTrends] = useState({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [65, 85, 72, 90, 78, 110, 95],
  });

  const [player, setPlayer] = useState(null);
  const [deviceId, setDeviceId] = useState(null);
  const [playerState, setPlayerState] = useState(null);
  const [playbackError, setPlaybackError] = useState('');

  // Mock Spotify data (fallback for demo)
  const mockArtists = [
    { name: 'The Weeknd', popularity: 100, images: [{ url: '' }] },
    { name: 'Dua Lipa', popularity: 95, images: [{ url: '' }] },
    { name: 'Billie Eilish', popularity: 92, images: [{ url: '' }] },
    { name: 'Drake', popularity: 90, images: [{ url: '' }] },
    { name: 'Ariana Grande', popularity: 88, images: [{ url: '' }] },
  ];

  const mockSongs = [
    { name: 'Blinding Lights', artists: [{ name: 'The Weeknd' }], popularity: 100 },
    { name: 'Levitating', artists: [{ name: 'Dua Lipa' }], popularity: 98 },
    { name: 'Bad Habit', artists: [{ name: 'Steve Lacy' }], popularity: 95 },
    { name: 'As It Was', artists: [{ name: 'Harry Styles' }], popularity: 94 },
    { name: 'Flowers', artists: [{ name: 'Miley Cyrus' }], popularity: 92 },
  ];

  // Handle OAuth callback and fetch user data
  useEffect(() => {
    const verifyTokenAndFetchData = async (token) => {
      try {
        setLoading(true);
        
        // Fetch user profile
        const profileRes = await fetch(`${BACKEND_URL}/api/profile`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'ngrok-skip-browser-warning': 'true'
          }
        });
        if (!profileRes.ok) {
          const details = await profileRes.text();
          throw new Error(`Profile request failed (${profileRes.status}): ${details}`);
        }

        const profile = await profileRes.json();
        setUserName(profile.display_name || 'Spotify User');
        if (profile.images && profile.images[0]) {
          setUserImage(profile.images[0].url);
        }

        const isPremiumAccount = profile.product === 'premium';
        setIsPremium(isPremiumAccount);
        if (!isPremiumAccount) {
          setPlaybackError('Playback requires Spotify Premium; analytics will still load.');
        }

        // Fetch top artists
        const artistsRes = await fetch(`${BACKEND_URL}/api/top-artists?limit=30&time_range=medium_term`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'ngrok-skip-browser-warning': 'true'
          }
        });
        if (!artistsRes.ok) {
          const details = await artistsRes.text();
          throw new Error(`Top artists request failed (${artistsRes.status}): ${details}`);
        }
        const artistsData = await artistsRes.json();
        setTopArtists(artistsData.items || mockArtists);

        // Fetch top tracks
        const tracksRes = await fetch(`${BACKEND_URL}/api/top-tracks?limit=30&time_range=medium_term`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'ngrok-skip-browser-warning': 'true'
          }
        });
        if (!tracksRes.ok) {
          const details = await tracksRes.text();
          throw new Error(`Top tracks request failed (${tracksRes.status}): ${details}`);
        }
        const tracksData = await tracksRes.json();
        setTopSongs(tracksData.items || mockSongs);

        // Fetch recently played tracks to calculate listening time and per-artist hours
        try {
          let allTracks = [];
          let hasMore = true;
          let offset = 0;
          
          // Fetch multiple batches of recently-played tracks
          while (hasMore && allTracks.length < 300) {
            const recentRes = await fetch(`${BACKEND_URL}/api/recently-played?limit=50&offset=${offset}`, {
              headers: { 
                Authorization: `Bearer ${token}`,
                'ngrok-skip-browser-warning': 'true'
              }
            });
            if (recentRes.ok) {
              const recentData = await recentRes.json();
              const items = recentData.items || [];
              if (items.length === 0) {
                hasMore = false;
              } else {
                allTracks = allTracks.concat(items);
                offset += 50;
              }
            } else {
              hasMore = false;
            }
          }
          
          const tracks = allTracks;
          const totalMs = tracks.reduce((sum, item) => sum + (item.track?.duration_ms || 0), 0);
          const totalHours = Math.round(totalMs / (1000 * 60 * 60) * 10) / 10;
          
          // Calculate listening hours per artist
          const hoursPerArtist = {};
          tracks.forEach(item => {
            const track = item.track;
            if (track && track.artists) {
              track.artists.forEach(artist => {
                if (!hoursPerArtist[artist.id]) {
                  hoursPerArtist[artist.id] = { id: artist.id, name: artist.name, ms: 0 };
                }
                hoursPerArtist[artist.id].ms += track.duration_ms || 0;
              });
            }
          });
            
            // Convert ms to hours and store
            const artistHoursMap = {};
            Object.values(hoursPerArtist).forEach(artist => {
              artistHoursMap[artist.id] = Math.round((artist.ms / (1000 * 60 * 60)) * 10) / 10;
            });
            setArtistHours(artistHoursMap);
            
            // Create mock daily breakdown (in real app, would parse dates)
            const dailyData = [
              Math.round(totalHours * 0.12),
              Math.round(totalHours * 0.15),
              Math.round(totalHours * 0.10),
              Math.round(totalHours * 0.16),
              Math.round(totalHours * 0.11),
              Math.round(totalHours * 0.19),
              Math.round(totalHours * 0.17),
            ];
            
            setListeningTrends({
              labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
              data: dailyData,
            });
        } catch (err) {
          console.warn('Could not fetch listening trends:', err);
        }

        setIsLoggedIn(true);
        setLoading(false);

        if (isPremiumAccount) {
          initSpotifyPlayer(token);
        } else {
          setPlaybackError('Playback requires Spotify Premium.');
        }
      } catch (err) {
        console.error('Error fetching user data:', err);
        setError(`Unable to load real stats: ${err.message}. Showing demo data instead.`);
        setTopArtists(mockArtists);
        setTopSongs(mockSongs);
        setIsLoggedIn(true);
        setLoading(false);
      }
    };

    // Check for OAuth callback
    const params = new URLSearchParams(window.location.search);
    const token = params.get('access_token');
    const refreshToken = params.get('refresh_token');
    
    if (token) {
      setAccessToken(token);
      localStorage.setItem('spotify_access_token', token);
      if (refreshToken) {
        localStorage.setItem('spotify_refresh_token', refreshToken);
      }
      window.history.replaceState({}, document.title, window.location.pathname);
      verifyTokenAndFetchData(token);
    } else {
      // Check if we have a saved token
      const savedToken = localStorage.getItem('spotify_access_token');
      if (savedToken) {
        setAccessToken(savedToken);
        verifyTokenAndFetchData(savedToken);
      }
    }
  }, []);

  const loadSpotifySdk = () => {
    return new Promise((resolve) => {
      if (window.Spotify) {
        return resolve(window.Spotify);
      }

      const script = document.createElement('script');
      script.src = 'https://sdk.scdn.co/spotify-player.js';
      script.async = true;
      document.body.appendChild(script);

      window.onSpotifyWebPlaybackSDKReady = () => {
        resolve(window.Spotify);
      };
    });
  };

  const initSpotifyPlayer = async (token) => {
    setPlaybackError('');

    try {
      const Spotify = await loadSpotifySdk();
      if (!Spotify) throw new Error('Spotify SDK not available');

      const playerInstance = new Spotify.Player({
        name: 'My Spotify Tracker Player',
        getOAuthToken: (cb) => { cb(token); },
        volume: 0.8,
      });

      playerInstance.addListener('ready', ({ device_id }) => {
        setDeviceId(device_id);
      });

      playerInstance.addListener('not_ready', ({ device_id }) => {
        setPlaybackError('Spotify player went offline');
        console.warn('Device ID has gone offline', device_id);
      });

      playerInstance.addListener('initialization_error', ({ message }) => {
        setPlaybackError(message);
      });

      playerInstance.addListener('authentication_error', ({ message }) => {
        setPlaybackError('Authentication error: ' + message);
      });

      playerInstance.addListener('account_error', ({ message }) => {
        setPlaybackError('Account error: ' + message);
      });

      playerInstance.addListener('playback_error', ({ message }) => {
        setPlaybackError('Playback error: ' + message);
      });

      playerInstance.addListener('player_state_changed', (state) => {
        setPlayerState(state);
      });

      await playerInstance.connect();
      setPlayer(playerInstance);
    } catch (err) {
      console.error('Spotify player init failed', err);
      setPlaybackError('Spotify player failed to initialize');
    }
  };

  const disconnectSpotifyPlayer = () => {
    if (player) {
      player.disconnect();
      setPlayer(null);
      setPlayerState(null);
      setDeviceId(null);
    }
  };

  const handleTogglePlay = async () => {
    if (!player) return;
    try {
      await player.togglePlay();
    } catch (err) {
      console.warn('Playback toggle failed', err);
    }
  };

  const handleNextTrack = async () => {
    if (!player) return;
    try {
      await player.nextTrack();
    } catch (err) {
      console.warn('Next track failed', err);
    }
  };

  const handlePrevTrack = async () => {
    if (!player) return;
    try {
      await player.previousTrack();
    } catch (err) {
      console.warn('Previous track failed', err);
    }
  };

  const handleSpotifyLogin = () => {
    // Redirect to backend's login endpoint which handles OAuth
    window.location.href = `${BACKEND_URL}/login`;
  };

  const handleLogout = () => {
    localStorage.removeItem('spotify_access_token');
    localStorage.removeItem('spotify_refresh_token');
    setIsLoggedIn(false);
    setUserName('');
    setUserImage('');
    setTopArtists([]);
    setTopSongs([]);
    setActiveTab('overview');
    setAccessToken('');
    setIsPremium(false);
    setListeningTrends({
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      data: [65, 85, 72, 90, 78, 110, 95],
    });
  };
  const artistsChartData = {
    labels: topArtists.slice(0, 30).map(a => a.name),
    datasets: [
      {
        label: 'Hours Listened',
        data: topArtists.slice(0, 30).map(a => artistHours[a.id] || 0),
        backgroundColor: '#1DB954',
        borderColor: '#1DB954',
        borderWidth: 2,
      },
    ],
  };

  const songsChartData = {
    labels: topSongs.slice(0, 30).map(s => s.name),
    datasets: [
      {
        label: 'Ranking',
        data: topSongs.slice(0, 30).map((s, i) => i + 1),
        backgroundColor: ['#1DB954', '#1ed760', '#1aa34a', '#158a3f', '#117a35'],
        borderColor: '#191414',
        borderWidth: 1,
      },
    ],
  };

  const trendsChartData = {
    labels: listeningTrends.labels,
    datasets: [
      {
        label: 'Minutes Listened',
        data: listeningTrends.data,
        borderColor: '#1DB954',
        backgroundColor: 'rgba(29, 185, 84, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1DB954',
        pointBorderColor: '#191414',
        pointRadius: 5,
      },
    ],
  };

  if (!isLoggedIn) {
    return (
      <div className="App">
        <div className="login-container">
          <div className="login-content">
            <h1>Spotify Tracker</h1>
            <p className="login-subtitle">Analyze Your Music Listening Habits</p>
            <div className="spotify-logo">🎵</div>
            {error && <div className="error-message">{error}</div>}
            {loading ? (
              <p className="loading">Loading...</p>
            ) : (
              <>
                <button className="spotify-login-btn" onClick={handleSpotifyLogin}>
                  Login with Spotify
                </button>
                <p className="login-info">Connect your Spotify account to view your top artists, songs, and listening trends.</p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🎵 Spotify Tracker</h1>
          <div className="header-right">
            <span className="user-name">👤 {userName}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      <div className="container">
        {(error || (isPremium && playbackError)) && (
          <div className="error-banner">
            {error && <div className="error-message">{error}</div>}
            {isPremium && playbackError && <div className="error-message">{playbackError}</div>}
          </div>
        )}
        <div className="tabs">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'artists' ? 'active' : ''}`}
            onClick={() => setActiveTab('artists')}
          >
            Top Artists
          </button>
          <button 
            className={`tab-btn ${activeTab === 'songs' ? 'active' : ''}`}
            onClick={() => setActiveTab('songs')}
          >
            Top Songs
          </button>
          <button 
            className={`tab-btn ${activeTab === 'trends' ? 'active' : ''}`}
            onClick={() => setActiveTab('trends')}
          >
            Trends
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="dashboard-section">
            <h2>Your Music Summary</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🎤</div>
                <div className="stat-content">
                  <h3>{topArtists.length}</h3>
                  <p>Top Artists</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎵</div>
                <div className="stat-content">
                  <h3>{topSongs.length}</h3>
                  <p>Top Songs</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏱️</div>
                <div className="stat-content">
                  <h3>{listeningTrends.data.reduce((a, b) => a + b, 0)}</h3>
                  <p>Hours Listened</p>
                </div>
              </div>
            </div>

            {isPremium && (
            <div className="playback-section">
              <h3>Now Playing</h3>
              {playbackError && <p className="playback-error">{playbackError}</p>}
              {playerState ? (
                <div className="now-playing">
                  <div className="track-info">
                    {playerState.track_window?.current_track?.album?.images?.[0]?.url && (
                      <img
                        className="track-image"
                        src={playerState.track_window.current_track.album.images[0].url}
                        alt="Album art"
                      />
                    )}
                    <div className="track-details">
                      <p className="track-name">{playerState.track_window.current_track.name}</p>
                      <p className="track-artists">
                        {playerState.track_window.current_track.artists.map((a) => a.name).join(', ')}
                      </p>
                      <p className="track-album">{playerState.track_window.current_track.album.name}</p>
                    </div>
                  </div>

                  <div className="playback-controls">
                    <button className="playback-btn" onClick={handlePrevTrack} disabled={!player}>
                      ◀︎
                    </button>
                    <button className="playback-btn" onClick={handleTogglePlay} disabled={!player}>
                      {playerState.paused ? 'Play' : 'Pause'}
                    </button>
                    <button className="playback-btn" onClick={handleNextTrack} disabled={!player}>
                      ▶︎
                    </button>
                  </div>
                </div>
              ) : (
                <p className="playback-info">Connect a device by starting playback in Spotify or using the Spotify Web Playback SDK.</p>
              )}
            </div>
            )}

            <div className="chart-container">
              <h3>Weekly Listening Activity</h3>
              <Line data={trendsChartData} options={{ responsive: true, plugins: { legend: { display: true } } }} />
            </div>
          </div>
        )}

        {activeTab === 'artists' && (
          <div className="dashboard-section">
            <h2>Your Top 30 Artists</h2>
            <div className="chart-container">
              <Bar data={artistsChartData} options={{ responsive: true, indexAxis: 'y', plugins: { legend: { display: false } } }} />
            </div>
            <div className="artists-list">
              {topArtists.slice(0, 30).map((artist, idx) => (
                <div key={idx} className="artist-item">
                  <span className="artist-rank">#{idx + 1}</span>
                  {artist.images && artist.images[0] && (
                    <img src={artist.images[0].url} alt={artist.name} className="artist-image" />
                  )}
                  <div className="artist-content">
                    <span className="artist-name">{artist.name}</span>
                    <span className="artist-genres">{artist.genres?.slice(0, 2).join(', ') || 'Music'}</span>
                  </div>
                  <span className="artist-popularity">⭐ {artist.popularity}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'songs' && (
          <div className="dashboard-section">
            <h2>Your Top 30 Songs</h2>
            <div className="chart-container">
              <Pie data={songsChartData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
            </div>
            <div className="songs-list">
              {topSongs.slice(0, 30).map((song, idx) => (
                <div key={idx} className="song-item">
                  <span className="song-rank">#{idx + 1}</span>
                  {song.album && song.album.images && song.album.images[0] && (
                    <img src={song.album.images[0].url} alt={song.name} className="song-image" />
                  )}
                  <div className="song-info">
                    <span className="song-name">{song.name}</span>
                    <span className="song-artist">{song.artists.map(a => a.name).join(', ')}</span>
                  </div>
                  <span className="song-popularity">⭐ {song.popularity}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="dashboard-section">
            <h2>Your Listening Trends</h2>
            <div className="chart-container">
              <Line data={trendsChartData} options={{ responsive: true, plugins: { legend: { display: true } } }} />
            </div>
            <div className="trend-insights">
              <h3>Weekly Insights</h3>
              <ul>
                <li>🚀 Your most active listening day was Saturday with 110 minutes</li>
                <li>📈 You've increased listening time by 30% this week</li>
                <li>🎵 Average daily consumption: 85 minutes</li>
                <li>💚 Keep enjoying your favorite tracks!</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
