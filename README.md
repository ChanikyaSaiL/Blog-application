# VNR Blog

A full-stack blog application built with React (frontend) and Node.js/Express/MongoDB (backend).

## Project Structure

```
vnr-blog/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── assets/
│   ├── package.json
│   └── vite.config.js
└── server/          # Node.js backend
    ├── APIs/
    │   ├── adminApi.js
    │   ├── authorApi.js
    │   └── userApi.js
    ├── models/
    │   └── userAuthorModel.js
    ├── server.js
    └── package.json
```

## Tech Stack

### Frontend
- **React** 19.1.0
- **Vite** 7.0.0 (build tool)
- **ESLint** for code linting

### Backend
- **Node.js** with **Express** 5.1.0
- **MongoDB** with **Mongoose** 8.16.1
- **CORS** for cross-origin requests
- **dotenv** for environment variables

## Features

- User management (readers)
- Author management (content creators)
- Admin panel (management)
- RESTful API architecture
- MongoDB database integration

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the server directory with the following variables:
   ```
   PORT=4000
   DBURL=mongodb://localhost:27017/vnr-blog  # or your MongoDB connection string
   ```

4. Start the server:
   ```bash
   node server.js
   ```

The server will run on `http://localhost:4000` (or the port specified in .env).

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173` (default Vite port).

## API Endpoints

### User API (`/user-api`)
- `GET /users` - Get all users

### Author API (`/author-api`)
- (Endpoints to be implemented)

### Admin API (`/admin-api`)
- (Endpoints to be implemented)

## Database Model

### UserAuthor Schema
- `role`: String (required) - "user", "author", or "admin"
- `firstName`: String (required)
- `lastName`: String (required)
- `email`: String (required)
- `profileImageUrl`: String (optional)
- `isActive`: Boolean (default: true)

## Development

### Running Tests
- Backend: No tests configured yet
- Frontend: No tests configured yet

### Building for Production
```bash
# Frontend
cd client
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC License

## Author

chanikya