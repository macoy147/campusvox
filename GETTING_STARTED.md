# Getting Started with CampusVox

Quick checklist to get CampusVox running on your phone in 30 minutes!

## ✅ Pre-Setup Checklist

### 1. Install Required Software

- [ ] **Node.js 20 LTS** - [Download here](https://nodejs.org/)
- [ ] **PostgreSQL 15+** - [Download here](https://www.postgresql.org/download/)
- [ ] **Redis 7+** - [Download here](https://redis.io/download)
- [ ] **Expo Go app** on your phone (App Store or Play Store)

### 2. Create Required Accounts

- [ ] **Google Cloud Platform** - [console.cloud.google.com](https://console.cloud.google.com)
- [ ] **Firebase** - [console.firebase.google.com](https://console.firebase.google.com)
- [ ] **Groq** - [console.groq.com](https://console.groq.com)

## 🚀 Setup Steps

### Step 1: Install Dependencies (5 minutes)

```bash
# Backend
cd backend
npm install

# Mobile
cd ../mobile
npm install
```

### Step 2: Set Up Database (5 minutes)

```bash
# Create database
createdb campusvox

# Run migrations
psql -d campusvox -f backend/migrations/001_initial_schema.sql

# Verify tables created
psql -d campusvox -c "\dt"
```

You should see: users, administrators, submissions, status_history, admin_responses

### Step 3: Get API Keys (10 minutes)

#### Google Cloud Console
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create project "CampusVox"
3. Enable APIs:
   - Google+ API
   - Gemini API
4. Create OAuth 2.0 credentials:
   - **Web application**: For backend
   - **Android**: Package `com.campusvox.app`
   - **iOS**: Bundle `com.campusvox.app`
5. Create API key for Gemini
6. Copy all credentials

#### Firebase Console
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create project "CampusVox"
3. Add Android app: `com.campusvox.app`
4. Add iOS app: `com.campusvox.app`
5. Download `google-services.json`
6. Download `GoogleService-Info.plist`
7. Get FCM Server Key from Project Settings > Cloud Messaging

#### Groq Console
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up
3. Create API key
4. Copy key

### Step 4: Configure Backend (5 minutes)

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
# Database (update password)
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/campusvox

# JWT Secrets (generate random strings)
JWT_SECRET=your_random_secret_here_change_this
JWT_REFRESH_SECRET=your_random_refresh_secret_here_change_this

# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# AI Services
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key

# Firebase
FCM_SERVER_KEY=your_fcm_server_key
```

### Step 5: Configure Mobile (5 minutes)

**Find your computer's IP address:**

Windows:
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

Mac/Linux:
```bash
ifconfig
```
Look for "inet" under WiFi adapter

**Configure mobile app:**
```bash
cd mobile
cp .env.example .env
```

Edit `mobile/.env`:
```env
# Replace with YOUR computer's IP address
API_URL=http://192.168.1.100:3000/api/v1

# Google OAuth (from Google Cloud Console)
GOOGLE_CLIENT_ID=your_web_client_id
GOOGLE_ANDROID_CLIENT_ID=your_android_client_id
GOOGLE_IOS_CLIENT_ID=your_ios_client_id
```

**Add Firebase files:**
```bash
# Copy to mobile folder
cp path/to/google-services.json mobile/
cp path/to/GoogleService-Info.plist mobile/
```

### Step 6: Add Logo (2 minutes)

```bash
# Windows
Copy-Item "CampusVox Logo.png" "mobile\assets\campusvox-logo.png"

# Mac/Linux
cp "CampusVox Logo.png" mobile/assets/campusvox-logo.png
```

### Step 7: Start Everything! (2 minutes)

**Option 1: Use Quick Start Script**

Windows:
```powershell
.\start-campusvox.ps1
```

Mac/Linux:
```bash
chmod +x start-campusvox.sh
./start-campusvox.sh
```

**Option 2: Manual Start**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Mobile):
```bash
cd mobile
npm start
```

### Step 8: Open on Your Phone! (1 minute)

1. Open **Expo Go** app on your phone
2. Scan the QR code shown in terminal
3. Wait a few seconds...
4. **App loads!** 🎉

## ✅ Verification

### Test Loading Screen
- [ ] App shows CampusVox logo
- [ ] Shows "Checking connection..."
- [ ] Transitions to login screen

### Test Connectivity
- [ ] Turn off WiFi on phone
- [ ] Should show "No internet connection"
- [ ] Shows "Retrying in X seconds..."
- [ ] Turn WiFi back on
- [ ] Should automatically reconnect

### Test Login (After OAuth Setup)
- [ ] Tap "Sign in with Google"
- [ ] Google sign-in popup appears
- [ ] Select your account
- [ ] Should navigate to home screen

## 🎯 What's Working Now

✅ Backend API running on http://localhost:3000
✅ Database with all tables created
✅ Mobile app with loading screen
✅ Internet connectivity monitoring
✅ Login screen with Google Sign-In
✅ JWT authentication
✅ Secure token storage
✅ Auto token refresh
✅ Light/dark theme support

## 🚧 What's Next (Phase 2)

After you have everything running, you can start Phase 2:
- Submission form
- Submission history
- Offline storage
- Tracking codes

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for detailed progress.

## 🆘 Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Check Redis is running: `redis-cli ping`
- Verify `.env` file exists and has correct values

### Mobile app won't connect
- Phone and computer must be on SAME WiFi network
- Use your computer's IP address, NOT "localhost"
- Check backend is running: Open `http://YOUR_IP:3000/api/v1/health` in phone browser

### Google Sign-In not working
- Verify all OAuth credentials are created (Web, Android, iOS)
- Check `google-services.json` is in `mobile/` folder
- Ensure package/bundle IDs match: `com.campusvox.app`

### Can't scan QR code
- Make sure Expo Go is updated
- Try typing the URL manually (shown below QR code)
- Restart Expo Go app

## 📚 Additional Resources

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [MOBILE_SETUP_GUIDE.md](MOBILE_SETUP_GUIDE.md) - Mobile-specific guide
- [backend/README.md](backend/README.md) - Backend documentation
- [mobile/README.md](mobile/README.md) - Mobile documentation
- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Current progress

## 🎓 Tips for Development

1. **Keep both terminals running** - Backend and mobile servers
2. **Edit and save** - Changes appear instantly on your phone
3. **Shake phone** - Opens developer menu
4. **Check terminal** - Error messages appear here
5. **Use console.log()** - For debugging (appears in terminal)

## ✨ You're Ready!

Once you see the login screen on your phone, you've successfully set up CampusVox! 

The app will now update live as you develop. Any changes you make to the code will appear on your phone within seconds.

**Happy coding!** 🚀
