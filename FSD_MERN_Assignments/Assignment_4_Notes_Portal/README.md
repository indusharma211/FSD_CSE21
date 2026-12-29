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
