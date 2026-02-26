# CampusVox Mobile Setup Guide (React Native + Expo)

Quick guide to get the CampusVox mobile app running on your phone in minutes!

## What You Need

1. **Your Phone** (iOS or Android)
2. **Your Computer** (Windows/Mac/Linux)
3. **Same WiFi Network** (phone and computer must be connected to the same network)

## Step-by-Step Setup

### Step 1: Install Expo Go on Your Phone

**iOS:**
- Open App Store
- Search "Expo Go"
- Install the app

**Android:**
- Open Play Store
- Search "Expo Go"
- Install the app

### Step 2: Install Node.js on Your Computer

1. Go to [nodejs.org](https://nodejs.org/)
2. Download Node.js 20 LTS
3. Install it
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 3: Set Up the Mobile Project

Open terminal/command prompt and run:

```bash
cd mobile
npm install
```

This will take a few minutes to download all dependencies.

### Step 4: Configure the Backend Connection

1. Find your computer's IP address:
   
   **Windows:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (something like 192.168.1.100)
   
   **Mac/Linux:**
   ```bash
   ifconfig
   ```
   Look for "inet" under your WiFi adapter

2. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and replace with your IP:
   ```env
   API_URL=http://192.168.1.100:3000/api/v1
   ```
   (Replace 192.168.1.100 with YOUR actual IP address)

### Step 5: Add the Logo

Copy the logo to the assets folder:

```bash
# Windows PowerShell
Copy-Item "..\CampusVox Logo.png" "assets\campusvox-logo.png"

# Mac/Linux
cp "../CampusVox Logo.png" assets/campusvox-logo.png
```

### Step 6: Start the Backend Server

Open a NEW terminal window and run:

```bash
cd backend
npm run dev
```

Keep this running! You should see:
```
✓ Redis connected
✓ Database connected
✓ Server running on port 3000
```

### Step 7: Start the Mobile App

In your ORIGINAL terminal (in the mobile folder), run:

```bash
npm start
```

You'll see a QR code appear in the terminal!

### Step 8: Open on Your Phone

1. Open **Expo Go** app on your phone
2. **iOS**: Tap "Scan QR Code" and scan the QR code
3. **Android**: The app should auto-detect the QR code, or tap "Scan QR Code"
4. Wait a few seconds...
5. **The app will load on your phone!** 🎉

## What You Should See

1. **Loading Screen**: Shows CampusVox logo and checks internet connection
2. **Login Screen**: "Sign in with Google" button

## Testing the App

### Test Connectivity Check
1. Turn off WiFi on your phone
2. App should show "No internet connection"
3. Shows "Retrying in X seconds..."
4. Turn WiFi back on
5. Should automatically connect

### Test Login (After Google OAuth Setup)
1. Tap "Sign in with Google"
2. Select your Google account
3. Should navigate to home screen

## Common Issues & Solutions

### ❌ "Unable to connect to development server"

**Solution:**
- Make sure phone and computer are on the SAME WiFi network
- Check your IP address is correct in `.env`
- Don't use "localhost" - use your actual IP address
- Restart the Expo server: Press `Ctrl+C`, then `npm start` again

### ❌ "Network request failed" when testing login

**Solution:**
- Backend server must be running (`cd backend && npm run dev`)
- Check API_URL in `.env` points to your computer's IP
- Test backend is accessible: Open `http://YOUR_IP:3000/api/v1/health` in phone browser

### ❌ QR code not scanning

**Solution:**
- Make sure Expo Go app is updated
- Try typing the URL manually (shown below QR code)
- Restart Expo Go app

### ❌ "Logo not found" error

**Solution:**
- Make sure you copied the logo to `mobile/assets/campusvox-logo.png`
- Restart the Expo server

## Making Changes

The beauty of Expo is **instant updates**!

1. Edit any file in `mobile/src/`
2. Save the file
3. **App updates automatically on your phone!**

No need to rebuild or restart!

## Next Steps

Once you have the app running:

1. **Set up Google OAuth** (see main SETUP_GUIDE.md)
2. **Test the loading screen** (turn WiFi on/off)
3. **Ready for Phase 2** (submission forms, history, etc.)

## Development Workflow

**Typical workflow:**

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

Phone: Open Expo Go and scan QR code

**That's it!** You're now developing a mobile app that updates live on your phone! 📱

## Useful Expo Commands

```bash
# Start with cleared cache
npm start -- --clear

# View in browser (web version)
npm run web

# Stop the server
Press Ctrl+C
```

## Getting Help

If you're stuck:
1. Check the error message in the terminal
2. Check the error in Expo Go app (shake phone → see error)
3. Restart everything:
   - Close Expo Go
   - Stop servers (Ctrl+C)
   - Start backend: `cd backend && npm run dev`
   - Start mobile: `cd mobile && npm start`
   - Scan QR code again

## What's Working Now (Phase 1)

✅ Loading screen with logo
✅ Internet connectivity check
✅ 5-second retry when offline
✅ Login screen UI
✅ Google Sign-In integration (needs OAuth setup)
✅ Token storage
✅ Auto token refresh
✅ Light/dark theme support

## Coming in Phase 2

- Submission form
- Submission history
- Offline storage
- Pull-to-refresh
- Tracking codes

---

**Enjoy building CampusVox!** 🎓📢
