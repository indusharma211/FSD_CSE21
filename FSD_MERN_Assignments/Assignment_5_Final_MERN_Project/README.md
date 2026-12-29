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
- Responsive React interface with loading, error, and empty states.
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
