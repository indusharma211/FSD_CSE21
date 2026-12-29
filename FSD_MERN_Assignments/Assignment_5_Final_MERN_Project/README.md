# Assignment 5 - Final MERN Stack Project

## Project title

**Campus Notes Hub** - a full-stack notes management and download portal built with MongoDB, Express.js, React.js, and Node.js.

## Description

Campus Notes Hub lets students browse notes stored in MongoDB, search by title, category, description, or file name, add new note records that point to PDF resources on the server, delete outdated notes, and download the PDF files.

The final project combines the concepts practiced in Assignments 1 to 4 into a single deployed-ready MERN application with a working React frontend, Express/Node backend, and MongoDB database.

## Features

- Full CRUD flow for notes: list, search, create, and delete.
- MongoDB persistence through Mongoose with validation and timestamps.
- PDF downloads served safely from the backend `files/` directory.
- Night mode / day mode toggle with saved preference and system-theme fallback.
- Category filter chips, sort control, live search, and `/` keyboard search shortcut.
- Toast notifications, animated note cards, loading skeletons, error and empty states.
- Responsive React interface designed for desktop and mobile.
- Automatic sample-note seeding when the database is empty.
- Environment-based configuration for local and deployed environments.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Tooling | npm, Node test runner |

## Project structure

```text
Assignment_5_Final_MERN_Project/
  backend/
    config/db.js
    models/Note.js
    routes/
      noteRoutes.js
      fileRoutes.js
    utils/validateNote.js
    seed/seedNotes.js
    files/
    app.js
    server.js
    tests/validateNote.test.js
  frontend/
    src/
      api/notesApi.js
      components/
        AddNoteForm.jsx
        NoteCard.jsx
      utils/filterNotes.js
      App.jsx
      App.css
      main.jsx
      index.css
    tests/filterNotes.test.js
```

## Getting started

### 1. Start MongoDB

Run MongoDB locally on `mongodb://127.0.0.1:27017`, or provide a MongoDB Atlas connection string in `backend/.env`.

### 2. Run the backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

The API starts at <http://localhost:5000>. If the `notes` collection is empty, the server automatically inserts three sample note records that match the bundled PDF files.

To reset the sample data manually:

```bash
npm run seed
```

`backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusNotesHub
```

### 3. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite starts the app at <http://localhost:5173>. The client uses `http://localhost:5000` by default. To point it at another API, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## API details

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | API health check |
| GET | `/api/notes` | List notes, newest first |
| GET | `/api/notes?search=react` | Search title, category, description, or file name |
| GET | `/api/notes/:id` | Get one note |
| POST | `/api/notes` | Create a note record |
| DELETE | `/api/notes/:id` | Delete a note record |
| GET | `/files/:file` | Download a bundled PDF |

### Create note request

```json
{
  "title": "Express Routing Cheatsheet",
  "category": "Backend",
  "description": "Route parameters, routers, and middleware order.",
  "fileName": "FSD-Node.pdf"
}
```

The backend validates the payload, rejects path traversal in `fileName`, and verifies that the selected PDF exists in `backend/files/` before creating the MongoDB document.

### Response codes

| Situation | Status |
| --- | --- |
| Note created | `201` |
| Note or PDF not found | `404` |
| Validation error or missing PDF | `400` |
| Unexpected server error | `500` |

## Tests and build checks

```bash
# Backend validation tests
cd backend
npm test

# Frontend filter and sort tests
cd frontend
npm test

# Production frontend build
cd frontend
npm run build
```

## Screenshots

Add screenshots of the running dashboard and API responses here for your college submission. Suggested captures:

1. Notes dashboard with the search box and note cards.
2. Add-note form after creating a record.
3. MongoDB collection showing the saved notes.
4. Postman or Thunder Client request/response for `POST /api/notes`.

## Live deployment

The React frontend is deployed automatically to GitHub Pages by the workflow at [`.github/workflows/deploy-assignment-5.yml`](../../.github/workflows/deploy-assignment-5.yml).

**Live URL:** <https://indusharma211.github.io/FSD_CSE21/>

### GitHub Pages demo mode

GitHub Pages is a static host, so it cannot run the Node.js/Express process or connect directly to MongoDB. When the frontend is built for GitHub Pages without a `VITE_API_URL`, it automatically switches to demo mode:

- The three sample notes are bundled with the frontend.
- Add, delete, and search work in the browser.
- Changes are stored in `localStorage` for that browser.
- PDF downloads are served from `frontend/public/files/`.
- Night mode, category filters, sorting, search shortcut, and toast notifications work in the static build.

The full MERN implementation remains in `backend/`: Express REST API, Mongoose model, MongoDB persistence, validation, and file-download routes. Run it locally with the setup commands above.

### Full-stack deployment with an external backend

To run the frontend against a real hosted database API instead of demo mode:

1. Deploy `backend/` to Render, Railway, or another Node host.
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables: `MONGODB_URI`, `PORT`
2. Set the GitHub repository variable `VITE_API_URL` to the deployed backend URL, or deploy `frontend/` to Vercel/Netlify with `VITE_API_URL` set and add that backend URL to the host's environment.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Re-run the GitHub Pages workflow after updating `VITE_API_URL`.

## Submission links

- **GitHub repository:** <https://github.com/indusharma211/FSD_CSE21>
- **Project path:** `FSD_MERN_Assignments/Assignment_5_Final_MERN_Project`
- **Live frontend:** <https://indusharma211.github.io/FSD_CSE21/>
- **Backend API:** Run locally at `http://localhost:5000` or deploy separately with `MONGODB_URI`

## Evaluation checklist

| Criteria | Evidence |
| --- | --- |
| MERN implementation | React frontend, Express/Node backend, MongoDB through Mongoose |
| Functionality | List, search, create, delete notes and download PDFs |
| Deployment | GitHub Pages workflow deploys the live frontend; full-stack backend deployment steps documented |
| GitHub | Complete source code and meaningful commit history in this repository |
| README | Project details, setup, API, tests, live link, and submission links documented |
| Submission | Repository URL + live frontend URL included |
