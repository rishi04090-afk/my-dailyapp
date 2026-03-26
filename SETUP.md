# Spotify Tracker - Setup Instructions

This Spotify Tracker allows you to authenticate with your real Spotify account and view your personalized music statistics.

## ⚙️ Setup Steps

### 1. Create a Spotify Developer Application

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account (create one if needed)
3. Click "Create an App"
4. Accept the terms and create the app
5. You'll get your **Client ID** and **Client Secret**

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```
REACT_APP_SPOTIFY_CLIENT_ID=your_client_id_here
REACT_APP_REDIRECT_URI=http://localhost:8888/callback
REACT_APP_BACKEND_URL=http://localhost:8888
```

Create a `.env` file in the `server/` directory:

```
REACT_APP_SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
REACT_APP_REDIRECT_URI=http://localhost:8888/callback
PORT=8888
```

### 3. Spotify App Redirect URI Configuration

1. In your Spotify Developer Dashboard app settings
2. Add `http://localhost:8888/callback` to the Redirect URIs
3. Save

### 4. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 5. Start Both Servers

**Terminal 1 - Backend Server (port 8888):**
```bash
cd server
npm run dev
# or npm start
```

**Terminal 2 - Frontend (port 3000):**
```bash
npm start
```

### 6. Use the App

1. Open http://localhost:3000
2. Click "Login with Spotify"
3. Authorize the app with your Spotify account
4. View your real Spotify stats!

## 📊 Features

- **Real Spotify Authentication** - Login with your actual Spotify account
- **Top Artists** - See your most-listened artists
- **Top Tracks** - View your favorite tracks with album artwork
- **Music Analytics** - Visualize your listening habits with charts
- **Time Range** - Easy to switch between short-term, medium-term, and all-time stats

## 🔒 Security Notes

- Never commit `.env` or `.env.local` files with real credentials
- The client secret is kept on the backend server only
- Access tokens are validated before API calls
- Tokens are stored securely in localStorage

## 🐛 Troubleshooting

**"Cannot login" error:**
- Check that both servers are running
- Verify your Client ID and Secret in .env files
- Ensure redirect URI matches exactly in Spotify Dashboard

**"Failed to fetch data" error:**
- Make sure the backend server is running on port 8888
- Check browser console for specific error messages
- Verify your Spotify account has listening history

**CORS errors:**
- This is normal during development
- The backend has CORS configured for localhost:3000
