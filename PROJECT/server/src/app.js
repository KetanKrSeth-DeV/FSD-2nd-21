import express from 'express';
import { createStoreProvider } from './store.js';
import { createId } from './utils.js';
import { InputError, validateCourse, validateAssignment } from './validation.js';

export function createApp(getStore = createStoreProvider()) {
  const app = express();
  const router = express.Router();
  app.use(express.json({ limit: '32kb' }));

  router.get('/health', (_req, res) => res.json({ status: 'ok' }));
  router.get('/workspace', async (_req, res) => {
    const store = await getStore();
    const [courses, assignments] = await Promise.all([store.list('courses'), store.list('assignments')]);
    res.json({ courses, assignments });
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
