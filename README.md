# CampusVox 📢

A digital suggestion box for campus communities. Students and faculty can submit suggestions and reports, which are automatically categorized by AI and managed through an admin dashboard.

## 🎯 Features

### Mobile App (React Native + Expo)
- Gmail authentication
- Submit suggestions/reports
- Track submissions with unique codes
- Offline support with auto-sync
- Push notifications
- Anonymous submissions option

### Backend API (Node.js + TypeScript)
- RESTful API with JWT authentication
- AI-powered urgency classification (Gemini + Groq)
- MongoDB Atlas database
- Redis caching (optional)
- Real-time notifications

### Admin Dashboard (Coming Soon)
- View and manage all submissions
- Update submission status
- Respond to users
- Analytics and statistics

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account (free tier works)
- Expo Go app on your phone (for mobile testing)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

### Mobile Setup

```bash
cd mobile
npm install
cp .env.example .env
# Edit .env with your API URL
npm start
# Scan QR code with Expo Go
```

## 📚 Documentation

- **[START_HERE.md](START_HERE.md)** - Complete setup guide
- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Quick start (30 minutes)
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[PROJECT_STATUS.md](PROJECT_STATUS.md)** - Development progress

## 🛠️ Tech Stack

**Frontend:**
- React Native + Expo
- TypeScript
- React Navigation
- React Native Paper

**Backend:**
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- Redis (optional)
- Passport.js (Google OAuth)

**AI Services:**
- Google Gemini API (primary)
- Groq API (fallback)

## 📱 Project Structure

```
campusvox/
├── backend/          # Node.js API server
│   ├── src/
│   │   ├── config/   # Database, Redis, Passport config
│   │   ├── models/   # Mongoose models
│   │   ├── routes/   # API routes
│   │   ├── services/ # Business logic
│   │   ├── middleware/ # Auth middleware
│   │   └── utils/    # Helper functions
│   └── package.json
├── mobile/           # React Native app
│   ├── src/
│   │   ├── screens/  # App screens
│   │   ├── contexts/ # React contexts
│   │   ├── services/ # API services
│   │   └── theme/    # Theme configuration
│   └── package.json
└── .kiro/            # Project specifications
    └── specs/
        └── campus-vox/
            ├── requirements.md  # 21 detailed requirements
            ├── design.md        # Technical design
            └── tasks.md         # 215 implementation tasks
```

## 🔧 Configuration

### Backend Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# MongoDB Atlas
MONGODB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# AI Services
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

### Mobile Environment Variables

```env
API_URL=http://YOUR_IP_ADDRESS:3000/api/v1
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_ANDROID_CLIENT_ID=your_android_client_id
GOOGLE_IOS_CLIENT_ID=your_ios_client_id
```

## 🎓 Development Phases

- **Phase 1: Foundation** ✅ Complete
  - Backend setup with MongoDB Atlas
  - Mobile app with React Native + Expo
  - Authentication structure
  - Database models

- **Phase 2: Submission System** 🚧 In Progress
  - Submission form
  - AI urgency classification
  - Tracking code generation
  - Submission history

- **Phase 3-6:** Planned
  - Admin dashboard
  - Notifications
  - Advanced features
  - Testing & deployment

## 🤝 Contributing

This is a campus project. Contributions are welcome!

## 📄 License

MIT License

## 🆘 Support

For setup help, see the documentation files or check the issues section.

---

**Status:** Phase 1 Complete - Backend operational, mobile app ready for testing

**Built with ❤️ for campus communities**
