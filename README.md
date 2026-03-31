# Futuristic Portfolio

A modern portfolio site built with the exact stack you requested:

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js + Express
- **Database:** Neon PostgreSQL
- **Deployment:** Render

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create an environment file:
   ```bash
   copy .env.example .env
   ```
3. Add your Neon connection string in `DATABASE_URL`.
4. Start the server:
   ```bash
   npm start
   ```
5. Open:
   ```text
   http://localhost:3000
   ```

## Neon database

This project automatically creates a `contact_messages` table on startup and stores contact form submissions there.

Example `.env`:

```env
PORT=3000
DATABASE_URL=postgresql://username:password@your-neon-host/dbname?sslmode=require
```

## Deploy on Render

1. Push the project to GitHub.
2. In Render, create a new **Web Service**.
3. Connect your repository.
4. Use these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add the environment variable:
   - `DATABASE_URL` = your Neon connection string
6. Deploy.

You can also use the included `render.yaml` for quick setup.

## Features

- Futuristic glassmorphism UI
- Responsive HTML/CSS layout
- Vanilla JS interactions and API calls
- Express backend with REST endpoints
- Neon DB contact form storage
- Render-ready deployment config
