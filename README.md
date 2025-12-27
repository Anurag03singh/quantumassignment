# Quantum Authentication System

A full-stack login and registration system built with React.js and Node.js, featuring MongoDB integration and JWT authentication.

## Features

- User Registration with Name, Date of Birth, Email, and Password
- User Login with Email and Password
- JWT Token-based Authentication
- Protected Routes (Dashboard accessible only after login)
- LocalStorage for persisting user data and tokens
- Beautiful, modern UI design
- Responsive design for mobile and desktop

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Tokens)
- bcryptjs for password hashing
- CORS for cross-origin requests

### Frontend
- React.js
- React Router DOM
- Axios for API calls
- Context API for state management

## Project Structure

```
Quantum/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── .env (create this file)
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── ProtectedRoute.js
│   │   │   ├── Auth.css
│   │   │   └── Dashboard.css
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following content:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quantum_auth
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Make sure MongoDB is running on your system.

5. Start the backend server:
```bash
npm start
```
Or for development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Register User
- **URL:** `POST /api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "dateOfBirth": "1990-01-15",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "john@example.com"
  }
}
```

### Login User
- **URL:** `POST /api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "dateOfBirth": "1990-01-15T00:00:00.000Z",
    "email": "john@example.com"
  }
}
```

## User Flow

1. User visits the application and is redirected to the login page
2. User can either:
   - Register a new account (Name, Date of Birth, Email, Password)
   - Login with existing credentials
3. Upon successful registration/login:
   - JWT token and user data are stored in localStorage
   - User is redirected to the protected Dashboard page
4. Dashboard displays:
   - User information (Name, Email, Date of Birth)
   - A static data table with product inventory
5. User can logout, which clears localStorage and redirects to login

## Security Features

- Passwords are hashed using bcryptjs before storing in MongoDB
- JWT tokens are used for authentication
- Protected routes prevent unauthorized access
- CORS enabled for cross-origin requests

## Notes

- Make sure MongoDB is running before starting the backend server
- Update the JWT_SECRET in the `.env` file for production use
- The frontend expects the backend to run on `http://localhost:5000`
- All user data and tokens are stored in browser localStorage

