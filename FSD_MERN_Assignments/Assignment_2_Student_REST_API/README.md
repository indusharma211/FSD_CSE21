# Assignment 2 - Student REST API (CRUD)

## Objective

Develop RESTful API endpoints to create, read, update, and delete student records stored in MongoDB.

## Required endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Project structure

```text
Assignment_2_Student_REST_API/
  server.js
  app.js
  config/
    db.js
  models/
    Student.js
  routes/
    studentRoutes.js
  requests/
    students.http
  package.json
  .env.example
```

## Student model

| Field | Type | Rules |
| --- | --- | --- |
| `name` | String | Required, trimmed |
| `email` | String | Required, trimmed, lowercase |
| `rollno` | Number | Required |
