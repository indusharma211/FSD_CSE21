# Assignment 3 - Basic GraphQL API using Express

## Objective

Create a basic GraphQL API and execute queries to retrieve student information.

## Features

- GraphQL endpoint at `/graphql` with GraphiQL enabled in development.
- `hello` query returning a welcome message.
- `students` query returning the complete in-memory student list.
- `student(id: ID!)` query returning a single student.
- `addStudent(name: String!, course: String!)` mutation extension that appends a new student.

## Project structure

```text
Assignment_3_GraphQL_API/
  server.js
  data/
    students.js
  schema/
    schema.js
  resolvers/
    studentResolvers.js
  queries.graphql
  tests/
    graphql.test.js
  package.json
```

## Packages

```bash
npm install express@4 graphql@15 express-graphql@0.12
```

The pinned major versions are used to match the classroom example and avoid compatibility issues between `express-graphql` and newer GraphQL releases.
