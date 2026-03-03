# KaiCampusHub

KaiCampusHub is a full-stack MERN application designed to manage campus clubs, events, and users.

## Tech Stack

- **Frontend**: React.js, Vite, React Router
- **Backend**: Node.js, Express.js, Mongoose, JSON Web Tokens (JWT)
- **Database**: MongoDB

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or MongoDB Atlas)

---

## 🚀 Initialization & Setup

Follow these steps to get your development environment running locally.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd KaiCampusHub
```

### 2. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

**Environment Variables:**
Create a `.env` file in the `backend` directory and add the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/kaihub
JWT_SECRET=your_jwt_secret_key
```
*(Make sure to replace `your_jwt_secret_key` with a secure random string and update the `MONGO_URI` if you are using an external database).*

**Run the Backend Server:**

```bash
node server.js
```
The server should start running at `http://localhost:5000`.

---

### 3. Frontend Setup

Open a new terminal window and navigate to the `frontend` directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

**Run the Frontend Application:**

```bash
npm run dev
```

The React frontend should now be running. Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite in the terminal).

---

## Features

- **User Authentication**: Secure login and registration using JWT and bcrypt.
- **Club Management**: Browse and view different campus clubs.
- **Event Registration**: Stay up to date with events hosted by various clubs.
- **Rate Limiting**: API is protected against brute-force attacks via `express-rate-limit`.

## Project Structure

```
KaiCampusHub/
│
├── backend/          # Node.js + Express backend
│   ├── config.js     # DB Configuration
│   ├── controllers/  # Route controllers (User, Club, Event)
│   ├── middleware/   # Custom middlewares (e.g., Auth)
│   ├── models/       # Mongoose Schemas
│   ├── routes/       # API Routes
│   └── server.js     # Backend entry point
│
└── frontend/         # React.js + Vite frontend
    ├── src/
    │   ├── components/ # Reusable UI components
    │   ├── pages/      # Page components (ClubsPage, RegisterPage, etc.)
    │   └── ...
    └── package.json
```

## License
MIT License
