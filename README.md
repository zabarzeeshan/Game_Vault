# Gaming Management Website

A full-stack Node.js gaming management website built with Express, MongoDB, and Socket.io. This project includes user registration and login, admin game management, game reviews, feedback submission, chat support, and a clean public-facing UI.

## Features

- User authentication with session management
- User registration, login, logout, and profile updates
- Admin-only game management: create, update, delete games
- Game browsing with detail pages and reviews
- Add reviews and ratings for games
- Feedback submission and admin feedback management
- File upload support for user profile images and game images
- Real-time chat powered by Socket.io
- Static front-end pages served from `public/`

## Technology stack

- Node.js
- Express
- MongoDB / Mongoose
- Express sessions + connect-mongo
- Socket.io
- Multer
- Express-validator
- Bootstrap and jQuery for frontend assets

## Getting started

### Prerequisites

- Node.js 18+ installed
- npm available
- MongoDB running locally or accessible remotely

### Install dependencies

```powershell
npm install
```

### Environment variables

Create a `.env` file in the project root if you want to override defaults:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/gaming_management
SESSION_SECRET=your_session_secret_key
```

If you do not provide a `.env` file, the app uses these defaults:

- `PORT`: `3000`
- `MONGODB_URI`: `mongodb://localhost:27017/gaming_management`
- `SESSION_SECRET`: `your_session_secret_key`

### Run the app

Start the server:

```powershell
npm start
```

For development with automatic restart:

```powershell
npm run dev
```

Open the website in your browser:

```text
http://localhost:3000
```

## Project structure

- `server.js` - main Express application and Socket.io setup
- `package.json` - project scripts and dependencies
- `routes/` - Express route definitions
- `controllers/` - controller logic for users, games, and feedback
- `models/` - Mongoose models
- `middlewares/` - authentication middleware
- `public/` - static frontend HTML, CSS, and JS assets

## API routes

### Authentication and user

- `POST /users/register` - register new user
- `POST /users/login` - login user
- `POST /users/logout` - logout
- `GET /users/me` - get current authenticated user
- `GET /users/profile/:id` - get user profile
- `PUT /users/profile` - update profile and upload profile image

### Games

- `GET /games` - list all games
- `GET /games/:id` - get game details and reviews
- `POST /games` - create a new game (admin only)
- `PUT /games/:id` - update a game (admin only)
- `DELETE /games/:id` - delete a game (admin only)
- `POST /games/:id/reviews` - add a review to a game

### Feedback

- `POST /api/feedback` - submit feedback
- `GET /api/feedback` - list all feedback (admin only)
- `GET /api/feedback/:id` - get a feedback entry (admin only)
- `DELETE /api/feedback/:id` - delete feedback (admin only)

## Notes

- The app uses session-based authentication stored in MongoDB via `connect-mongo`.
- Uploads are saved under `public/uploads/profiles` and `public/uploads/games`.
- Admin routes are protected by the `role` field on the session user.

## Troubleshooting

- If the app fails to connect to the database, ensure MongoDB is running and `MONGODB_URI` is correct.
- If static pages do not load, confirm the server is running and the browser is visiting the correct port.

---

Enjoy exploring the gaming management website! Feel free to add seed data, admin accounts, or extend the UI further.
