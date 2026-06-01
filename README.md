# Immigration Office Management System

A fully dynamic, full-stack web application for immigration office operations.

## Features

- 🔐 User Authentication & Authorization
- 📝 Application Management System
- 📄 Document Upload & Storage
- 📅 Appointment Scheduling
- 💳 Payment Processing
- 📊 Admin Dashboard
- 🔔 Email Notifications
- 🌍 Multi-language Support
- 📱 Responsive Design

## Tech Stack

### Frontend
- React 18+ with TypeScript
- Tailwind CSS for styling
- Redux for state management
- Axios for API calls
- React Router for navigation

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads

### Database
- MongoDB (NoSQL)
- Redis (Caching)

## Project Structure

```
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── styles/
│   │   └── App.tsx
│   └── package.json
│
├── backend/                  # Node.js/Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml        # Docker configuration
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (local or Atlas)
- Git

### Installation

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## API Documentation

See `backend/API_DOCS.md` for detailed endpoint documentation.

## Environment Variables

Create `.env` files in both frontend and backend directories. See `.env.example` files for reference.

## Contributing

Please read CONTRIBUTING.md for details on our code of conduct and the process for submitting pull requests.

## License

MIT License - see LICENSE file for details
