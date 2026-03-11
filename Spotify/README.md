# Spotify Analytics App

A full-stack web application to analyze your Spotify listening habits.

## Features
- Spotify OAuth login
- Dashboard with analytics (top artists, tracks, genres, listening time, activity charts)
- Responsive dark UI
- Interactive charts (Chart.js)
- Modular code structure

## Tech Stack
- Frontend: React (HTML, CSS, JS)
- Backend: Node.js with Express
- Database: MongoDB
- Charts: Chart.js

## Project Structure
```
/client      # React frontend
/server      # Node.js backend
  /models
  /routes
  /controllers
```

## Getting Started

### Prerequisites
- Node.js & npm
- MongoDB

### Setup
1. Clone the repository or copy the project files.
2. Install dependencies for both client and server:
   ```
   cd client
   npm install
   cd ../server
   npm install
   ```
3. Set up environment variables (see `.env.example` in /server).
4. Start the development servers:
   - In /server: `npm run dev`
   - In /client: `npm start`

### Environment Variables
Create a `.env` file in the `/server` directory with:
```
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REDIRECT_URI=http://localhost:5000/api/auth/callback
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

## License
MIT
