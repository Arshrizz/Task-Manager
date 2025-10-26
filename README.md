
Task Manager - MERN (Perfect UI)
================================

What you get:
- client/ : React + Vite + Tailwind frontend with anime.js background, Login/Register, Dashboard (Tasks & Quick Notes), New Task modal.
- server/ : Express + Mongoose backend with JWT auth, tasks & notes endpoints.

Quick start (local MongoDB required):
1. Start MongoDB (e.g., `mongod` or Docker)
2. Server:
   cd server
   cp .env.example .env
   npm install
   npm run dev
3. Client:
   cd client
   npm install
   npm run dev
4. Open http://localhost:5173

Notes:
- JWT tokens are returned on login/register and stored in localStorage by the client.
- Email verification removed as requested.
