const students = require('../data/students');

const root = {
  hello: () => 'Welcome to GraphQL API',
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id)
};

module.exports = root;
