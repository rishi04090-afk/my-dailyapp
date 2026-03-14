# 🎵 Spotify Tracker

A full-stack web application that allows you to authenticate with your Spotify account and visualize your music listening habits with interactive charts and analytics.

## ✨ Features

- **Real Spotify Authentication** - Login with your Spotify account via OAuth 2.0
- **Top Artists** - View your most-listened artists with genre information
- **Top Tracks** - See your favorite songs with album artwork
- **Music Analytics** - Interactive charts showing your music preferences
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Dark Theme** - Spotify-inspired dark UI with green accents

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Spotify account
- A Spotify Developer Application

### Setup Instructions

**Follow the detailed setup guide in [SETUP.md](./SETUP.md)**

### Basic Steps

1. **Create Spotify App**
   - Go to https://developer.spotify.com/dashboard
   - Create a new app and get your Client ID and Secret

2. **Configure Environment Variables**
   - Copy environment templates and fill in your credentials
   - `.env.local` for frontend
   - `server/.env` for backend

3. **Install Dependencies**
   ```bash
   npm install
   cd server && npm install && cd ..
   ```

4. **Start Backend Server** (Terminal 1)
   ```bash
   cd server
   npm run dev
   ```

5. **Start Frontend** (Terminal 2)
   ```bash
   npm start
   ```

6. **Visit the App**
   - Open http://localhost:3000
   - Click "Login with Spotify"
   - Authorize and explore your stats!

## 📱 Screens

- **Login**: Spotify OAuth authentication
- **Overview**: Quick stats and weekly listening trends
- **Top Artists**: Bar chart of your favorite artists
- **Top Tracks**: Pie chart and detailed list of top songs
- **Trends**: Line chart showing listening patterns

## 🛠️ Tech Stack

### Frontend
- React 19
- Chart.js with react-chartjs-2
- CSS3 with responsive design

### Backend
- Node.js with Express
- Spotify Web API
- OAuth 2.0 authentication

### Database
- Currently using localStorage (can be extended to MongoDB)

## 📚 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/login` | GET | Redirects to Spotify OAuth |
| `/callback` | GET | OAuth callback handler |
| `/api/profile` | GET | Get user profile |
| `/api/top-artists` | GET | Get user's top artists |
| `/api/top-tracks` | GET | Get user's top tracks |
| `/api/recently-played` | GET | Get recently played tracks |
| `/api/refresh-token` | POST | Refresh access token |

## 🔒 Security

- Never commit `.env` files with real credentials
- Client secrets are kept only on the backend
- Access tokens are validated before each API request
- Tokens stored securely in browser localStorage

## 📖 API Documentation

For full Spotify API documentation, visit: https://developer.spotify.com/documentation/web-api

## 🤝 Contributing

Feel free to fork and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Future Enhancements

- [ ] MongoDB integration for user data persistence
- [ ] Playlist generation based on listening habits
- [ ] Share stats on social media
- [ ] Time-range selection UI (short/medium/long term)
- [ ] Listening history timeline
- [ ] Genre breakdown charts
- [ ] Audio features analysis


### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
