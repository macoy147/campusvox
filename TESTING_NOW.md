# 📱 CampusVox Mobile App - Testing Now!

## ✅ Status: Ready to Test!

**Backend:** ✅ Running on port 3000
**Mobile Server:** ✅ Running on port 8081
**QR Code:** ✅ Displayed in terminal

## 🚀 How to Test on Your Phone

### Step 1: Install Expo Go

**Android:**
- Open Play Store
- Search for "Expo Go"
- Install the app

**iOS:**
- Open App Store
- Search for "Expo Go"
- Install the app

### Step 2: Connect to the App

**Option A: Scan QR Code (Easiest)**
1. Open Expo Go app on your phone
2. Tap "Scan QR Code"
3. Point camera at the QR code in your terminal
4. App will start loading!

**Option B: Manual URL**
1. Open Expo Go app
2. Tap "Enter URL manually"
3. Type: `exp://192.168.100.27:8081`
4. Tap "Connect"

### Step 3: What You'll See

The app will load and you should see:

1. **Loading Screen**
   - CampusVox logo
   - "Checking connection..." message
   - Connectivity status indicator

2. **Login Screen** (after loading)
   - Google Sign-In button
   - CampusVox branding
   - Clean, modern UI

## 🎯 What to Test

### Loading Screen
- [ ] App loads without errors
- [ ] Loading screen appears
- [ ] Connectivity check works
- [ ] Transitions to login screen

### Login Screen
- [ ] Login screen appears
- [ ] Google Sign-In button is visible
- [ ] UI looks good
- [ ] Theme matches CampusVox branding

### Navigation
- [ ] Can navigate between screens (if implemented)
- [ ] Back button works
- [ ] No crashes or errors

## 🔧 Troubleshooting

### "Unable to connect to development server"
- Make sure your phone and computer are on the same WiFi network
- Check that the mobile server is still running (look for the QR code in terminal)
- Try restarting the Expo server: Press `r` in the terminal

### "Network request failed"
- Backend might not be running
- Check backend is running: Open http://localhost:3000/api/v1/health in browser
- Verify IP address in `mobile/.env` is correct (192.168.100.27)

### App shows blank screen
- Shake your phone to open developer menu
- Tap "Reload"
- Check terminal for error messages

### QR code won't scan
- Make sure you're using Expo Go app (not regular camera)
- Try entering URL manually: `exp://192.168.100.27:8081`
- Make sure QR code is fully visible on screen

## 📊 Current Functionality

### What Works
✅ Loading screen with connectivity monitoring
✅ Login screen UI
✅ Theme support
✅ Navigation structure
✅ Backend API connection

### What Doesn't Work Yet
⏳ Google Sign-In (needs OAuth setup)
⏳ User authentication
⏳ Submission form
⏳ Tracking codes
⏳ Push notifications

## 🎨 Testing the UI

### Things to Check
- Does the loading screen look good?
- Is the logo clear and centered?
- Are colors matching the CampusVox theme?
- Is text readable?
- Do buttons look clickable?
- Is spacing appropriate?

### Try These Actions
- Wait on loading screen (should auto-transition)
- Tap the Google Sign-In button (won't work yet, but should respond)
- Shake phone to see developer menu
- Try rotating phone (should stay portrait)

## 🔄 Making Changes

If you want to modify the app:

1. **Edit files** in `mobile/src/`
2. **Save the file**
3. **Press `r`** in the terminal to reload
4. **Or shake phone** and tap "Reload"

Changes will appear immediately!

## 📱 Useful Commands

While the server is running, you can press:

- `r` - Reload the app
- `m` - Toggle developer menu
- `j` - Open debugger
- `a` - Open in Android emulator (if installed)
- `i` - Open in iOS simulator (Mac only)
- `w` - Open in web browser
- `?` - Show all commands
- `Ctrl+C` - Stop the server

## 🎯 Next Steps

### After Testing UI
1. Set up Google OAuth credentials
2. Test actual login flow
3. Build submission form
4. Implement AI urgency classification
5. Add tracking code system

### To Set Up Google OAuth
See `MOBILE_NEXT_STEPS.md` for detailed instructions on:
- Creating Google Cloud project
- Setting up OAuth credentials
- Configuring both backend and mobile

## 📸 Take Screenshots!

As you test, take screenshots of:
- Loading screen
- Login screen
- Any errors or issues
- UI elements that look good/bad

This will help with improvements!

## 🆘 Need Help?

### Server Stopped?
Restart with:
```powershell
cd mobile
npx expo start
```

### Backend Stopped?
Restart with:
```powershell
cd backend
npm run dev
```

### Clear Cache?
```powershell
cd mobile
npx expo start --clear
```

### Check Logs?
Look at the terminal where Expo is running - all errors will appear there.

## 🎉 You're Testing!

Your CampusVox mobile app is now running on your phone! This is a huge milestone.

**What's Working:**
- ✅ Backend API with MongoDB Atlas
- ✅ Mobile app loading on your phone
- ✅ Real-time development with hot reload
- ✅ Complete foundation for building features

**Current Servers:**
- Backend: http://localhost:3000
- Mobile: exp://192.168.100.27:8081

**Next Action:** Scan the QR code and see your app!

---

**Pro Tip:** Keep both terminal windows open (backend and mobile) while testing. Watch for errors in both!
