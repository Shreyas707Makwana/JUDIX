# 🚀 Judix Assignment – Full-Stack Task Management

Production-ready web app with JWT authentication, a protected dashboard, and end‑to‑end task CRUD. Built for scalability and deployed to the cloud.

---

## 🌐 Live Demo

- **Frontend (Vercel):** https://judix-assignement.vercel.app/  
- **Backend (Render):** https://judix-assignement.onrender.com



---

## 🧰 Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt

### Deployment
- Frontend: Vercel  
- Backend: Render  
- Database: MongoDB Atlas  

---

## ✨ Features

### 🔐 Authentication
- User registration & login
- JWT-based authentication
- Secure password hashing (bcrypt)
- Logout
- Protected routes (dashboard requires login)

### 📋 Dashboard (Task Management)
- Create tasks
- View tasks
- Update status (pending/done)
- Delete tasks
- Search tasks
- User-specific isolation

### 🛡️ Security
- Password hashing
- JWT verification middleware
- Protected API routes
- Proper CORS configuration
- Environment variables for secrets (never commit .env)

---

## 🏗️ Project Structure

judix-assignment/

├── frontend/ (React + Vite)

└── backend/ (Node + Express)

---

### Backend Structure

backend/

├── src/
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ └── config/
├── server.js
└── package.json


---

## 🔌 API Documentation

### 🔐 Auth Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### 📋 Task Routes (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

### 🔑 Authorization Header
Use the following header for protected endpoints:

Authorization: Bearer <JWT_TOKEN>


---

## 🧪 Postman Usage

1. Call `/api/auth/login` to get a JWT token.
2. In Postman, add header: `Authorization: Bearer <token>`.
3. Use task APIs normally.

(You may also export and attach a Postman collection if required.)

---

## 🛠️ Local Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/<your-username>/judix-assignment.git
cd judix-assignment
```
### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

### Environment (.env)
Copy `backend/.env.example` to `backend/.env` and fill values:

```bash
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
ALLOWED_ORIGINS=http://localhost:5173
```
### Run backend:
```bash
npm run dev
```

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
```
### Environment (.env)
Copy `frontend/.env.example` to `frontend/.env` and set:

```bash
VITE_API_URL=http://localhost:5000/api
```
### Run frontend:
```bash
npm run dev
```
---
## 📈 Scalability & Production Architecture

### Backend Scalability

- Layered architecture (routes, controllers, models, middleware)
- Stateless JWT-based authentication
- Can be horizontally scaled behind a load balancer
- MongoDB indexes for performance optimization
- Can be extended with:
  - Redis caching
  - Queue systems (BullMQ / RabbitMQ)
  - API rate limiting
  - Microservices separation (Auth, Tasks, Users)

### Frontend Scalability

- Component-based architecture
- Centralized API service layer
- Can be extended with:
  - Global state management (Redux / Zustand)
  - Code splitting & lazy loading
  - Role-based routing
  - Migration to Next.js for SSR if needed

### DevOps & Infrastructure

- Environment-based configuration
- CI/CD pipelines (GitHub Actions)
- CDN (Vercel)
- Docker containerization (future-ready)

### Security & Secrets

- `.env` files are ignored by git via `.gitignore`.
- Share configurations using `*.env.example` files only.
- Rotate `JWT_SECRET` on compromise; prefer long, random values.
- Scope CORS via `ALLOWED_ORIGINS`.


--

## 👨‍💻 Maintainer

**Shreyas Makwana**  
IIIT Vadodara  
Full‑Stack Developer





