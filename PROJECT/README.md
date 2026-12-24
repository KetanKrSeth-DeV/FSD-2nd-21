# StudyLane

StudyLane is a MERN workspace for organizing courses, assignments and upcoming deadlines. It includes a dashboard, assignment management, a course directory and a monthly calendar.

## Structure

- `client/` contains the React and Vite interface.
- `server/` contains the Express API and MongoDB models.
- `api/` exposes the API to Vercel.

## Local development

Install Node.js 20 or newer and npm. From this directory, run `npm install`, then `npm run dev`. Open the Vite URL printed in the terminal. The API listens on port 5000 by default.

Without a MongoDB connection the API uses sample data in memory. Changes in this mode last until the server restarts. Configure `MONGODB_URI` for persistent storage.

## Environment variables

Copy `.env.example` to `.env` in this directory and set the values described there. Never commit your `.env` file.

## Verification

Run `npm test` for API tests and `npm run build` to build the client.
