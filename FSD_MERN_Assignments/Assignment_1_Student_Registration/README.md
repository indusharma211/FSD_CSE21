# Assignment 1 - Student Registration Form

## Objective

Create a simple web form that accepts student details and stores them in MongoDB using Mongoose.

## What this project demonstrates

- Serving a static HTML form from an Express application.
- Reading URL-encoded form data with `express.urlencoded()`.
- Defining a Mongoose schema for a student.
- Saving a new student record to MongoDB.
- Returning a confirmation message after a successful submission.

## Project structure

```text
Assignment_1_Student_Registration/
  server.js
  package.json
  .env.example
  public/
    index.html
    styles.css
```

## Student fields

| Field | Form name | Type |
| --- | --- | --- |
| Name | `name` | String |
| Email | `email` | String |
| Roll Number | `rollno` | Number |

## Setup and run

1. Start MongoDB locally on `mongodb://127.0.0.1:27017`.
2. Install the project dependencies:

   ```bash
   npm install
   ```

3. Optionally copy `.env.example` to `.env` and adjust `PORT` or `MONGODB_URI`.
4. Start the server:

   ```bash
   npm start
   ```

5. Open <http://localhost:5000> in a browser.

## How it works

1. The browser requests `/` and Express serves `public/index.html`.
2. The form submits `name`, `email`, and `rollno` to `POST /add-student`.
3. Express reads the URL-encoded body and creates a new Mongoose `Student` document.
4. Mongoose validates the document and saves it in the `students` collection.
5. The browser receives the confirmation message `Student saved successfully!`.

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Display the registration form |
| GET | `/health` | Check server and database connectivity |
| POST | `/add-student` | Validate and save a student record |

## Manual test

Submit a student with:

- **Name:** Aarav Sharma
- **Email:** aarav@example.com
- **Roll Number:** 101

Expected response: `201 Student saved successfully!`

You can verify the saved document in MongoDB:

```js
use StudentDB
db.students.find().pretty()
```

## Notes

- The default port is `5000`; change `PORT` in `.env` if it is already in use.
- MongoDB must be running before submitting the form, otherwise the request returns `Error saving student`.
