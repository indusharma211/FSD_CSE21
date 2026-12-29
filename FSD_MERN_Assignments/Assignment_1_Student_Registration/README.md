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
