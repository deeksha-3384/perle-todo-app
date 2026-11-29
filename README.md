# Perle: Full-Stack To-Do App

A luxury, pearl-themed to-do web application built with the MERN stack. Tasks are stored in MongoDB, so they persist across refreshes and sessions.

**Live demo:** [add link after deployment]
**API:** [add link after deployment]

## Features

- Add, edit, delete and complete tasks
- Filter by All, Active and Completed
- Persistent storage in MongoDB Atlas
- Instant updates without page reloads
- Loading, empty, validation and error states
- Responsive on desktop, tablet and mobile
- Custom cursor, preloader and hover animations (respects reduced-motion settings)

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), HTML5, CSS3, JavaScript |
| Backend | Node.js, Express, RESTful API |
| Database | MongoDB Atlas with Mongoose |

## Project Structure

```
todo-app/
├── backend/
│   └── src/
│       ├── config/        MongoDB connection
│       ├── models/        Mongoose schema
│       ├── controllers/   Request handling
│       ├── routes/        URL to controller mapping
│       └── middleware/    Validation and error handling
└── frontend/
    └── src/
        ├── api/           All network calls
        ├── hooks/         useTasks (state + API), animation hooks
        ├── components/    Reusable UI components
        └── assets/        Images
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Edit a task's title |
| PATCH | `/api/tasks/:id/toggle` | Toggle completed/active |
| DELETE | `/api/tasks/:id` | Delete a task |

## Run Locally

**Prerequisites:** Node.js 20+ and a free MongoDB Atlas cluster.

1. Clone the repo and install dependencies:

   ```bash
   git clone <your-repo-url>
   cd perle-todo-app
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Create `backend/.env` (see `backend/.env.example`):

   ```env
   PORT=5000
   MONGODB_URI=your-mongodb-connection-string
   CLIENT_URL=http://localhost:5173
   ```

3. Create `frontend/.env` (see `frontend/.env.example`):

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the backend, then the frontend (in two terminals):

   ```bash
   cd backend && npm run dev
   cd frontend && npm run dev
   ```

5. Open http://localhost:5173

## Author

[Your Name]. Built as Task 03 of the IncodeVision virtual internship.