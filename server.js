require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./src/app');
const chatHandler = require('./src/socket/chatHandler');
const { startCleanupJobs } = require('./src/jobs/rideCleanup.job');
const dbLayer = require('./src/db');

const PORT = process.env.PORT || 5000;

// FIX (v2): Purana server mongoose.connect(MONGO_URI) par crash ho jata tha
// agar .env / MONGO_URI missing ho. v2 me Mongo optional hai -
// data/db.json file database default hai, isliye server hamesha chalega.

const server = http.createServer(app);

const allowedOrigins = [
  'http://localhost:5173', 'http://127.0.0.1:5173',
  'http://localhost:3000', 'http://localhost:5000', 'http://127.0.0.1:5000',
  'https://rideback.netlify.app', 'http://rideback.netlify.app',
  process.env.CLIENT_URL,
].filter(Boolean);

const io = new Server(server, {
  cors: {
    origin: (origin, cb) => (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV === 'development')
      ? cb(null, true) : cb(new Error('Socket CORS blocked')),
    methods: ['GET', 'POST'], credentials: true,
  },
});
chatHandler(io);

dbLayer.init().catch(e=>console.error('DB init fail:',e.message)).finally(()=>{
  server.listen(PORT, () => {
    console.log(`🚗  RideBack v11 running on http://localhost:${PORT}`);
    startCleanupJobs();
  });
});
process.on('unhandledRejection', (err) => console.error('Unhandled rejection:', err));
