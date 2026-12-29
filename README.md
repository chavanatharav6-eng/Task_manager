# Full Stack Task Management System

A CRUD task manager built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features
- Create, view, edit and delete tasks
- Mark tasks as done
- REST API with validation, data stored in MongoDB

## Run locally
Needs Node.js 20+ and MongoDB (local or a free Atlas cluster).

```bash
# Terminal 1
cd server
npm install
cp .env.example .env   # set MONGO_URI
npm start

# Terminal 2
cd client
npm install
npm run dev            # http://localhost:5173
```

## API
| Method | Route | Action |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
