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

## Run the server

```bash
npm install
npm start
```

Open <http://localhost:4000/graphql> in a browser to use GraphiQL.

## Example queries

```graphql
{ hello }
```

```graphql
{
  students {
    id
    name
    course
  }
}
```

```graphql
{
  student(id: "1") {
    name
    course
  }
}
```

## Mutation extension

The optional extension adds a student to the in-memory array:

```graphql
mutation {
  addStudent(name: "Kabir", course: "ECE") {
    id
    name
    course
  }
}
```

The full collection of example operations is available in [`queries.graphql`](./queries.graphql).

## Tests

```bash
npm test
```

The test suite uses Node's built-in test runner and executes GraphQL queries directly against the schema and resolvers, so MongoDB does not need to be running.
