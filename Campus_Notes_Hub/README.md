# Campus Notes Hub

A full-stack **MERN** notes library for students. Browse curated study notes, search across titles and categories, filter and sort the library, add or remove note records backed by MongoDB, and download linked PDF resources from one polished responsive dashboard.

This folder is the **standalone final project** version of Campus Notes Hub. It contains the complete Express/MongoDB backend and React/Vite frontend as an independent project, separate from the assignment workbook.

- **Live demo:** <https://indusharma211.github.io/FSD_CSE21/>
- **Repository:** <https://github.com/indusharma211/FSD_CSE21>
- **Standalone project path:** `Campus_Notes_Hub/`
- **Author:** Indu Sharma

---

## Table of contents

1. [Overview](#overview)
2. [Live demo](#live-demo)
3. [Features](#features)
4. [Technology stack](#technology-stack)
5. [Architecture](#architecture)
6. [Project structure](#project-structure)
7. [Data model](#data-model)
8. [Prerequisites](#prerequisites)
9. [Environment variables](#environment-variables)
10. [Local setup](#local-setup)
11. [Available scripts](#available-scripts)
12. [API reference](#api-reference)
13. [Frontend guide](#frontend-guide)
14. [Validation rules](#validation-rules)
15. [Static demo mode](#static-demo-mode)
16. [Testing and build checks](#testing-and-build-checks)
17. [Deployment](#deployment)
18. [Troubleshooting](#troubleshooting)
19. [Assignment context](#assignment-context)

---

## Overview

Campus Notes Hub demonstrates the complete MERN flow in one small, understandable project:

- **MongoDB + Mongoose** store note records with timestamps and field validation.
- **Express + Node.js** expose REST endpoints for listing, searching, reading, creating, and deleting notes.
- **React + Vite** provide a responsive dashboard with search, category filters, sorting, a create form, delete actions, and PDF downloads.
- **Express file routes** serve the bundled PDF resources safely.

The UI supports a polished **day/night theme** with saved preference, animated cards, loading skeletons, toast notifications, category chips, keyboard search shortcut, and clear empty/error states.

---

## Live demo

**Open the deployed app:** <https://indusharma211.github.io/FSD_CSE21/>

GitHub Pages is a static host, so the live demo runs the React frontend in **static demo mode**:

- Sample notes are bundled with the app.
- Creating, deleting, searching, filtering, and sorting work in the browser.
- Changes are saved in `localStorage` for that browser.
- PDF downloads are served from `frontend/public/files/`.

The complete Express + MongoDB backend lives in `backend/` and is used when running locally or when the frontend is configured with `VITE_API_URL` pointing to a deployed API.

> The GitHub Pages workflow deploys the matching frontend from `../FSD_MERN_Assignments/Assignment_5_Final_MERN_Project/frontend`. This standalone folder contains the same full project source for independent use and submission.

---

## Features

### Notes library

- List all notes from MongoDB, newest first.
- Search by title, category, description, or PDF file name.
- Filter the visible library with category chips and counts.
- Sort by **Newest first**, **Oldest first**, or **Title A–Z**.
- Focus the search box anywhere with the `/` keyboard shortcut.
- Clear active filters in one click when no notes match.
- Download linked PDF resources directly from each card.

### Note management

- Add a note with title, category, description, and linked PDF file.
- Server-side validation with clear error messages.
- File-existence check before saving a note.
- Delete note records with confirmation.
- Toast notifications for successful and failed actions.
- Responsive empty, loading, and error states.

### Experience

- **Night mode / day mode toggle** with smooth theme transitions.
- Theme preference saved in `localStorage` and system-theme fallback on first visit.
- Animated note cards, skeleton loaders, and accessible status/error roles.
- Sticky sidebar on desktop and single-column responsive layout on mobile.
- Reduced-motion support for users who prefer less animation.

---

## Technology stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19 | Component-based dashboard UI |
| Frontend tooling | Vite 8 | Development server and production build |
| Styling | Hand-written CSS | Responsive light/dark design with CSS variables |
| Backend | Node.js | Server runtime |
| Web framework | Express 5 | REST API and PDF download routes |
| Database | MongoDB | Persistent note records |
| ODM | Mongoose 9 | Schema, validation, and queries |
| Configuration | dotenv | Environment variable loading |
| CORS | cors | Allow frontend-to-backend requests |
| Testing | Node test runner | Backend validation and frontend utility tests |

---

## Architecture

```text
┌───────────────────────────────────────────────┐
│                React frontend                 │
│         Vite + components + CSS theme         │
│                                               │
│  App.jsx                                      │
│   ├── AddNoteForm  ──► POST /api/notes        │
│   ├── NoteCard     ──► DELETE /api/notes/:id  │
│   │                    GET /files/:file       │
│   └── filterNotes + sortNotes utilities       │
└───────────────────────┬───────────────────────┘
                        │ JSON over HTTP
                        ▼
┌───────────────────────────────────────────────┐
│              Express REST API                 │
│                                               │
│  app.js                                       │
│   ├── /health                                 │
│   ├── /api/notes  ──► noteRoutes.js           │
│   └── /files      ──► fileRoutes.js           │
│                                               │
│  validateNote.js   Note.js   seedNotes.js     │
│  backend/files/*.pdf                          │
└───────────────────────┬───────────────────────┘
                        │ Mongoose
                        ▼
┌───────────────────────────────────────────────┐
│              MongoDB database                 │
│         collection: notes (CampusNotesHub)    │
└───────────────────────────────────────────────┘
```

When the frontend is built for production without `VITE_API_URL`, `notesApi.js` switches to the browser-storage demo adapter and serves bundled PDFs from the static site.

---

## Project structure

```text
Campus_Notes_Hub/
├── README.md
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── app.js                  # Express app middleware, routes, error handlers
│   ├── server.js               # Database connection, seeding, HTTP listener
│   ├── config/
│   │   └── db.js               # Mongoose connection helper
│   ├── models/
│   │   └── Note.js             # Note schema and timestamps
│   ├── routes/
│   │   ├── noteRoutes.js       # CRUD + search endpoints
│   │   └── fileRoutes.js       # Safe PDF download route
│   ├── utils/
│   │   └── validateNote.js     # Payload validation and sanitization
│   ├── seed/
│   │   └── seedNotes.js        # Sample notes seeding
│   ├── tests/
│   │   └── validateNote.test.js
│   └── files/
│       ├── FSD-Node.pdf
│       ├── React-Notes.pdf
│       └── JavaScript-Notes.pdf
└── frontend/
    ├── .gitignore
    ├── index.html              # HTML shell + early theme initialization
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js          # Relative base for static hosting
    ├── public/
    │   └── files/              # PDFs used by the static demo build
    ├── src/
    │   ├── main.jsx            # React entry point
    │   ├── App.jsx             # Dashboard state and composition
    │   ├── App.css             # Theme, layout, cards, animations
    │   ├── index.css           # Global resets and base typography
    │   ├── api/
    │   │   └── notesApi.js     # API client + browser-storage demo adapter
    │   ├── components/
    │   │   ├── AddNoteForm.jsx # Controlled create form
    │   │   └── NoteCard.jsx    # Note display + actions
    │   ├── data/
    │   │   └── sampleNotes.js  # Notes used by static demo mode
    │   └── utils/
    │       ├── filterNotes.js  # Search + category filtering
    │       └── sortNotes.js    # Newest/oldest/title sorting
    └── tests/
        ├── filterNotes.test.js
        └── sortNotes.test.js
```

---

## Data model

### `Note`

| Field | Type | Required | Constraints | Notes |
| --- | --- | --- | --- | --- |
| `title` | String | Yes | trimmed, max 120 chars | Displayed as the card heading |
| `category` | String | Yes | trimmed, max 50 chars | Used for category filter chips |
| `description` | String | No | trimmed, max 500 chars, default `''` | Short summary shown on the card |
| `fileName` | String | Yes | trimmed, plain `.pdf` file name | Must exist in `backend/files/` |
| `createdAt` | Date | Auto | Mongoose timestamp | Used for sorting and card date |
| `updatedAt` | Date | Auto | Mongoose timestamp | Maintained by Mongoose |

Sample records seeded when the collection is empty:

| Title | Category | File |
| --- | --- | --- |
| FSD Node.js Notes | Backend | `FSD-Node.pdf` |
| React Notes | Frontend | `React-Notes.pdf` |
| JavaScript Notes | Language | `JavaScript-Notes.pdf` |

---

## Prerequisites

- **Node.js** 20 or newer (tested with Node 25)
- **npm** 10 or newer
- **MongoDB** running locally or a MongoDB Atlas connection string
- Git (optional, for cloning)

Check versions:

```bash
node --version
npm --version
mongod --version
```

---

## Environment variables

### Backend — `backend/.env`

Copy `backend/.env.example` to `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusNotesHub
```

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Port for the Express server |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/CampusNotesHub` | MongoDB connection string |

### Frontend — `frontend/.env` (optional)

```env
VITE_API_URL=http://localhost:5000
```

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:5000` | Base URL of the Express API. If omitted in a production build, the app uses static demo mode. |

---

## Local setup

### 1. Start MongoDB

Run MongoDB locally, or use a MongoDB Atlas cluster and paste its connection string into `backend/.env`.

### 2. Install and start the backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

The API runs at <http://localhost:5000>.

- On startup, the server connects to MongoDB.
- If the `notes` collection is empty, it automatically seeds the three sample notes.
- To reset sample data manually, run `npm run seed`.
- For auto-restart during development, run `npm run dev`.

### 3. Install and start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The frontend calls the API at `http://localhost:5000` by default.

### 4. Verify the connection

Open <http://localhost:5000/health> and confirm:

```json
{ "status": "ok", "service": "campus-notes-hub" }
```

Then refresh the frontend; the three seeded notes should appear.

---

## Available scripts

### Backend

| Command | Description |
| --- | --- |
| `npm start` | Start the API server |
| `npm run dev` | Start with Node watch mode |
| `npm run seed` | Replace note documents with sample notes |
| `npm test` | Run backend validation tests |
| `npm run check` | Syntax-check key backend files |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run frontend filter and sort tests |

---

## API reference

Base URL (local): `http://localhost:5000`

### Endpoints

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/health` | Health check | `200` |
| `GET` | `/api/notes` | List all notes, newest first | `200` |
| `GET` | `/api/notes?search=react` | Search title, category, description, or file name | `200` |
| `GET` | `/api/notes/:id` | Get a single note by MongoDB ID | `200` |
| `POST` | `/api/notes` | Create a note record | `201` |
| `DELETE` | `/api/notes/:id` | Delete a note record | `200` |
| `GET` | `/files/:file` | Download a bundled PDF | `200` |

### Get all notes

```http
GET /api/notes
```

Response:

```json
[
  {
    "_id": "6752c0f1a1b2c3d4e5f60708",
    "title": "FSD Node.js Notes",
    "category": "Backend",
    "description": "Express, MongoDB, Mongoose, REST APIs and environment configuration.",
    "fileName": "FSD-Node.pdf",
    "createdAt": "2026-12-01T09:00:00.000Z",
    "updatedAt": "2026-12-01T09:00:00.000Z"
  }
]
```

### Search notes

```http
GET /api/notes?search=mongo
```

Matching is case-insensitive and checks `title`, `category`, `description`, and `fileName`. Search terms are regex-escaped before querying MongoDB.

### Get one note

```http
GET /api/notes/<note-id>
```

Possible errors:

- `404` — `{ "message": "Note not found" }`
- `400` — `{ "message": "Invalid note ID" }`

### Create a note

```http
POST /api/notes
Content-Type: application/json
```

```json
{
  "title": "Express Routing Cheatsheet",
  "category": "Backend",
  "description": "Route parameters, routers, and middleware order.",
  "fileName": "FSD-Node.pdf"
}
```

Success `201` returns the created note document.

Error responses:

| Status | Example message |
| --- | --- |
| `400` | `Title is required` |
| `400` | `File name must be a plain PDF file name` |
| `400` | `Selected PDF file does not exist on the server` |
| `500` | `Internal server error` |

Validation failures include an `errors` array in the response body.

### Delete a note

```http
DELETE /api/notes/<note-id>
```

Success `200`:

```json
{ "message": "Note deleted successfully" }
```

Errors:

- `404` — `{ "message": "Note not found" }`
- `400` — `{ "message": "Invalid note ID" }`

### Download a PDF

```http
GET /files/FSD-Node.pdf
```

Returns the PDF as an attachment with `Content-Type: application/pdf`. The route uses `path.basename()` and Express `res.download()` to keep requests inside `backend/files/`.

### Common error codes

| Status | Meaning |
| --- | --- |
| `200` | Request succeeded |
| `201` | Note created |
| `400` | Validation error, invalid ID, or missing PDF |
| `404` | Note, PDF, or route not found |
| `500` | Unexpected server error |

Unmatched routes return:

```json
{ "message": "Route not found: GET /example" }
```

---

## Frontend guide

### State and data flow

`App.jsx` owns the dashboard state:

- `notes` — notes returned by the API or demo adapter
- `search` — current search text
- `category` — active category chip (`All` by default)
- `sortBy` — `newest`, `oldest`, or `title`
- `theme` — `light` or `dark`, synchronized with `document.documentElement.dataset.theme`
- `loading`, `error`, `deletingId` — feedback states
- `toast` — temporary success/error notification

Derived views:

1. `filterNotes(notes, search, category)` filters by category and then by search text.
2. `sortNotes(filtered, sortBy)` returns a sorted copy without mutating state.
3. Stats in the hero update from the visible notes and category counts.

### API client (`src/api/notesApi.js`)

Exports:

- `fetchNotes()`
- `createNote(note)`
- `deleteNote(id)`
- `getDownloadUrl(fileName)`
- `API_BASE`
- `IS_DEMO_MODE`

In development (or any build with `VITE_API_URL` set), requests go to the Express backend. In a production build without `VITE_API_URL`, the module uses the browser-storage demo adapter.

### Components

| Component | Responsibility |
| --- | --- |
| `AddNoteForm` | Controlled form for title, category, description, and PDF selection. Validates via API and resets after success. |
| `NoteCard` | Displays category, date, title, file name, description, download link, and delete button. |

### Theme behavior

- `index.html` applies the saved or system theme before React loads to prevent a flash of the wrong theme.
- The toggle in the header switches between night and day mode.
- The selected theme is stored under `campus-notes-hub-theme`.
- CSS variables in `App.css` control both themes.

---

## Validation rules

Backend payload validation (`utils/validateNote.js`):

| Field | Rule |
| --- | --- |
| `title` | Required, trimmed, max 120 characters |
| `category` | Required, trimmed, max 50 characters |
| `description` | Optional, trimmed, max 500 characters |
| `fileName` | Required, plain base file name (no directories), must end in `.pdf`, and must exist in `backend/files/` |

Additional safety:

- `path.basename()` rejects path traversal attempts in file names.
- Search input is regex-escaped before MongoDB queries.
- JSON body size is limited to `100kb`.
- File downloads are restricted to `backend/files/` via `path.basename()` and `res.download()`.

---

## Static demo mode

GitHub Pages cannot run Express or connect directly to MongoDB. For the deployed static frontend:

- `IS_DEMO_MODE` is true when `import.meta.env.PROD` is true and `VITE_API_URL` is empty.
- Sample notes come from `src/data/sampleNotes.js`.
- Notes are persisted in `localStorage` under `campus-notes-hub-demo-notes-v1`.
- PDF downloads use relative paths under `files/` copied from `frontend/public/files/`.
- All UI features (search, category filters, sorting, night mode, create, delete, toasts, shortcut) work without a backend.

To use the real backend with a production build, set `VITE_API_URL` before building:

```bash
cd frontend
VITE_API_URL=https://your-api-host.example.com npm run build
```

---

## Testing and build checks

```bash
# Backend validation tests
cd backend
npm test

# Frontend utility tests
cd frontend
npm test

# Production build check
cd frontend
npm run build
```

Current coverage:

- Backend: valid payload trimming, missing fields, non-PDF names, path traversal rejection, length limits.
- Frontend: empty searches, case-insensitive multi-field search, category filtering, combined filters, newest/oldest/title sorting, immutability.

Manual smoke checks:

1. `GET /health` returns `200`.
2. `GET /api/notes` lists seeded notes.
3. Create a note from the form and confirm it appears in MongoDB and the UI.
4. Search/filter/sort and download each PDF.
5. Delete a note and confirm removal.
6. Toggle night mode and reload to confirm the preference persists.

---

## Deployment

### Option A — Static frontend on GitHub Pages (current live demo)

The repository workflow at `.github/workflows/deploy-assignment-5.yml`:

1. Installs frontend dependencies with `npm ci`.
2. Runs frontend tests.
3. Builds the Vite bundle.
4. Publishes `dist/` to GitHub Pages.

`vite.config.js` uses `base: './'` so assets and PDFs resolve under the repository subpath.

### Option B — Full MERN stack with a hosted API

1. **Database:** create a MongoDB Atlas cluster and copy its connection string.
2. **Backend:** deploy `backend/` to Render, Railway, Fly.io, or another Node host.
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables:
     - `MONGODB_URI=<Atlas connection string>`
     - `PORT=<provided by host or 5000>`
   - Ensure outbound access to MongoDB Atlas is allowed.
3. **Frontend:** deploy `frontend/` to Vercel, Netlify, or GitHub Pages with:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variable: `VITE_API_URL=<deployed backend URL>`
4. Verify CORS and HTTPS:
   - The backend enables `cors()` for all origins by default.
   - Use HTTPS for both frontend and backend URLs.

### Deployment checklist

- [ ] Set `MONGODB_URI` on the backend host
- [ ] Set `VITE_API_URL` on the frontend build
- [ ] Confirm `/health` responds publicly
- [ ] Confirm `/api/notes` returns notes from Atlas
- [ ] Confirm PDF download works from the deployed frontend
- [ ] Add the live frontend URL to this README

---

## Troubleshooting

| Problem | Likely cause | Fix |
| --- | --- | --- |
| `Failed to start server` / Mongoose connection error | MongoDB not running or wrong `MONGODB_URI` | Start MongoDB locally or update `backend/.env` with a valid Atlas URI |
| Frontend shows “Unable to load notes” | Backend not running or wrong API URL | Start backend on port `5000`, or set `VITE_API_URL` in `frontend/.env` |
| `Selected PDF file does not exist on the server` | File is missing from `backend/files/` | Add the PDF to `backend/files/` or choose one of the bundled files |
| Port `5000` already in use | Another process is using the port | Set `PORT` in `backend/.env` and update `VITE_API_URL` |
| Notes disappear on GitHub Pages after using another browser/device | Demo mode stores notes in that browser's `localStorage` | Use local/full-stack mode for shared MongoDB persistence |
| Theme resets unexpectedly | Browser storage is blocked or cleared | The app falls back to the system color scheme; allow site storage to persist the choice |

---

## Assignment context

This standalone project is based on **Assignment 5 — Final MERN Stack Project** from the FSD MERN assignment workbook. It brings together the concepts from the earlier assignments:

1. Student registration form with Express and Mongoose
2. Student REST API with CRUD endpoints
3. GraphQL student API
4. Notes portal with React and Express
5. Final MERN project — **Campus Notes Hub** (this standalone folder)

The original assignment version lives in [`../FSD_MERN_Assignments/Assignment_5_Final_MERN_Project`](../FSD_MERN_Assignments/Assignment_5_Final_MERN_Project).

---

## Submission links

- **Live frontend:** <https://indusharma211.github.io/FSD_CSE21/>
- **GitHub repository:** <https://github.com/indusharma211/FSD_CSE21>
- **Standalone project:** `Campus_Notes_Hub/`
- **Assignment 5 version:** `FSD_MERN_Assignments/Assignment_5_Final_MERN_Project/`
