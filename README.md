# DSA Daily Log

A full-stack MERN application for logging daily DSA (Data Structures & Algorithms) practice. Users can record the problems they solve, track streaks, see which topics they've covered, and mark problems to revisit later — all in a clean, minimal interface with light and dark mode.

Built as a technical assessment for the **Software Developer Intern** role at **Frigga Cloud Labs**, using the **Code0 (CodeZero) VS Code extension** as the AI development assistant.

> Note: the repository is named `job-tracker` because I started with a job tracker idea and switched to the DSA Daily Log to build something more personal and unique. The app inside is the DSA Daily Log.

---

## Features

**Authentication**
- Register and login with email and password
- Passwords hashed with bcrypt; JWT tokens valid for 7 days
- Protected routes on both the frontend and the backend
- Every user only sees and edits their own problems

**Problem tracking**
- Add, edit and delete problems (title, link, topic, difficulty, status, time spent, notes, date)
- 12 topics (Arrays, Strings, Trees, Graphs, Dynamic Programming, …) and 3 difficulty levels
- Status: Solved / Attempted / Revisit
- One-click "Revisit" toggle to mark problems for later review
- Click a row to expand its notes
- Problem titles link to the original problem page

**Dashboard and insights**
- Today banner showing how many problems you've solved today
- Stats cards: total solved, current streak, longest streak, solved this week, revisits
- 12-week streak calendar (GitHub-style heatmap)
- Topic breakdown bars and Easy / Medium / Hard split
- Search by title, filter by topic, sort by newest / oldest / difficulty / time spent

**User experience**
- Light and dark mode (remembered between visits), with readable dark-mode badge colours
- Toast messages for every add, update, delete and error
- Delete confirmation
- Empty state for new users
- Responsive layout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, plain CSS with CSS variables |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Tokens (jsonwebtoken), bcryptjs |
| Tooling | nodemon, dotenv, cors, ESLint |
| AI assistant | Code0 (CodeZero) VS Code extension |

---

## Architecture

```
job-tracker/
├── server/                     # Express + MongoDB API
│   ├── config/db.js            # MongoDB connection
│   ├── models/
│   │   ├── User.js             # User schema, password hashing, comparePassword()
│   │   └── Problem.js          # Problem schema with validation
│   ├── controllers/
│   │   ├── authController.js   # register, login
│   │   └── problemController.js# CRUD, always scoped to the logged-in user
│   ├── middleware/auth.js      # Verifies JWT, sets req.userId
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── problemRoutes.js
│   └── server.js               # App entry point
│
├── client/                     # React frontend (Vite)
│   └── src/
│       ├── api.js              # Axios instance, attaches the JWT to every request
│       ├── pages/              # Login, Register, Dashboard
│       ├── components/         # Navbar, StatsCards, ProblemList, ProblemModal, Toast,
│       │                       # TodayBanner, StreakCalendar, TopicBreakdown, ProtectedRoute
│       ├── hooks/useTheme.js   # Light/dark mode
│       ├── utils/              # stats.js, insights.js, constants.js
│       └── index.css           # Design system (CSS variables for both themes)
│
└── screenshots/
```

**Request flow:** React page → `api.js` (adds `Authorization: Bearer <token>`) → Express route → `auth` middleware (verifies the token, sets `req.userId`) → controller → Mongoose model → MongoDB. Every problem query filters by `user: req.userId`, so users can never read or change each other's data.

---

## API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create an account, returns token + user |
| POST | `/api/auth/login` | No | Login, returns token + user |
| GET | `/api/problems` | Yes | List the user's problems |
| GET | `/api/problems/:id` | Yes | Get one problem |
| POST | `/api/problems` | Yes | Create a problem |
| PUT | `/api/problems/:id` | Yes | Update a problem |
| DELETE | `/api/problems/:id` | Yes | Delete a problem |

**Error handling**
- `400` – missing fields or Mongoose validation errors
- `401` – no token, invalid token, or wrong email/password
- `404` – problem not found, invalid id, or belongs to another user
- `409` – email already registered
- `500` – unexpected server error

---

## Setup

**Requirements:** Node.js 18+ and a MongoDB Atlas cluster (the free tier works).

```bash
git clone https://github.com/dhanushyenduru21-bit/job-tracker.git
cd job-tracker
```

**Backend**
```bash
cd server
npm install
cp .env.example .env
```
Fill in `server/.env`:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=any_long_random_string
PORT=5001
```
> Port 5001 is used because macOS uses port 5000 for AirPlay.

**Frontend**
```bash
cd ../client
npm install
```

---

## Running

Open two terminals:

```bash
# Terminal 1 – backend
cd server
npm run dev        # http://localhost:5001
```

```bash
# Terminal 2 – frontend
cd client
npm run dev        # http://localhost:5173
```

Open http://localhost:5173, register an account, and start logging problems.

---

## Testing

I tested the API with `curl` and the full workflow manually in the browser.

| Test | Expected | Result |
|---|---|---|
| `GET /api/health` | `{"status":"ok"}` | ✅ |
| Register a new user | 201 + token + user | ✅ |
| Register the same email again | 409 | ✅ |
| Login with wrong password | 401 "Invalid email or password" | ✅ |
| Login with correct password | Token returned | ✅ |
| `GET /api/problems` without token | 401 "No token provided" | ✅ |
| `GET /api/problems` with broken token | 401 "Invalid token" | ✅ |
| Create a problem with valid token | Problem saved with the correct user id | ✅ |
| List problems | Only the logged-in user's problems | ✅ |
| Browser: register → dashboard → logout → login | Works end to end | ✅ |
| Browser: add a problem | Modal closes, toast shown, list and stats update | ✅ |
| Browser: Revisit toggle | Status flips, toast shown, Revisits count updates | ✅ |
| Browser: light / dark mode | Both themes readable | ✅ |

---

## Screenshots

**Login**
![Login](screenshots/login.png)

**Dashboard – light mode**
![Dashboard light](screenshots/dashboard-light.png)

**Dashboard – dark mode**
![Dashboard dark](screenshots/dashboard-dark.png)

**Add problem**
![Add problem](screenshots/add-problem.png)

---

## AI Development Experience with Code0

I used the Code0 (CodeZero) VS Code extension as my main AI assistant. I ran it in "ask first" mode, so it showed me every command and file change before running it, and I approved or cancelled each one. This let me read what it was doing instead of accepting everything blindly.

What I learned: Code0 is fast at scaffolding and boilerplate, but it does make real mistakes, and some of them only show up when you actually run the app. My approach was to **run and test after every task**, read the code it produced, and fix problems by hand. Code0's free tier has a limit of 50 requests a day, which also forced me to plan prompts carefully and do more of the debugging myself.

To be transparent: I also used Claude (chat) for guidance while planning, for parts of `User.js` and `authController.js`, and for some of the fixes listed below. I tested and verified everything myself and can explain how each part works.

### Code0 Task 1 – Backend scaffold
**What Code0 did:** Created the Express server, MongoDB connection (`config/db.js`), `package.json`, `.env.example` and `.gitignore`.
**What I verified and fixed:**
- It added `"type": "module"` to `package.json` while writing `require()` code, so the server crashed. I removed it.
- It used deprecated Mongoose connection options; I simplified the call to `mongoose.connect(process.env.MONGO_URI)`.
- `nodemon` was used in the scripts but not installed; I added it as a dev dependency.
- Port 5000 clashed with macOS AirPlay; I moved the server to 5001.
- It created a duplicate `.env.example` at the root, which I deleted.
- MongoDB Atlas refused the connection until I added the IP access entry.

**Outcome:** Server starts, connects to MongoDB, and `/api/health` returns `{"status":"ok"}`.

### Code0 Task 2 – Problem model, CRUD API and auth middleware
**What Code0 did:** Created the `Problem` model, the CRUD controller and routes, and the JWT `auth` middleware.
**What I verified and fixed:**
- Testing with `curl`, creating a problem failed with "user is required". I traced it to the middleware reading `decoded.userId`, while my token is signed as `{ id }`. I changed it to `decoded.id`.
- This was a serious bug: with `req.userId` undefined, user-scoped queries would not work correctly, which could risk mixing data between users.
- I re-tested: no token → 401, broken token → 401, valid token → problem created with the correct user id.

**Outcome:** Secure, user-scoped CRUD API verified end to end with curl.

### Code0 Task 3 – Frontend design system and light/dark mode
**What Code0 did:** Cleaned up the Vite template, built the design system in `index.css` with CSS variables for both themes, and added the `useTheme` hook.
**What I verified and fixed:**
- The login and register pages used class names that had no styles, so they rendered unstyled. I added the missing auth card and layout CSS.
- In dark mode the difficulty badges were unreadable (green text on a green background). I added dark-mode badge colours.

**Outcome:** Consistent, minimal UI in both light and dark mode.

### Code0 Task 4 – Dashboard and components
**What Code0 did:** Built the Dashboard page and components: Navbar, StatsCards, ProblemList, ProblemModal, Toast, TodayBanner, StreakCalendar, TopicBreakdown, plus the stats helpers.
**What I verified and fixed:**
- The Dashboard imported `ProblemList` and `Toast` before they existed, which broke the Vite build. I generated the missing components.
- The Add/Edit modal was always open and `onSave` did nothing. I rewrote the Dashboard so the modal only renders when adding or editing, and saving shows a toast, closes the modal and refreshes the list.
- The table headings were squashed together; I fixed the layout with CSS grid.
- **Bug I caught in review:** the 🔁 Revisit button in `ProblemList` called an `onRevisitClick` prop that the Dashboard never passed, so clicking it would have crashed the page. I added a `handleRevisit` function in `Dashboard.jsx` that sends `PUT /api/problems/:id` with the new status, passed it down as a prop, and tested both directions (Solved → Revisit → Solved).
- The streak calendar used `toISOString()`, which is UTC and could put a problem on the wrong day for users in IST. I moved the date helpers into `utils/insights.js` and switched to local dates.

**Outcome:** A fully working dashboard with insights, search, filter, sort, add/edit/delete and revisit.

---

## Design decisions

- **Stats only count "Solved" problems.** A problem marked "Revisit" means I couldn't solve it confidently, so it shouldn't inflate the streak.
- **Users are scoped on the server, not the client.** Every query filters by `req.userId` from the verified token, so a user can't access another user's data by changing an id.
- **Passwords are never returned.** The password field uses `select: false` and is only loaded during login.

## Known limitations / future work

- No automated test suite yet; testing was done with curl and manually in the browser. Next step would be Jest + Supertest for the API.
- The JWT is stored in localStorage; an httpOnly cookie would be more secure in production.
- Not deployed yet; planned for Render (API) and Vercel (frontend).

---

## Author

**Dhanush Yenduru** – B.Tech CSE, GITAM University Hyderabad
GitHub: [dhanushyenduru21-bit](https://github.com/dhanushyenduru21-bit)