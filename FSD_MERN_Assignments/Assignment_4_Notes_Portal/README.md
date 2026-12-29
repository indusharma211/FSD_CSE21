# Assignment 4 - FSD Notes Portal

## Objective

Build a notes portal where students can search available notes by file name and download PDF files.

## Features

- Express backend serving downloadable PDF notes from `files/`.
- Notes listing endpoint for the React client.
- React client with a live search box, filtered note cards, and download links.
- Accessible empty state when no note matches the search.
- Sample PDF notes included so the project runs immediately.

## Project structure

```text
Assignment_4_Notes_Portal/
  server.js
  files/
    FSD-Node.pdf
    JavaScript-Notes.pdf
    React-Notes.pdf
  client/
    src/
      components/
        NoteCard.jsx
      data/
        notes.js
      utils/
        filterNotes.js
      App.jsx
      App.css
      main.jsx
      index.css
    tests/
      filterNotes.test.js
    package.json
  package.json
  .env.example
```

## Assignment checklist

- [x] Display notes `FSD-Node.pdf`, `React-Notes.pdf`, and `JavaScript-Notes.pdf`.
- [x] Search box filters notes by file name.
- [x] Download button for each note.
- [x] React state, `filter`, and `map` update the visible list.
- [x] Express endpoint serves files from the `files` folder.

## Backend setup

```bash
npm install
npm start
```

The backend runs at <http://localhost:5000>.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Check that the backend is running |
| GET | `/api/notes` | List the PDF files available in `files/` |
| GET | `/files/:file` | Download a PDF file by name |

`path.basename()` is applied to the requested file name so the download route cannot escape the `files/` directory.

## Client setup

Open a second terminal and start the React development server:

```bash
cd client
npm install
npm run dev
```

Vite serves the client at <http://localhost:5173>.

The client calls `http://localhost:5000` by default. To use a different backend URL, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Search behaviour

- The input is controlled by React state via `useState`.
- `useMemo` recomputes the filtered list when the search text changes.
- `filterNotes()` compares the lower-cased search term against each lower-cased file name.
- The visible notes are rendered with `map()`.
- Clearing the search or typing a term with no matches shows an accessible empty state.

## Tests and build

```bash
cd client
npm test
npm run build
```

The tests cover empty searches, case-insensitive matching, partial file names, and no-match results.

## Notes

- Sample PDFs are included in `files/`; replace them with your own notes while keeping the same file names.
- Start the Express server and the Vite client separately.
