import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initDatabase, getDbEngine } from './db/index.js';
import apiRouter from './routes/api.js';

const PORT = Number(process.env.PORT) || 5001;
const app = express();

app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.get('/', (req, res) => {
  res.json({
    service: 'AgriVision AI Backend & DBMS',
    dbEngine: getDbEngine(),
    endpoints: '/api/health, /api/crops, /api/diagnose, /api/chat, /api/history, /api/agencies, /api/prescriptions'
  });
});

app.use('/api', apiRouter);

app.use((err, req, res, _next) => {
  console.error('Backend error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

async function startServer() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`AgriVision Backend running on http://localhost:${PORT} (DBMS: ${getDbEngine()})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start backend server:', err);
  process.exit(1);
});
