const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();

// CORS configuration
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const allowedOrigins = [
  FRONTEND_URL,
  'http://localhost:3001',
  'http://127.0.0.1:3001',
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g., mobile apps, curl, Postman)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS policy does not allow access from origin ${origin}`));
    }
  },
  credentials: true,
}));

app.use(express.json());

const CLIENT_ID = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = process.env.REACT_APP_REDIRECT_URI || 'http://localhost:8888/callback';

// Spotify Authorization URL
const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API_URL = 'https://api.spotify.com/v1';

// Login endpoint - redirects to Spotify
app.get('/login', (req, res) => {
  const scope = [
    'user-read-private',
    'user-read-email',
    'user-top-read',
    'user-read-recently-played',
    'user-read-currently-playing',
    'user-read-playback-state',
    'user-modify-playback-state',
    'streaming',
  ].join(' ');

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: scope,
  });

  res.redirect(`${SPOTIFY_AUTH_URL}?${params}`);
});

// Callback endpoint
app.get('/callback', async (req, res) => {
  const code = req.query.code;
  const error = req.query.error;

  if (error) {
    return res.redirect(`${FRONTEND_URL}?error=${error}`);
  }

  try {
    // Exchange code for access token
    const response = await axios.post(SPOTIFY_TOKEN_URL, null, {
      params: {
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code: code,
        redirect_uri: REDIRECT_URI,
        grant_type: 'authorization_code',
      },
    });

    const { access_token, refresh_token, expires_in } = response.data;

    // Redirect to frontend with token
    res.redirect(
      `${FRONTEND_URL}?access_token=${access_token}&refresh_token=${refresh_token}&expires_in=${expires_in}`
    );
  } catch (error) {
    console.error('Error exchanging code for token:', error.response?.data || error.message);
    res.redirect(`${FRONTEND_URL}?error=authentication_failed`);
  }
});

// Get user profile
app.get('/api/profile', async (req, res) => {
  const accessToken = req.headers.authorization?.split(' ')[1];

  if (!accessToken) {
    return res.status(401).json({ error: 'No access token provided' });
  }

  try {
    const response = await axios.get(`${SPOTIFY_API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching profile:', error.response?.data || error.message);
    res.status(401).json({ error: 'Failed to fetch profile' });
  }
});

// Get top artists
app.get('/api/top-artists', async (req, res) => {
  const accessToken = req.headers.authorization?.split(' ')[1];
  const timeRange = req.query.time_range || 'medium_term'; // short_term, medium_term, long_term
  const limit = req.query.limit || 50;

  if (!accessToken) {
    return res.status(401).json({ error: 'No access token provided' });
  }

  try {
    const response = await axios.get(`${SPOTIFY_API_URL}/me/top/artists`, {
      params: {
        time_range: timeRange,
        limit: limit,
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching top artists:', error.response?.data || error.message);
    res.status(401).json({ error: 'Failed to fetch top artists' });
  }
});

// Get top tracks
app.get('/api/top-tracks', async (req, res) => {
  const accessToken = req.headers.authorization?.split(' ')[1];
  const timeRange = req.query.time_range || 'medium_term';
  const limit = req.query.limit || 50;

  if (!accessToken) {
    return res.status(401).json({ error: 'No access token provided' });
  }

  try {
    const response = await axios.get(`${SPOTIFY_API_URL}/me/top/tracks`, {
      params: {
        time_range: timeRange,
        limit: limit,
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching top tracks:', error.response?.data || error.message);
    res.status(401).json({ error: 'Failed to fetch top tracks' });
  }
});

// Get recently played tracks
app.get('/api/recently-played', async (req, res) => {
  const accessToken = req.headers.authorization?.split(' ')[1];
  const limit = req.query.limit || 50;
  const offset = req.query.offset || 0;

  if (!accessToken) {
    return res.status(401).json({ error: 'No access token provided' });
  }

  try {
    const response = await axios.get(`${SPOTIFY_API_URL}/me/player/recently_played`, {
      params: {
        limit: limit,
        offset: offset,
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching recently played:', error.response?.data || error.message);
    res.status(401).json({ error: 'Failed to fetch recently played tracks' });
  }
});

// Refresh token endpoint
app.post('/api/refresh-token', async (req, res) => {
  const { refresh_token } = req.body;

  if (!refresh_token) {
    return res.status(400).json({ error: 'No refresh token provided' });
  }

  try {
    const response = await axios.post(SPOTIFY_TOKEN_URL, null, {
      params: {
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        refresh_token: refresh_token,
        grant_type: 'refresh_token',
      },
    });

    const { access_token, expires_in } = response.data;

    res.json({
      access_token,
      expires_in,
    });
  } catch (error) {
    console.error('Error refreshing token:', error.response?.data || error.message);
    res.status(401).json({ error: 'Failed to refresh token' });
  }
});

const PORT = process.env.PORT || 8888;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Frontend URL (from env): ${FRONTEND_URL}`);
  console.log(`Spotify redirect URI (from env): ${REDIRECT_URI}`);
});
