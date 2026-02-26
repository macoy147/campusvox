# CampusVox Backend API

Backend REST API for CampusVox - A digital suggestion box for campus communities.

## Prerequisites

- Node.js 20 LTS or higher
- PostgreSQL 15 or higher
- Redis 7 or higher

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your configuration:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret
- `GEMINI_API_KEY`: Google Gemini API key
- `GROQ_API_KEY`: Groq API key

### 3. Set Up Database

Create the PostgreSQL database:

```bash
createdb campusvox
```

Run migrations:

```bash
psql -d campusvox -f migrations/001_initial_schema.sql
```

### 4. Start Redis

Make sure Redis is running:

```bash
redis-server
```

### 5. Run Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/v1/health` - Check API and service health

### Authentication
- `POST /api/v1/auth/google` - Authenticate with Google
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user

## Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files
│   ├── middleware/     # Express middleware
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   └── index.ts        # Entry point
├── migrations/         # Database migrations
└── package.json
```
