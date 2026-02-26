# CampusVox Setup Guide

Complete setup instructions for the CampusVox application from scratch.

## Overview

CampusVox consists of three main components:
1. **Backend API** (Node.js + TypeScript + PostgreSQL + Redis)
2. **Mobile App** (React Native + Expo)
3. **Admin Dashboard** (React + TypeScript) - Coming in Phase 4

## Prerequisites

### System Requirements
- **Operating System**: Windows, macOS, or Linux
- **Node.js**: v20 LTS or higher
- **PostgreSQL**: v15 or higher
- **Redis**: v7 or higher
- **Mobile Device**: iOS or Android with Expo Go app installed

### Required Accounts
- Google Cloud Platform account (for OAuth and Gemini API)
- Groq account (for AI fallback)
- Firebase account (for Cloud Messaging)

---

## Part 1: Backend Setup

### Step 1: Install Dependencies

#### Install Node.js
Download from [nodejs.org](https://nodejs.org/) and install v20 LTS.

Verify installation:
```bash
node --version
npm --version
```

#### Install PostgreSQL
- **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- **macOS**: `brew install postgresql@15`
- **Linux**: `sudo apt-get install postgresql-15`

Start PostgreSQL service and verify:
```bash
psql --version
```

#### Install Redis
- **Windows**: Download from [redis.io](https://redis.io/download) or use WSL
- **macOS**: `brew install redis`
- **Linux**: `sudo apt-get install redis-server`

Start Redis and verify:
```bash
redis-cli ping
# Should return: PONG
```

### Step 2: Configure Backend

```bash
cd backend
npm install
```

### Step 3: Set Up Database

Create the database:
```bash
createdb campusvox
```

Run migrations:
```bash
psql -d campusvox -f migrations/001_initial_schema.sql
```

Verify tables were created:
```bash
psql -d campusvox -c "\dt"
```

### Step 4: Configure Environment Variables

Copy the example file:
```bash
cp .env.example .env
```

Edit `.env` and fill in the following:

```env
# Database
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/campusvox

# JWT Secrets (generate random strings)
JWT_SECRET=your_random_secret_here
JWT_REFRESH_SECRET=your_random_refresh_secret_here

# Google OAuth (get from Google Cloud Console)
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# AI Services
GEMINI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key

# Firebase
FCM_SERVER_KEY=your_fcm_key
```

### Step 5: Get API Keys

#### Google OAuth & Gemini API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project "CampusVox"
3. Enable APIs:
   - Google+ API
   - Gemini API
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/api/v1/auth/google/callback`
5. Copy Client ID and Client Secret to `.env`
6. Create API key for Gemini and add to `.env`

#### Groq API
1. Go to [console.groq.com](https://console.groq.com/)
2. Sign up and create an API key
3. Add to `.env`

#### Firebase Cloud Messaging
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add an Android app
4. Download `google-services.json` (save for Android setup)
5. Go to Project Settings > Cloud Messaging
6. Copy Server Key to `.env`

### Step 6: Start Backend

```bash
npm run dev
```

You should see:
```
✓ Redis connected
✓ Database connected
✓ Server running on port 3000
```

Test the health endpoint:
```bash
curl http://localhost:3000/api/v1/health
```

---

## Part 2: Mobile App Setup (React Native + Expo)

### Step 1: Install Expo Go on Your Phone

**iOS:**
- Open App Store → Search "Expo Go" → Install

**Android:**
- Open Play Store → Search "Expo Go" → Install

### Step 2: Install Mobile Dependencies

```bash
cd mobile
npm install
```

### Step 3: Configure Mobile Environment

1. Find your computer's IP address:
   - **Windows**: `ipconfig` (look for IPv4 Address)
   - **Mac/Linux**: `ifconfig` or `ip addr`

2. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` with your IP address:
   ```env
   API_URL=http://YOUR_IP_ADDRESS:3000/api/v1
   GOOGLE_CLIENT_ID=your_google_client_id
   ```

### Step 4: Configure Google Sign-In for Mobile

1. In Google Cloud Console (same project as backend)
2. Create OAuth 2.0 credentials for:
   - **Android**: Package name `com.campusvox.app`
   - **iOS**: Bundle ID `com.campusvox.app`
   - **Web**: For Expo development

3. Add credentials to `.env`

### Step 5: Add Firebase Configuration

1. In Firebase Console, add apps:
   - Android app: `com.campusvox.app`
   - iOS app: `com.campusvox.app`
2. Download `google-services.json` (Android)
3. Download `GoogleService-Info.plist` (iOS)
4. Place both in `mobile/` directory

### Step 6: Add Logo

Copy the CampusVox logo:
```bash
# Windows
Copy-Item "CampusVox Logo.png" "mobile\assets\campusvox-logo.png"

# Mac/Linux
cp "CampusVox Logo.png" mobile/assets/campusvox-logo.png
```

### Step 7: Start the Mobile App

```bash
npm start
```

A QR code will appear in the terminal.

### Step 8: Open on Your Phone

1. Open Expo Go app
2. Scan the QR code
3. App loads on your phone instantly! 🎉

---

## Part 3: Verification

### Backend Verification

Test authentication:
```bash
curl -X POST http://localhost:3000/api/v1/auth/google \
  -H "Content-Type: application/json" \
  -d '{
    "idToken": "test_token",
    "email": "test@example.com",
    "name": "Test User"
  }'
```

### Mobile App Verification

1. App should show loading screen with logo
2. After connectivity check, login screen appears
3. Tap "Sign in with Google"
4. Complete Google sign-in flow
5. Should navigate to home screen (placeholder for now)

**Test connectivity:**
- Turn off WiFi on phone → Should show "No internet connection"
- Turn WiFi back on → Should automatically reconnect

---

## Troubleshooting

### Backend Issues

**Database connection failed**
- Check PostgreSQL is running: `pg_isready`
- Verify credentials in `.env`
- Check database exists: `psql -l`

**Redis connection failed**
- Check Redis is running: `redis-cli ping`
- Verify REDIS_URL in `.env`

### Mobile App Issues

**"Unable to connect to development server"**
- Phone and computer must be on same WiFi network
- Use your computer's IP address in `.env`, not "localhost"
- Restart Expo: `npm start -- --clear`

**"Network request failed"**
- Backend must be running: `cd backend && npm run dev`
- Check API_URL in `.env` uses correct IP
- Test in phone browser: `http://YOUR_IP:3000/api/v1/health`

**Google Sign-In not working**
- Verify OAuth credentials configured for Android, iOS, and Web
- Check `google-services.json` is in `mobile/` directory
- Ensure package/bundle IDs match: `com.campusvox.app`

---

## Next Steps

Phase 1 is now complete! You have:
- ✅ Backend API running with authentication
- ✅ Database schema created
- ✅ Mobile app with loading and login screens (React Native + Expo)
- ✅ Live preview on your phone with instant updates
- ✅ Google OAuth integration
- ✅ Firebase Cloud Messaging configured

**Development Workflow:**
- Terminal 1: `cd backend && npm run dev` (keep running)
- Terminal 2: `cd mobile && npm start` (keep running)
- Phone: Open Expo Go and scan QR code
- Edit code → Saves automatically → Updates on phone instantly!

Continue to Phase 2 to implement:
- Submission creation form
- Submission history
- Offline storage with AsyncStorage
- API integration
- Pull-to-refresh

Refer to `.kiro/specs/campus-vox/tasks.md` for detailed task breakdown.

**Quick Start Guide:** See `MOBILE_SETUP_GUIDE.md` for simplified mobile setup instructions.
