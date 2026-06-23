# NetDish Management Dashboard

A full-stack, production-ready restaurant dish management dashboard featuring a premium Netflix-inspired user interface, real-time synchronization, and comprehensive administrative tools.

## Features

- **🍔 Complete Dish Management**: CRUD capabilities for all menu items
- **⚡ Real-Time Sync**: Socket.io integration ensures all admin dashboards update instantly when changes occur (publishing, editing, deleting)
- **🎨 Premium UI**: Netflix-inspired dark mode, glassmorphism elements, and smooth Framer Motion animations
- **🔐 Secure Authentication**: JWT-based protected routing for administrators
- **📊 Analytics Dashboard**: Visual insights with Recharts (publication tracking, category distribution)
- **📱 Responsive Layout**: Fully optimized for mobile, tablet, and desktop

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, TailwindCSS (v4), Framer Motion, React Query, Recharts, Socket.IO Client, Axios, React Router.
- **Backend**: Node.js, Express, MongoDB Atlas, Mongoose, Socket.IO, JSON Web Tokens.

## Local Setup

### 1. Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or Atlas cluster)

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_cluster_uri_here
JWT_SECRET=supersecretjwtkey_12345
JWT_EXPIRE=30d
NODE_ENV=development
```

Run the seed script to populate initial sample data:
```bash
node seed/seed.js
```

Start the backend development server:
```bash
npm run dev
# OR
node server.js
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Generate `.env` in `frontend/` directory (optional if backend uses port 5000):
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend Vite application:
```bash
npm run dev
```

### 4. Admin Access
- **URL**: `http://localhost:5173`
- **Email**: `admin@test.com`
- **Password**: `admin123`

## Deployment Guidelines

### Backend (Render / Railway / Heroku)
1. Set up a Web Service
2. Set Build Command: `npm install`
3. Set Start Command: `node server.js`
4. Add all environment variables (PORT, MONGODB_URI, JWT_SECRET, etc.)

### Frontend (Vercel / Netlify)
1. Connect your GitHub repository to Vercel/Netlify.
2. Root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Environment Variables:
   `VITE_API_URL` => *URL of your deployed backend*
6. Add routing rewrite rule for SPA:
   *For Vercel (vercel.json)*:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
