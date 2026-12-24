import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createMemoryStore } from '../src/memory-store.js';

function makeApp() {
  const store = createMemoryStore();
  return createApp(async () => store);
}

test('workspace returns sample courses and assignments', async () => {
  const response = await request(makeApp()).get('/api/workspace').expect(200);
  assert.equal(response.body.courses.length, 4);
  assert.equal(response.body.assignments.length, 7);
  const ids = new Set(response.body.courses.map(c => c._id));
  assert.ok(response.body.assignments.every(a => ids.has(a.courseId)));
});

test('course creation, editing and duplicate codes', async () => {
  const app = makeApp();
  const created = await request(app).post('/api/courses').send({ code: 'phy 101', name: 'Physics', color: 'teal' }).expect(201);
  assert.equal(created.body.code, 'PHY 101');
  const updated = await request(app).patch('/api/courses/' + created.body._id).send({ name: 'Applied Physics' }).expect(200);
  assert.equal(updated.body.name, 'Applied Physics');
  await request(app).post('/api/courses').send({ code: 'PHY 101', name: 'Duplicate', color: 'blue' }).expect(409);
  await request(app).delete('/api/courses/' + created.body._id).expect(204);
});

test('assignments can be created, completed and deleted', async () => {
  const app = makeApp();
  const created = await request(app).post('/api/assignments').send({
    title: 'Lab report', courseId: 'course-web', dueDate: '2027-01-12', priority: 'High',
  }).expect(201);
  assert.equal(created.body.completed, false);
  const updated = await request(app).patch('/api/assignments/' + created.body._id).send({ completed: true }).expect(200);
  assert.equal(updated.body.completed, true);
  await request(app).delete('/api/assignments/' + created.body._id).expect(204);
  await request(app).delete('/api/assignments/' + created.body._id).expect(404);
});

test('rejects invalid dates and missing course references', async () => {
  const app = makeApp();
  const input = { title: 'Lab', courseId: 'course-web', dueDate: '2027-02-30', priority: 'Low' };
  await request(app).post('/api/assignments').send(input).expect(400);
  await request(app).post('/api/assignments').send({ ...input, dueDate: '2027-02-28', courseId: 'missing' }).expect(404);
});

test('a course with assignments cannot be deleted', async () => {
  await request(makeApp()).delete('/api/courses/course-web').expect(409);
});
