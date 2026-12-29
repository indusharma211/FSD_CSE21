const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student {
    id: ID
    name: String
    course: String
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }
`);

module.exports = schema;
