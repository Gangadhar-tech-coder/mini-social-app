# 🌟 Mini Social Post Application

A full-stack social media application where users can create accounts, share posts (text/images), like, and comment on posts. Built with React, Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [MongoDB Atlas Setup](#mongodb-atlas-setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)

## ✨ Features

- 🔐 **User Authentication** - Secure signup/login with JWT
- 📝 **Create Posts** - Share text, images, or both
- ❤️ **Like Posts** - Like/unlike posts with instant UI updates
- 💬 **Comments** - Add comments to posts
- 📱 **Responsive Design** - Works on all devices
- 📄 **Pagination** - Efficient post loading
- 🎨 **Modern UI** - Clean, user-friendly interface

## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Axios
- Pure CSS (no frameworks)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Bcrypt (Password Hashing)

### Database
- MongoDB Atlas

## 📁 Project Structure

```
mini-social-app/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   └── postController.js     # Post logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Post.js               # Post schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── postRoutes.js         # Post endpoints
│   ├── .env.example
│   ├── server.js                 # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   └── PostCard.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Feed.jsx
│   │   ├── services/
│   │   │   └── api.js            # API calls
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn**
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Git** (optional)

## 🚀 Local Setup

### 1. Clone or Download the Project

```bash
# If you have the ZIP file, extract it
# Or clone from repository
git clone <repository-url>
cd mini-social-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file with your MongoDB credentials and JWT secret
# (See Environment Variables section below)
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd ../frontend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file with your backend URL
# For local development: VITE_API_URL=http://localhost:5000/api
```

## 🗄️ MongoDB Atlas Setup

### Step 1: Create a MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Verify your email

### Step 2: Create a Cluster

1. Click **"Build a Database"**
2. Choose **FREE** tier (M0 Sandbox)
3. Select your preferred **Cloud Provider** and **Region**
4. Click **"Create Cluster"** (takes 3-5 minutes)

### Step 3: Create Database User

1. Click **"Database Access"** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter username and password (save these!)
5. Set user privileges to **"Read and write to any database"**
6. Click **"Add User"**

### Step 4: Whitelist IP Address

1. Click **"Network Access"** in the left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP address for security
4. Click **"Confirm"**

### Step 5: Get Connection String

1. Click **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string
5. It will look like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### Step 6: Update Connection String

1. Replace `<username>` with your database username
2. Replace `<password>` with your database password
3. Add database name: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/mini-social-db?retryWrites=true&w=majority`
4. Paste this in your backend `.env` file

## 🔑 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` directory:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mini-social-db?retryWrites=true&w=majority

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_12345

# Server Port
PORT=5000

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Generate JWT Secret:**
```bash
# In terminal, run:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend (.env)

Create a `.env` file in the `frontend` directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

## ▶️ Running the Application

### Start Backend Server

```bash
# From backend directory
cd backend
npm run dev

# You should see:
# ✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
# 🚀 Server running on port 5000
```

### Start Frontend Development Server

```bash
# From frontend directory (new terminal)
cd frontend
npm run dev

# You should see:
# VITE ready in xxx ms
# ➜  Local:   http://localhost:5173/
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 🌐 Deployment

### Deploy Backend to Render

1. **Create Render Account**
   - Go to [Render](https://render.com)
   - Sign up with GitHub

2. **Create Web Service**
   - Click **"New"** → **"Web Service"**
   - Connect your GitHub repository
   - Configure:
     - **Name:** mini-social-backend
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Instance Type:** Free

3. **Add Environment Variables**
   - Click **"Environment"**
   - Add all variables from your `.env` file:
     - `MONGODB_URI`
     - `JWT_SECRET`
     - `FRONTEND_URL` (your Vercel URL after deploying frontend)

4. **Deploy**
   - Click **"Create Web Service"**
   - Wait for deployment to complete
   - Copy your backend URL (e.g., `https://mini-social-backend.onrender.com`)

### Deploy Frontend to Vercel

1. **Create Vercel Account**
   - Go to [Vercel](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click **"Add New"** → **"Project"**
   - Import your GitHub repository
   - Set **Root Directory** to `frontend`

3. **Configure Build Settings**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. **Add Environment Variables**
   - Add `VITE_API_URL` with your Render backend URL:
     ```
     VITE_API_URL=https://mini-social-backend.onrender.com/api
     ```

5. **Deploy**
   - Click **"Deploy"**
   - Wait for deployment to complete
   - Copy your frontend URL

6. **Update Backend CORS**
   - Go back to Render
   - Update `FRONTEND_URL` environment variable with your Vercel URL
   - Redeploy backend

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new user

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "user_id",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "jwt_token"
  }
}
```

#### POST /api/auth/login
Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Post Endpoints

#### GET /api/posts
Get all posts (with pagination)

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

#### POST /api/posts
Create a new post (Protected)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "text": "Hello world!",
  "image": "base64_string_or_url"
}
```

#### PUT /api/posts/:id/like
Like/unlike a post (Protected)

**Headers:**
```
Authorization: Bearer <token>
```

#### POST /api/posts/:id/comment
Add comment to post (Protected)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "text": "Nice post!"
}
```

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct
- Ensure all environment variables are set
- Check if port 5000 is available

### Frontend won't connect to backend
- Verify `VITE_API_URL` in frontend `.env`
- Check if backend is running
- Check browser console for CORS errors

### MongoDB connection failed
- Verify connection string format
- Check if IP address is whitelisted in MongoDB Atlas
- Ensure database user credentials are correct

## 📝 Notes

- **Image Upload:** Currently uses base64 encoding (max 5MB)
- **Security:** JWT tokens expire in 30 days
- **Database:** Uses only 2 collections (Users and Posts)
- **Validation:** All inputs are validated on both client and server

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as an internship assignment demonstrating full-stack development skills.

---

**Happy Coding! 🚀**
