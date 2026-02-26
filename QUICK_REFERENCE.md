# CampusVox Quick Reference

## 🚀 Quick Commands

### Start Everything
```bash
# Windows
.\start-campusvox.ps1

# Mac/Linux
./start-campusvox.sh
```

### Start Individually

**Backend:**
```bash
cd backend
npm run dev
```

**Mobile:**
```bash
cd mobile
npm start
```

## 📁 Project Structure

```
CampusVox/
│
├── 📱 mobile/                    # React Native + Expo app
│   ├── src/
│   │   ├── screens/             # LoadingScreen, LoginScreen
│   │   ├── contexts/            # AuthContext
│   │   ├── hooks/               # useConnectivity
│   │   ├── services/            # authService, API calls
│   │   ├── config/              # API configuration
│   │   └── theme/               # Light/dark themes
│   ├── assets/                  # Logo, images
│   ├── App.tsx                  # Root component
│   ├── package.json             # Dependencies
│   └── .env                     # Configuration (create from .env.example)
│
├── 🔧 backend/                   # Node.js + TypeScript API
│   ├── src/
│   │   ├── routes/              # authRoutes
│   │   ├── services/            # userService
│   │   ├── middleware/          # auth middleware
│   │   ├── config/              # database, redis, passport
│   │   ├── utils/               # jwt, trackingCode
│   │   └── index.ts             # Server entry point
│   ├── migrations/              # Database schema
│   ├── package.json             # Dependencies
│   └── .env                     # Configuration (create from .env.example)
│
├── 📚 Documentation/
│   ├── README.md                # Project overview
│   ├── GETTING_STARTED.md       # 30-min quick start
│   ├── SETUP_GUIDE.md           # Detailed setup
│   ├── MOBILE_SETUP_GUIDE.md    # Mobile-specific
│   ├── ARCHITECTURE.md          # System architecture
│   ├── PROJECT_STATUS.md        # Progress tracking
│   └── IMPLEMENTATION_COMPLETE.md # Phase 1 summary
│
└── 📋 Specifications/
    └── .kiro/specs/campus-vox/
        ├── requirements.md      # 21 requirements
        ├── design.md            # Technical design
        └── tasks.md             # 215 tasks
```

## 🔑 Environment Variables

### Backend (.env)
```env
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/campusvox

# JWT
JWT_SECRET=your_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# AI Services
GEMINI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key

# Firebase
FCM_SERVER_KEY=your_fcm_key
```

### Mobile (.env)
```env
# Backend API (use your computer's IP, not localhost!)
API_URL=http://192.168.1.100:3000/api/v1

# Google OAuth
GOOGLE_CLIENT_ID=your_web_client_id
GOOGLE_ANDROID_CLIENT_ID=your_android_client_id
GOOGLE_IOS_CLIENT_ID=your_ios_client_id
```

## 📡 API Endpoints

### Authentication
```
POST   /api/v1/auth/google      # Authenticate with Google
POST   /api/v1/auth/refresh     # Refresh access token
POST   /api/v1/auth/logout      # Logout user
```

### Health Check
```
GET    /api/v1/health           # Check API health
```

### Coming in Phase 2
```
POST   /api/v1/submissions      # Create submission
GET    /api/v1/submissions      # List submissions
GET    /api/v1/submissions/:id  # Get submission details
```

## 🗄️ Database Tables

```sql
users                 # User accounts
├── id (PK)
├── email
├── name
├── profile_picture
└── notifications_enabled

administrators        # Admin accounts
├── id (PK)
├── email
├── name
└── role

submissions          # Suggestions/reports
├── id (PK)
├── tracking_code (UNIQUE)
├── user_id (FK)
├── content
├── category
├── urgency_level
├── status
└── is_anonymous

status_history       # Status changes
├── id (PK)
├── submission_id (FK)
├── admin_id (FK)
├── previous_status
└── new_status

admin_responses      # Admin replies
├── id (PK)
├── submission_id (FK)
├── admin_id (FK)
└── content
```

## 🛠️ Common Tasks

### Database Setup
```bash
# Create database
createdb campusvox

# Run migrations
psql -d campusvox -f backend/migrations/001_initial_schema.sql

# Verify tables
psql -d campusvox -c "\dt"
```

### Install Dependencies
```bash
# Backend
cd backend && npm install

# Mobile
cd mobile && npm install
```

### Test Backend
```bash
# Health check
curl http://localhost:3000/api/v1/health

# Test authentication (after OAuth setup)
curl -X POST http://localhost:3000/api/v1/auth/google \
  -H "Content-Type: application/json" \
  -d '{"idToken":"test","email":"test@example.com","name":"Test User"}'
```

### Mobile Development
```bash
# Start with cleared cache
npm start -- --clear

# Open on Android emulator
npm run android

# Open on iOS simulator (Mac only)
npm run ios
```

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check PostgreSQL
pg_isready

# Check Redis
redis-cli ping

# Check .env file exists
ls backend/.env
```

### Mobile won't connect
```bash
# Find your IP address
# Windows:
ipconfig

# Mac/Linux:
ifconfig

# Update mobile/.env with your IP
API_URL=http://YOUR_IP:3000/api/v1
```

### Database issues
```bash
# Drop and recreate database
dropdb campusvox
createdb campusvox
psql -d campusvox -f backend/migrations/001_initial_schema.sql
```

## 📱 Mobile App Screens

### Current (Phase 1)
- ✅ Loading Screen (connectivity check)
- ✅ Login Screen (Google Sign-In)
- ✅ Home Screen (placeholder)

### Coming (Phase 2)
- 🚧 Submission Form
- 🚧 Submission History
- 🚧 Submission Detail
- 🚧 Settings

## 🔐 Authentication Flow

```
1. User taps "Sign in with Google"
2. Google OAuth popup appears
3. User selects account
4. Backend receives Google token
5. Backend finds/creates user in database
6. Backend generates JWT tokens
7. Mobile app stores tokens securely
8. User is authenticated
```

## 📊 Phase Progress

```
Phase 1: ████████████████████ 100% ✅ Complete
Phase 2: ░░░░░░░░░░░░░░░░░░░░   0% 🚧 Next
Phase 3: ░░░░░░░░░░░░░░░░░░░░   0% 📅 Planned
Phase 4: ░░░░░░░░░░░░░░░░░░░░   0% 📅 Planned
Phase 5: ░░░░░░░░░░░░░░░░░░░░   0% 📅 Planned
Phase 6: ░░░░░░░░░░░░░░░░░░░░   0% 📅 Planned
```

## 🎯 Next Steps

1. **Get it running** (30 minutes)
   - Follow [GETTING_STARTED.md](GETTING_STARTED.md)
   - Install dependencies
   - Configure environment
   - Start servers
   - Open on phone

2. **Set up OAuth** (15 minutes)
   - Google Cloud Console
   - Firebase Console
   - Update .env files

3. **Start Phase 2** (2 weeks)
   - Submission form
   - Submission history
   - Offline storage
   - API integration

## 📚 Documentation Index

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Project overview and features |
| [GETTING_STARTED.md](GETTING_STARTED.md) | 30-minute quick start guide |
| [SETUP_GUIDE.md](SETUP_GUIDE.md) | Detailed setup instructions |
| [MOBILE_SETUP_GUIDE.md](MOBILE_SETUP_GUIDE.md) | Mobile-specific setup |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture diagrams |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Current progress and roadmap |
| [IMPLEMENTATION_COMPLETE.md](IMPLEMENTATION_COMPLETE.md) | Phase 1 summary |
| [CONVERSION_SUMMARY.md](CONVERSION_SUMMARY.md) | Native → React Native |
| [backend/README.md](backend/README.md) | Backend API documentation |
| [mobile/README.md](mobile/README.md) | Mobile app documentation |

## 💡 Tips

### Development
- Keep both terminals running (backend + mobile)
- Changes appear instantly on phone (hot reload)
- Shake phone to open developer menu
- Use console.log() for debugging

### Testing
- Test on multiple devices simultaneously
- Turn WiFi on/off to test connectivity
- Use Expo Go for quick testing
- Build APK/IPA for production testing

### Debugging
- Check terminal for errors
- Shake phone → "Debug Remote JS"
- Use Chrome DevTools
- Check backend logs

## 🆘 Getting Help

1. Check troubleshooting sections in documentation
2. Review error messages in terminal
3. Check Expo Go app for errors (shake phone)
4. Verify environment variables are correct
5. Restart everything (backend, mobile, Expo Go)

## ✨ What's Working

✅ Backend API running
✅ Database with all tables
✅ Mobile app on your phone
✅ Loading screen with connectivity check
✅ Login screen with Google Sign-In
✅ JWT authentication
✅ Secure token storage
✅ Hot reload for instant updates
✅ Light/dark theme support

## 🎉 You're Ready!

Everything is set up and ready to go. Follow [GETTING_STARTED.md](GETTING_STARTED.md) to run the app on your phone in 30 minutes!

---

**Quick Links:**
- [Get Started](GETTING_STARTED.md)
- [View Progress](PROJECT_STATUS.md)
- [See Architecture](ARCHITECTURE.md)
- [Read Requirements](.kiro/specs/campus-vox/requirements.md)
