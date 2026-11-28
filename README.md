# User Auth (Express + bcrypt)

A small authentication demo: an Express API with bcrypt password hashing and a vanilla HTML/CSS/JS frontend.

**Live demo:** <https://user-auth-seven-tau.vercel.app>

## Features

- Login and register forms with a smooth switch animation
- Passwords hashed with bcrypt before storage
- Inline feedback messages for success and error states
- Single-page frontend served by the same Express app

## Tech stack

- Node.js
- Express 4
- bcryptjs
- Vanilla HTML, CSS, and JavaScript

## Run locally

```bash
npm install
npm start
```

Then open <http://localhost:3000>.

## API

| Method | Path                 | Description                        |
| ------ | -------------------- | ---------------------------------- |
| GET    | `/api/auth`          | Health check                       |
| POST   | `/api/auth/register` | Create an account                  |
| POST   | `/api/auth/login`    | Verify an email and password       |

Request body for both POST routes:

```json
{ "email": "demo@example.com", "password": "secret123" }
```

## Project structure

```
server.js           Express app, static files, and root route
routes/auth.js      Register and login handlers
public/index.html   Login and register forms
public/styles.css   Styles
public/js/main.js   Form switching and API calls
```

## Limitations

- Accounts are stored in memory, so they disappear when the server restarts or the serverless function goes cold.
- There are no sessions, cookies, tokens, rate limiting, or database persistence.
- This is a learning demo, not a production authentication service.
