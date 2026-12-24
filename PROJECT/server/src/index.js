import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true });
const { createApp } = await import('./app.js');
const port = Number(process.env.PORT || 5000);
createApp().listen(port, () => console.log(`StudyLane API listening on http://localhost:${port}`));
