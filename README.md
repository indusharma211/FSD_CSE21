# FSD_CSE21

This repository contains my FSD coursework, the complete MERN stack assignment workbook under [`FSD_MERN_Assignments`](./FSD_MERN_Assignments), the standalone final project under [`Campus_Notes_Hub`](./Campus_Notes_Hub), and the FSD Workshop-I experiments under [`EXPERIMENTS`](./EXPERIMENTS).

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

## FSD Workshop Experiments

[`EXPERIMENTS/`](./EXPERIMENTS) contains the FSD Workshop-I experiments (Exp01–Exp11), covering Node.js fundamentals through REST APIs and Docker.

| Experiment | Topic | Path |
| --- | --- | --- |
| Exp01 | Events: custom emitter, DOM-like events, event loop | [`EXPERIMENTS/Exp01-events`](./EXPERIMENTS/Exp01-events) |
| Exp02 | Filesystem CRUD | [`EXPERIMENTS/Exp02-fs-crud`](./EXPERIMENTS/Exp02-fs-crud) |
| Exp03 | HTTP server | [`EXPERIMENTS/Exp03-http-server`](./EXPERIMENTS/Exp03-http-server) |
| Exp04 | GraphQL server | [`EXPERIMENTS/Exp04-graphql`](./EXPERIMENTS/Exp04-graphql) |
| Exp05 | HTTP routes | [`EXPERIMENTS/Exp05-http-routes`](./EXPERIMENTS/Exp05-http-routes) |
| Exp06 | Express with HTML pages | [`EXPERIMENTS/Exp06-express-html`](./EXPERIMENTS/Exp06-express-html) |
| Exp07 | MongoDB setup | [`EXPERIMENTS/Exp07-mongodb-setup`](./EXPERIMENTS/Exp07-mongodb-setup) |
| Exp08 | MongoDB CRUD | [`EXPERIMENTS/Exp08-mongodb-crud`](./EXPERIMENTS/Exp08-mongodb-crud) |
| Exp09–11 | Student REST API, GitHub workflow, and Docker | [`EXPERIMENTS/Exp09-10-11-student-api`](./EXPERIMENTS/Exp09-10-11-student-api) |

### Running the experiments

```bash
cd EXPERIMENTS
npm install
npm run exp1a       # Exp01 custom emitter
npm run exp1b       # Exp01 DOM-like events
npm run exp1c       # Exp01 event loop
npm run exp2        # Exp02 filesystem CRUD
npm run exp3        # Exp03 HTTP server
npm run exp4        # Exp04 GraphQL server
npm run exp5        # Exp05 HTTP routes
npm run exp6        # Exp06 Express HTML server
npm run exp7        # Exp07 MongoDB setup (requires mongosh)
npm run exp8        # Exp08 MongoDB CRUD (requires mongosh)
```

The Student REST API in [`EXPERIMENTS/Exp09-10-11-student-api`](./EXPERIMENTS/Exp09-10-11-student-api) has its own `package.json`, Dockerfile, and setup guide in [`EXPERIMENTS/Exp09-10-11-student-api/README.md`](./EXPERIMENTS/Exp09-10-11-student-api/README.md). Run it locally with `npm install && npm start` (MongoDB on port `27017`) or with `docker-compose up --build`.

## Existing coursework

The earlier classroom exercises remain in their original folders:

- `ASSIGNMENT_2` - Express product API
- `ASSIGNMENT_3` - Express portfolio server
- `ASSIGNMENTS` - Assignment 4 campus help desk and Assignment 5 notes/search app
- `BACKEND` - Node.js core module practice
- `EXPRESS_REACT` - Express and React integration practice
- Standalone Node practice files: `CRUDFS.js`, `fs.js`, `student.json`, `index.html`
