import express from 'express';
import { createStoreProvider } from './store.js';
import { createId } from './utils.js';
import { InputError, validateCourse, validateAssignment } from './validation.js';

export function createApp(getStore = createStoreProvider(), storageMode = process.env.MONGODB_URI ? 'mongodb' : 'demo') {
  const app = express();
  const router = express.Router();
  app.use(express.json({ limit: '32kb' }));

  router.get('/health', (_req, res) => res.json({ status: 'ok' }));
  router.get('/workspace', async (_req, res) => {
    const store = await getStore();
    const [courses, assignments] = await Promise.all([store.list('courses'), store.list('assignments')]);
    res.json({ courses, assignments, storageMode });
  });

  async function checkCourseCode(store, code, exceptId) {
    const courses = await store.list('courses');
    if (courses.some(course => course.code === code && course._id !== exceptId)) {
      throw new InputError('A course with this code already exists.', 409);
    }
  }

  router.post('/courses', async (req, res) => {
    const input = validateCourse(req.body || {});
    const store = await getStore();
    await checkCourseCode(store, input.code);
    res.status(201).json(await store.insert('courses', { _id: createId(), ...input }));
  });

  router.patch('/courses/:id', async (req, res) => {
    const store = await getStore();
    const current = await store.find('courses', req.params.id);
    if (!current) throw new InputError('Course not found.', 404);
    const input = validateCourse({ ...current, ...req.body });
    await checkCourseCode(store, input.code, current._id);
    res.json(await store.update('courses', current._id, input));
  });

  router.delete('/courses/:id', async (req, res) => {
    const store = await getStore();
    const current = await store.find('courses', req.params.id);
    if (!current) throw new InputError('Course not found.', 404);
    const assignments = await store.list('assignments');
    if (assignments.some(item => item.courseId === current._id)) {
      throw new InputError('Move or delete this course’s assignments first.', 409);
    }
    await store.remove('courses', current._id);
    res.status(204).end();
  });

  async function checkAssignmentCourse(store, courseId) {
    if (!await store.find('courses', courseId)) throw new InputError('Course not found.', 404);
  }

  router.post('/assignments', async (req, res) => {
    const input = validateAssignment({ completed: false, notes: '', ...req.body });
    const store = await getStore();
    await checkAssignmentCourse(store, input.courseId);
    res.status(201).json(await store.insert('assignments', { _id: createId(), ...input }));
  });

  router.patch('/assignments/:id', async (req, res) => {
    const store = await getStore();
    const current = await store.find('assignments', req.params.id);
    if (!current) throw new InputError('Assignment not found.', 404);
    const input = validateAssignment({ ...current, ...req.body });
    await checkAssignmentCourse(store, input.courseId);
    res.json(await store.update('assignments', current._id, input));
  });

  router.delete('/assignments/:id', async (req, res) => {
    const store = await getStore();
    if (!await store.remove('assignments', req.params.id)) throw new InputError('Assignment not found.', 404);
    res.status(204).end();
  });

  app.use('/api', router);
  app.use('/', router);
  app.use((_req, res) => res.status(404).json({ error: 'Endpoint not found.' }));
  app.use((error, _req, res, _next) => {
    const status = error.status || 500;
    res.status(status).json({ error: status >= 500 ? 'The workspace could not be loaded.' : error.message });
  });
  return app;
}
