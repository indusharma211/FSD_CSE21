const students = require('../data/students');

const root = {
  hello: () => 'Welcome to GraphQL API',
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id),
  addStudent: ({ name, course }) => {
    const student = {
      id: String(students.length + 1),
      name,
      course
    };
    students.push(student);
    return student;
  }
};

module.exports = root;
