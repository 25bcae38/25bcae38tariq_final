import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { initDb, saveContactMessage, getPortfolioStats } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  const allowedOrigins = new Set([
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ]);
  const origin = req.headers.origin;

  if (origin && (allowedOrigins.has(origin) || origin.endsWith('.onrender.com'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    message: 'Portfolio server is running.',
    deployment: 'Render-ready'
  });
});

app.get('/api/stats', async (_req, res) => {
  try {
    const stats = await getPortfolioStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Unable to load portfolio stats.' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const savedMessage = await saveContactMessage({ name, email, subject, message });
    res.status(201).json({
      success: true,
      message: 'Message saved successfully.',
      data: savedMessage
    });
  } catch (error) {
    const details = error.message?.includes('DATABASE_URL')
      ? 'Add your Neon connection string in the .env file.'
      : 'Please try again in a moment.';

    res.status(500).json({
      error: 'Unable to save your message right now.',
      details
    });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function startServer() {
  try {
    await initDb();
  } catch (error) {
    console.warn(`Database initialization skipped: ${error.message}`);
  }

  app.listen(PORT, () => {
    console.log(`Portfolio server is live on port ${PORT}`);
  });
}

startServer();