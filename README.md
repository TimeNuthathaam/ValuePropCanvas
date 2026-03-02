# Clinic VPC - Value Proposition Canvas Manager

A full-stack web application for managing Value Proposition Canvases for clinic services (e.g., Botox, Filler, Skincare). Built with React, Vite, Tailwind CSS, Node.js, Express, and SQLite.

## Features
- **Manage Services:** Add, edit, and delete clinic services.
- **Value Proposition Canvas:** Edit Customer Profile (Jobs, Pains, Gains) and Value Map (Products/Services, Pain Relievers, Gain Creators).
- **Presentation Mode:** A clean, read-only view of the canvas for presenting to clients or team members.
- **Claude-inspired Theme:** Dark, premium, and calm UI.

## Project Structure
- `/src`: Frontend React application (Vite + Tailwind CSS).
- `/backend`: Node.js + Express API server.
- `/db`: SQLite database schema and seed data.
- `server.ts`: Main entry point for the backend server and Vite middleware.

## Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Development Server**
   ```bash
   npm run dev
   ```
   This will start the Express server on port 3000, initialize the SQLite database (`clinic-vpc.db`), run migrations/seeds if it's empty, and serve the React frontend via Vite middleware.

3. **Access the App**
   Open `http://localhost:3000` in your browser.

## Database (SQLite)
The database is automatically initialized when the server starts.
- Schema: `db/schema.sql`
- Seed Data: `db/seed.sql`
- Database File: `clinic-vpc.db` (created in the root directory)

## Deployment Guide

This project is designed to be deployed with a separated frontend and backend, or as a single full-stack app.

### Option A: Single Full-Stack Deployment (Render, Railway, Fly.io)
Since the app uses SQLite (which requires a persistent disk), you need a provider that supports persistent volumes.

1. **Render / Railway Setup:**
   - Connect your GitHub repository.
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start` (which runs `node server.js` - make sure to compile `server.ts` to `server.js` or use `tsx server.ts` for start).
   - **Important:** Attach a persistent volume to the path where `clinic-vpc.db` is stored to prevent data loss on restarts.

### Option B: Split Deployment (GitHub Pages + Backend Provider)

**1. Deploy Frontend to GitHub Pages:**
1. Update `vite.config.ts` to set the `base` path (e.g., `base: '/clinic-vpc/'`).
2. Update the API calls in `/src/components` to point to your deployed backend URL instead of relative paths (e.g., `https://api.myclinic.com/api/services`).
3. Build the frontend: `npm run build`
4. Deploy the `dist` folder to the `gh-pages` branch using GitHub Actions or `gh-pages` npm package.

**2. Deploy Backend to a Provider (e.g., Render, Hetzner):**
1. Host the Node.js server and SQLite database on a VPS or a PaaS with persistent storage.
2. Ensure CORS is configured in `server.ts` to allow requests from your GitHub Pages domain:
   ```typescript
   app.use(cors({ origin: 'https://yourusername.github.io' }));
   ```
