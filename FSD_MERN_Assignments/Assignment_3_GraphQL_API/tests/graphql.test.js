const test = require('node:test');
const assert = require('node:assert/strict');
const { graphql } = require('graphql');
const schema = require('../schema/schema');
const root = require('../resolvers/studentResolvers');

test('hello query returns the welcome message', async () => {
  const result = await graphql({ schema, source: '{ hello }', rootValue: root });

  assert.equal(result.errors, undefined);
  assert.equal(result.data.hello, 'Welcome to GraphQL API');
});

test('students query returns the in-memory students', async () => {
  const result = await graphql({
    schema,
    source: '{ students { id name course } }',
    rootValue: root
  });

  assert.equal(result.errors, undefined);
  assert.ok(result.data.students.length >= 2);

  const aarav = result.data.students.find((student) => student.id === '1');
  assert.deepEqual({ ...aarav }, { id: '1', name: 'Aarav', course: 'CSE' });
});

test('student query returns one student by id', async () => {
  const result = await graphql({
    schema,
    source: '{ student(id: "2") { id name course } }',
    rootValue: root
  });

  assert.equal(result.errors, undefined);
  assert.deepEqual({ ...result.data.student }, { id: '2', name: 'Diya', course: 'IT' });
});

test('addStudent mutation appends a new student', async () => {
  const mutation = await graphql({
    schema,
    source: 'mutation { addStudent(name: "Kabir", course: "ECE") { id name course } }',
    rootValue: root
  });

  assert.equal(mutation.errors, undefined);
  assert.equal(mutation.data.addStudent.name, 'Kabir');
  assert.equal(mutation.data.addStudent.course, 'ECE');

  const query = await graphql({
    schema,
    source: '{ students { id name course } }',
    rootValue: root
  });

  assert.ok(query.data.students.some((student) => student.name === 'Kabir'));
});
