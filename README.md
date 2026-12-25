# EyeROV Equipment Tracker

A full-stack equipment management application built as part of the
EyeROV assignment. It allows authenticated users to manage equipment
records and see changes synchronized across connected browser sessions
in real time.

## Features

-   **User authentication**
    -   User registration and login
    -   JWT-based authentication stored in HTTP-only cookies
    -   Protected equipment API routes
    -   Logout functionality
-   **Equipment management (CRUD)**
    -   Create equipment records
    -   View the equipment list
    -   Update equipment details and status
    -   Delete equipment records
-   **Dashboard**
    -   Total equipment count
    -   Counts for Available, In Use, and Maintenance
    -   Search by equipment name or type
    -   Filter equipment by status
-   **Real-time updates**
    -   Socket.IO broadcasts equipment creation, update, and deletion
        events
    -   Connected browser sessions receive changes without refreshing
    -   Connection status is shown in the frontend
-   **Responsive frontend**
    -   React UI styled with Tailwind CSS

## Technology Stack

  Area                      Technology
  ------------------------- --------------------------------------------------
  Frontend                  React, Vite, Tailwind CSS
  Backend                   Node.js, Express.js
  Database                  MongoDB, Mongoose
  Authentication            JSON Web Tokens (JWT), HTTP-only cookies, bcrypt
  Real-time communication   Socket.IO
  HTTP client               Axios
  Routing                   React Router
  Version control           Git, GitHub

## Project Structure

``` text
eyerov-equipment-tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── sockets/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── ...
│   ├── .env.example
│   └── package.json
└── README.md
```

> Folder names may differ slightly depending on the final repository
> structure. Keep import paths consistent with the actual capitalization
> of folders and files.

## Getting Started

### Prerequisites

-   Node.js (LTS recommended)
-   npm
-   MongoDB Atlas account or a local MongoDB instance
-   Git

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd eyerov-equipment-tracker
```

### 2. Configure the backend

``` bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

``` env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_jwt_secret
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Use the variable names expected by your backend code. Do not commit the
real `.env` file or expose database credentials or JWT secrets.

Start the backend:

``` bash
npm run dev
```

The API should be available at `http://localhost:5000`.

### 3. Configure the frontend

Open another terminal:

``` bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

``` env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

``` bash
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`.


## API Overview

The backend exposes the following routes. The exact response shape is
defined by the implementation.

### Authentication

Base path: `/api/user` (or the authentication mount path configured in
`server.js`).

  -----------------------------------------------------------------------
  Method            Endpoint          Purpose           Authentication
  ----------------- ----------------- ----------------- -----------------
  POST              `/register`       Register a user   No

  POST              `/login`          Log in            No

  POST              `/logout`         Clear the         Depends on
                                      authentication    implementation
                                      cookie            

  GET               `/me`             Get the currently Yes
                                      authenticated     
                                      user              
  -----------------------------------------------------------------------

### Equipment

Base path: `/api/equipment`.

  Method   Endpoint   Purpose                      Authentication
  -------- ---------- ---------------------------- ----------------
  GET      `/`        Retrieve equipment records   Yes
  POST     `/`        Create an equipment record   Yes
  PUT      `/:id`     Update an equipment record   Yes
  DELETE   `/:id`     Delete an equipment record   Yes

Equipment records contain:

-   `name` --- equipment name
-   `type` --- equipment type
-   `status` --- `Available`, `In Use`, or `Maintenance`

## Real-Time Events

The frontend connects to the backend using Socket.IO. After a successful
equipment database operation, the backend emits an event to connected
clients.

  Event                 When it is emitted
  --------------------- -----------------------------------------
  `equipment:created`   A new equipment record is created
  `equipment:updated`   An existing equipment record is updated
  `equipment:deleted`   An equipment record is deleted

Connected clients update their equipment list when these events are
received, avoiding a manual page refresh.



------------------------------------------------------------------------

Developed as a full-stack equipment management application for the
EyeROV assignment.
