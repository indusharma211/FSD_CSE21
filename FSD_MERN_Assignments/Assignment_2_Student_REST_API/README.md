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

## Setup and run

1. Start MongoDB locally on `mongodb://127.0.0.1:27017`.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Optionally copy `.env.example` to `.env` and update `PORT` or `MONGODB_URI`.
4. Start the API:

   ```bash
   npm start
   ```

The API runs at <http://localhost:5000> by default.

## Sample request body

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```

## Endpoint behaviour

| Method | Endpoint | Success response | Common errors |
| --- | --- | --- | --- |
| POST | `/students` | `201` with created student | `400` validation error |
| GET | `/students` | `200` with student array | `500` server error |
| GET | `/students/:id` | `200` with one student | `400` invalid id, `404` not found |
| PUT | `/students/:id` | `200` with updated student | `400` invalid input, `404` not found |
| DELETE | `/students/:id` | `200` deletion message | `400` invalid id, `404` not found |

## Testing with curl

```bash
# Create
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","rollno":101}'

# Read all
curl http://localhost:5000/students

# Read one
curl http://localhost:5000/students/REPLACE_WITH_STUDENT_ID

# Update
curl -X PUT http://localhost:5000/students/REPLACE_WITH_STUDENT_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav.sharma@example.com","rollno":102}'

# Delete
curl -X DELETE http://localhost:5000/students/REPLACE_WITH_STUDENT_ID
```

You can also use `requests/students.http` with the VS Code REST Client extension, or import the same requests into Postman or Thunder Client.

## Expected learning

- HTTP methods and status codes.
- Express routers and JSON request/response handling.
- Mongoose models, validation, and CRUD operations.
- Separating application setup, database configuration, models, and routes.
