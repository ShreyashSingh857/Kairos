# Kairos Setup

Kairos now uses a custom Express + MongoDB backend. The frontend talks to `http://localhost:5000/api` by default.

## What changed

- Auth now uses JWT in `localStorage`.
- MongoDB stores users, subjects, projects, tasks, vitality data, institutions, and resources.
- File uploads use MongoDB GridFS.

## What you need to do

1. Create a MongoDB Atlas free-tier cluster.
1. Create a database user and allow your IP in Network Access.
1. Copy [server/.env.example](server/.env.example) to `server/.env` and fill in values.
1. Copy [.env.example](.env.example) to `.env` and set the frontend values.
1. Run `npm install` in the repo root.
1. Run `npm install` in `server/`.
1. Start the backend from `server/`.
1. Start the frontend from the repo root.

## Backend env

- `MONGODB_URI` should be your Atlas connection string.
- `JWT_SECRET` can be any long random string.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_CALLBACK_URL` are required for Google login.
- `GOOGLE_CLIENT_SECRET` must be the Google OAuth client secret from Google Cloud, not the JWT secret.
- `CLIENT_URL` should point to your Vite app, usually `http://localhost:5173`.

## Testing

1. Open the frontend and sign up with email/password.
1. Log out and log back in.
1. Test Google OAuth after configuring the Google console callback URL.
1. Create a subject, project, task, diet entry, and exercise log.
1. Upload an avatar and a resource file.
1. Open MongoDB Atlas and confirm documents appear in the expected collections.

## MongoDB tools

You do not need MongoDB installed locally if you use Atlas. If you want local tooling, install MongoDB Compass to inspect collections visually.

If you prefer a local MongoDB server instead of Atlas, install MongoDB Community Server and run the service before starting Kairos.
