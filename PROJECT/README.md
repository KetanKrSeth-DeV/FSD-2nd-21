# StudyLane

StudyLane is a MERN workspace for organizing courses, assignments and upcoming deadlines. It includes a dashboard, assignment management, a course directory and a monthly calendar.

**Live site** [https://studylane-mern.vercel.app](https://studylane-mern.vercel.app)

## Features

- Track open and completed assignments with course, priority, due date and notes.
- Search assignments and filter by course or completion status.
- Manage courses and choose a color for each one.
- Browse a monthly calendar and inspect the assignments due on a selected day.
- View weekly completion and course workload on the dashboard.

## Structure

- `client/` contains the React and Vite interface.
- `server/` contains the Express API and MongoDB models.
- `api/` exposes the API to Vercel.
- `server/test/` contains automated API tests.

## Local development

Install Node.js 20 or newer and npm. From this directory, run `npm install`, then `npm run dev`. Open the Vite URL printed in the terminal. The API listens on port 5000 by default.

Without a MongoDB connection the API supplies sample data and the interface saves demo changes in the current browser. Demo workspaces are independent on each device. Configure `MONGODB_URI` for shared, persistent MongoDB storage.

## Environment variables

Copy `.env.example` to `.env` in this directory and set the values described there. Never commit your `.env` file.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string, including the database name. Leave empty for the browser demo. |
| `SEED_DEMO_DATA` | Set to `false` to skip initial sample records in a new MongoDB database. |
| `PORT` | Local Express port, default `5000`. The Vite proxy targets port 5000. |

The MongoDB workspace is shared by everyone who can access the app. Use a dedicated database and avoid entering private information in a public deployment.

## Vercel deployment

Import this repository with the project root set to the directory containing this README. The included `vercel.json` builds the Vite client and routes application pages to the SPA. The `api/` directory provides the serverless Express entry point.

Set `MONGODB_URI` in the Vercel project environment variables for persistent shared storage. Optionally set `SEED_DEMO_DATA` to `false`. Redeploy after changing environment variables. Without a URI the site opens in browser-local demo mode.

For a CLI deployment, run `vercel link` and `vercel deploy --prod` from this directory.

For Git-based deployments, select `main` as the production branch. When importing the coursework repository, set the Vercel root directory to `PROJECT`. When importing the standalone StudyLane repository, use the repository root. Vercel reads the included build and output settings from `vercel.json`.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check the API process |
| GET | `/api/workspace` | Load courses, assignments and storage mode |
| POST | `/api/courses` | Create a course |
| PATCH, DELETE | `/api/courses/:id` | Update or remove a course |
| POST | `/api/assignments` | Create an assignment |
| PATCH, DELETE | `/api/assignments/:id` | Update or remove an assignment |

Course deletion is blocked while assignments reference that course. Assignment dates use `YYYY-MM-DD`.

## Verification

Run `npm test` for API and calendar calculation tests. Run `npm run build` to build the client.
