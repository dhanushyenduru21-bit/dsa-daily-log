# DSA Daily Log

A full-stack MERN app to track daily DSA (Data Structures & Algorithms) practice. Log every problem you solve, see your streak, and spot which topics need more work.

**Why I built it:** I kept starting DSA courses and restarting from zero. I needed a simple way to build a habit of one problem a day and actually see my progress.

## Features
- Sign up and log in (passwords hashed with bcrypt, JWT authentication)
- Protected pages: only logged-in users can reach the dashboard
- Add, edit and delete problems: title, link, topic, difficulty, status, time spent, notes, date
- Each user only sees their own problems (enforced on the server)
- Search by title, filter by topic, and sort (newest, oldest, difficulty, time spent)
- Stats: total solved, current streak, longest streak, solved this week, problems to revisit
- Light and dark mode (remembers your choice)
- Validation and clear error messages on both client and server
- Toast notifications for add, edit and delete

## Tech stack
- **Frontend:** React (Vite), React Router, Axios, plain CSS with CSS variables
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JSON Web Tokens (jsonwebtoken), bcryptjs
- **Tools:** Code0 VS Code extension, Git/GitHub, nodemon, curl

## Application architecture
```
React app (client, port 5173)  ──axios + JWT──►  Express API (server, port 5001)  ──Mongoose──►  MongoDB Atlas
```

```
server/
  config/db.js              MongoDB connection
  models/User.js            user schema + password hashing
  models/Problem.js         problem schema (linked to a user)
  middleware/auth.js        verifies the JWT and sets req.userId
  controllers/              auth and problem logic
  routes/                   /api/auth and /api/problems
  server.js                 app entry: CORS, JSON, routes, /api/health

client/src/
  api.js                    axios instance that attaches the token
  pages/                    Login, Register, Dashboard
  components/               ProtectedRoute, Navbar, StatsCards, ProblemModal, ProblemList, Toast
  hooks/useTheme.js         light/dark theme saved in localStorage
  utils/stats.js            streak and stats calculations
```

### API endpoints
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | /api/health | No | Health check |
| POST | /api/auth/register | No | Create account, returns token |
| POST | /api/auth/login | No | Log in, returns token |
| GET | /api/problems | Yes | List my problems |
| GET | /api/problems/:id | Yes | Get one problem |
| POST | /api/problems | Yes | Add a problem |
| PUT | /api/problems/:id | Yes | Update a problem |
| DELETE | /api/problems/:id | Yes | Delete a problem |

## Setup and installation
**Prerequisites:** Node.js 18+ and a free MongoDB Atlas cluster.

```bash
git clone https://github.com/dhanushyenduru21-bit/job-tracker.git
cd job-tracker

# Backend
cd server
npm install
cp .env.example .env      # then fill in your own values

# Frontend
cd ../client
npm install
```

`server/.env`:
```
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/jobtracker
JWT_SECRET=any_long_random_string
PORT=5001
```
In MongoDB Atlas, add your IP address under **Network Access**.

## Running the application
Open two terminals:
```bash
# Terminal 1 – backend
cd server
npm run dev        # API on http://localhost:5001

# Terminal 2 – frontend
cd client
npm run dev        # app on http://localhost:5173
```
Open http://localhost:5173, register an account, and start logging problems.

## Testing
I tested every workflow manually in the browser and with curl.

| Test | Expected | Result |
|---|---|---|
| GET /api/health | `{"status":"ok"}` | ✅ |
| Register with valid data | 201 + token | ✅ |
| Register with an existing email | 409 "Email is already registered" | ✅ |
| Login with wrong password | 401 "Invalid email or password" | ✅ |
| GET /api/problems with no token | 401 "No token provided" | ✅ |
| GET /api/problems with a broken token | 401 "Invalid token" | ✅ |
| Create, list, edit and delete a problem | Works; only my own problems shown | ✅ |
| Form validation (required fields, bad email, short password) | Errors shown | ✅ |
| Visit /dashboard while logged out | Redirect to /login | ✅ |
| Light/dark toggle | Theme switches and is remembered | ✅ |

### Known limitations
- Testing is manual; there is no automated test suite yet.
- `npm audit` reports warnings in some backend dependencies. I didn't force-upgrade them before the deadline to avoid breaking changes.
- The token is stored in localStorage (simple; httpOnly cookies would be more secure).
- Streaks use the date stored on each problem; time zones aren't handled specially.
- `StreakCalendar`, `TopicBreakdown` and `TodayBanner` components were generated but are not yet connected to the dashboard.
- The repository is named `job-tracker` because that was my first project idea; I switched to the DSA log to build something more personal.

## Screenshots
### Login
![Login](screenshots/login.png)
### Dashboard – light mode
![Dashboard light](screenshots/dashboard-light.png)
### Dashboard – dark mode
![Dashboard dark](screenshots/dashboard-dark.png)
### Add problem
![Add problem](screenshots/add-problem.png)

## AI development experience: how I used Code0
I used Code0 inside VS Code in focused steps: one clear task per session, naming the exact files to create, then reviewing each file write before allowing it. After each task I ran and tested everything myself and fixed what didn't work. Code0 sped up boilerplate and UI work a lot. Most of my learning came from checking its output and debugging the problems it didn't catch.

I worked within Code0's free tier (50 requests per day), so I wrote detailed prompts with the exact files and API contract to avoid wasted requests.

I also used an AI chat assistant (Claude) for planning, for explanations of concepts I was new to (Mongoose, JWT, middleware, React state), and for debugging help. It helped write the User model, the auth controller and some of the fixes described below.

## Specific tasks where I used Code0

**1. Backend project setup**
- *Code0 did:* created the Express server structure, MongoDB connection (`config/db.js`), health route, `.env.example` and `.gitignore`.
- *I verified and fixed:*
  - `package.json` had `"type": "module"` while the code used `require()`, so the server would crash on start. I removed it.
  - It used outdated Mongoose options (`useNewUrlParser`, `useUnifiedTopology`). I removed them.
  - The `dev` script used `nodemon`, which wasn't installed. I installed it.
  - I moved the port from 5000 to 5001, because macOS uses port 5000 for AirPlay.
  - Atlas rejected the connection because my IP wasn't allowed. I fixed it in Network Access.
- *Outcome:* the server starts, connects to MongoDB Atlas, and `/api/health` returns `{"status":"ok"}`.

**2. Problem model, auth middleware and CRUD API**
- *Code0 did:* created the `Problem` schema, JWT auth middleware, the CRUD controller and routes, all scoped to the logged-in user, and registered them in `server.js`.
- *I verified and fixed:* creating a problem failed with "user is required". I traced it to the middleware reading `decoded.userId` while the login token stores `id`. Besides breaking creates, this meant `req.userId` was empty, so the list route could have returned every user's data. I changed it to `decoded.id`.
- *Outcome:* all endpoints tested with curl: create, list, no token, and broken token.

**3. Frontend authentication**
- *Code0 did:* the axios client that attaches the token, Login and Register pages with validation, `ProtectedRoute`, and React Router setup.
- *I verified:* registration, login, logout, validation errors, and the redirect from `/dashboard` when logged out.
- *Outcome:* the auth flow works end to end.

**4. Dashboard, design system and dark mode**
- *Code0 did:* built the dashboard (stats cards, add/edit modal, problem list with search, filter and sort), the light/dark theme using CSS variables, a toast component, and the streak/stats calculations.
- *I verified and fixed:*
  - `Dashboard.jsx` imported `ProblemList` and `Toast`, but those files didn't exist (Vite "Failed to resolve import" error). I had Code0 create them in a follow-up task.
  - The modal was rendered unconditionally and `onSave` was empty, so the popup was always open and never closed after saving. I made it render only when adding or editing, and wired save → close → toast → refresh.
  - I removed a full-page "Loading…" flash on every refresh and fixed a stale-state bug in the toast timer.
  - I added the missing CSS for the login/register card and the dashboard header and search layout.
- *Outcome:* the full flow works in light and dark mode: register, log in, add, edit and delete problems, search, filter and sort, with stats updating live.