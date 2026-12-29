# FSD_CSE21

This repository contains my FSD coursework, the complete MERN stack assignment workbook under [`FSD_MERN_Assignments`](./FSD_MERN_Assignments), and the standalone final project under [`Campus_Notes_Hub`](./Campus_Notes_Hub).

## Standalone Final Project — Campus Notes Hub

[`Campus_Notes_Hub`](./Campus_Notes_Hub) is the standalone MERN final project, kept separate from the assignment workbook with its own Express/MongoDB backend and React/Vite frontend.

| Item | Link |
| --- | --- |
| Project source | [`Campus_Notes_Hub/`](./Campus_Notes_Hub) |
| Project guide | [`Campus_Notes_Hub/README.md`](./Campus_Notes_Hub/README.md) |
| Live demo | <https://indusharma211.github.io/FSD_CSE21/> |

Highlights: MongoDB-backed notes CRUD, multi-field search, category filters, sorting, PDF downloads, night mode, toast notifications, loading skeletons, and responsive design.

## FSD MERN Assignments

| # | Assignment | Path |
| --- | --- | --- |
| 1 | Student Registration Form | [`FSD_MERN_Assignments/Assignment_1_Student_Registration`](./FSD_MERN_Assignments/Assignment_1_Student_Registration) |
| 2 | Student REST API (CRUD) | [`FSD_MERN_Assignments/Assignment_2_Student_REST_API`](./FSD_MERN_Assignments/Assignment_2_Student_REST_API) |
| 3 | Basic GraphQL API | [`FSD_MERN_Assignments/Assignment_3_GraphQL_API`](./FSD_MERN_Assignments/Assignment_3_GraphQL_API) |
| 4 | FSD Notes Portal | [`FSD_MERN_Assignments/Assignment_4_Notes_Portal`](./FSD_MERN_Assignments/Assignment_4_Notes_Portal) |
| 5 | Final MERN Project - Campus Notes Hub | [`FSD_MERN_Assignments/Assignment_5_Final_MERN_Project`](./FSD_MERN_Assignments/Assignment_5_Final_MERN_Project) |

See [`FSD_MERN_Assignments/README.md`](./FSD_MERN_Assignments/README.md) for setup commands and an overview of each project.

### Live deployment

**Campus Notes Hub (Assignment 5 + standalone project):** <https://indusharma211.github.io/FSD_CSE21/>

The live frontend is deployed automatically with GitHub Actions. It uses a browser-storage demo mode on GitHub Pages; the full Express + MongoDB backend runs locally or can be connected through `VITE_API_URL` after deploying the backend separately. See [`Campus_Notes_Hub/README.md`](./Campus_Notes_Hub/README.md) for the full setup, API, architecture, and deployment guide.

## Existing coursework

The earlier classroom exercises remain in their original folders:

- `ASSIGNMENT_2` - Express product API
- `ASSIGNMENT_3` - Express portfolio server
- `ASSIGNMENTS` - Assignment 4 campus help desk and Assignment 5 notes/search app
- `BACKEND` - Node.js core module practice
- `EXPRESS_REACT` - Express and React integration practice
- Standalone Node practice files: `CRUDFS.js`, `fs.js`, `student.json`, `index.html`
