# Lab 4: Secure Connect and Communication Platform

A Node.js + Express backend featuring JWT authentication, `bcrypt` password hashing, Role-Based Access Control (RBAC), a protected Notes CRUD API with MongoDB, real-time room chat via Socket.IO, and event-driven logging via Node.js `EventEmitter`.

## Tech Stack
- **Node.js** & **Express.js**
- **MongoDB** (`mongoose`)
- **JWT** (`jsonwebtoken`)
- **bcrypt**
- **dotenv**
- **Socket.IO** (`socket.io`)
- **EventEmitter** (built-in `events` module)

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` and `JWT_SECRET` in `.env` as needed.

3. Start the server:
   ```bash
   npm start
   ```
   You should see:
   ```
   [db] MongoDB connected: ...
   [server] listening on http://localhost:5000
   ```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/signup` — Register a new user (`{ username, email, password, role? }`)
- `POST /api/auth/login` — Log in and receive a JWT (both in JSON and as an `HttpOnly` `token` cookie)
- `POST /api/auth/logout` — Clear the `token` cookie
- `GET /api/auth/profile` — Get logged-in user's profile *(Protected)*
- `GET /api/auth/users` — List all users *(Protected, Admin role only — RBAC)*

### Notes (`/api/notes`) — *All routes require a valid JWT via `Cookie: token=<jwt>` or `Authorization: Bearer <jwt>`*
- `GET /api/notes` — Get all notes belonging to the authenticated user
- `POST /api/notes` — Create a new note (`{ title, content }`)
- `GET /api/notes/:id` — Get a single note by ID (owner or admin)
- `PUT /api/notes/:id` — Update a note by ID (owner or admin)
- `DELETE /api/notes/:id` — Delete a note by ID (owner or admin)
- `GET /api/notes/admin/all` — View all users' notes *(Admin role only — RBAC)*

## Real-Time Chat (Socket.IO)
Open `http://localhost:5000/chat.html` in two browser tabs, join room `general`, and send messages to see real-time delivery and server console logs:
```
User connected: <socketId>
<socketId> joined room general
[general] Aditi: Hey team, backend is ready
```

## Upload to GitHub

```bash
git init
git add .
git commit -m "Lab 4: Secure Connect and Communication Platform"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```
