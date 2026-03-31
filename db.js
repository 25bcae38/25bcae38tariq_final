import { neon, neonConfig } from '@neondatabase/serverless';
import ws from 'ws';
import dotenv from 'dotenv';

dotenv.config();
neonConfig.webSocketConstructor = ws;

function getSql() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    return null;
  }

  return neon(connectionString);
}

export async function initDb() {
  const sql = getSql();

  if (!sql) {
    console.warn('DATABASE_URL is not configured yet. Contact form saving will stay disabled until you add it.');
    return;
  }

  await sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(180) NOT NULL,
      subject VARCHAR(180) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}

export async function saveContactMessage({ name, email, subject, message }) {
  const sql = getSql();

  if (!sql) {
    throw new Error('DATABASE_URL is not configured.');
  }

  const rows = await sql`
    INSERT INTO contact_messages (name, email, subject, message)
    VALUES (${name}, ${email}, ${subject}, ${message})
    RETURNING id, created_at
  `;

  return rows[0];
}

export async function getPortfolioStats() {
  const sql = getSql();

  if (!sql) {
    return {
      messages: 0,
      dbStatus: 'Awaiting Neon setup'
    };
  }

  const result = await sql`SELECT COUNT(*)::int AS count FROM contact_messages`;

  return {
    messages: result[0]?.count ?? 0,
    dbStatus: 'Connected to Neon'
  };
}