# GoFood Deployment Guide

This project has:

- `frontend`: Vite + React app
- `backend`: Express + MongoDB API

## Recommended setup

- Deploy `backend` on Render
- Deploy `frontend` on Vercel
- Use MongoDB Atlas for the database

## 1. Deploy the backend

Create a new Web Service on Render from this GitHub repo.

Use these settings:

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

Set these environment variables:

- `PORT=5000`
- `MONGO_URI=your_mongodb_atlas_connection_string`

After deploy, your API URL will look like:

- `https://your-backend-name.onrender.com`

## 2. Deploy the frontend on Vercel

Create a new project on Vercel from the same GitHub repo.

Use these settings:

- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`

Set this environment variable:

- `VITE_API_BASE_URL=https://your-backend-name.onrender.com`

`frontend/vercel.json` is included so React Router routes work after deployment.

## 3. Important note

The frontend now reads the API base URL from `VITE_API_BASE_URL`.

- Local development: set it to `http://localhost:5000`
- Production: set it to your deployed backend URL

## 4. MongoDB

If you do not already have a cloud database:

- Create a MongoDB Atlas cluster
- Add your database user
- Allow network access
- Copy the connection string into Render as `MONGO_URI`

## 5. Optional

If your backend sleeps on free hosting, the first request may take a little longer.
