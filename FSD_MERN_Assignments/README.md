# FSD MERN Assignments

This folder contains the five assignments from the FSD MERN practical workbook, organised in order. Each assignment has its own source code, setup instructions, and commit history so it can be reviewed and run independently.

## Assignments

| # | Assignment | Path | Stack |
| --- | --- | --- | --- |
| 1 | Student Registration Form | [`Assignment_1_Student_Registration`](./Assignment_1_Student_Registration) | Express, MongoDB, Mongoose, HTML/CSS |
| 2 | Student REST API (CRUD) | [`Assignment_2_Student_REST_API`](./Assignment_2_Student_REST_API) | Express, MongoDB, Mongoose |
| 3 | Basic GraphQL API | [`Assignment_3_GraphQL_API`](./Assignment_3_GraphQL_API) | Express, GraphQL, express-graphql |
| 4 | FSD Notes Portal | [`Assignment_4_Notes_Portal`](./Assignment_4_Notes_Portal) | Express, React, Vite |
| 5 | Final MERN Project - Campus Notes Hub | [`Assignment_5_Final_MERN_Project`](./Assignment_5_Final_MERN_Project) | MongoDB, Express, React, Node |

### Standalone final project

The final project is also available as a separate top-level project folder with its own detailed guide:

- **Source:** [`../Campus_Notes_Hub`](../Campus_Notes_Hub)
- **Documentation:** [`../Campus_Notes_Hub/README.md`](../Campus_Notes_Hub/README.md)

### Live deployment

- **Assignment 5 live frontend (GitHub Pages):** <https://indusharma211.github.io/FSD_CSE21/>
- GitHub Pages serves a static demo mode with browser storage; the complete Express + MongoDB backend is in `Assignment_5_Final_MERN_Project/backend`.

## Quick start

Each backend assignment has its own `package.json`:

```bash
cd Assignment_1_Student_Registration
npm install
npm start
```

Assignments 4 and 5 also contain a `client/` or `frontend/` React application:

```bash
cd Assignment_4_Notes_Portal/client
npm install
npm run dev
```

```bash
cd Assignment_5_Final_MERN_Project/frontend
npm install
npm run dev
```

Refer to each assignment's `README.md` for environment variables, endpoints, sample requests, tests, and deployment notes.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB running locally on `mongodb://127.0.0.1:27017` for Assignments 1, 2, and 5

## Repository note

The older classroom exercises already present in this repository (`ASSIGNMENT_2`, `ASSIGNMENT_3`, `ASSIGNMENTS`, `BACKEND`, and `EXPRESS_REACT`) have been left untouched. The workbook assignments live together under `FSD_MERN_Assignments/`.
