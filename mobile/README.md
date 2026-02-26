# CampusVox Mobile App (React Native + Expo)

React Native mobile application for CampusVox built with Expo.

## Prerequisites

- Node.js 20 LTS or higher
- npm or yarn
- Expo Go app on your phone (iOS or Android)

## Quick Start

### 1. Install Dependencies

```bash
cd mobile
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the values:
```env
API_URL=http://your-computer-ip:3000/api/v1
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_ANDROID_CLIENT_ID=your_android_client_id
GOOGLE_IOS_CLIENT_ID=your_ios_client_id
```

**Important**: Replace `your-computer-ip` with your actual local IP address (not localhost). Find it with:
- Windows: `ipconfig` (look for IPv4 Address)
- Mac/Linux: `ifconfig` or `ip addr`

### 3. Add Logo

Copy the CampusVox logo to the assets folder:

```bash
cp "../CampusVox Logo.png" assets/campusvox-logo.png
```

### 4. Start Development Server

```bash
npm start
```

This will open Expo Dev Tools in your browser.

### 5. Preview on Your Phone

#### Option 1: Scan QR Code (Easiest)
1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Open Expo Go
3. Scan the QR code shown in the terminal or browser
4. App will load on your phone!

#### Option 2: Run on Emulator
```bash
# Android
npm run android

# iOS (Mac only)
npm run ios
```

## Features Implemented (Phase 1)

✅ Loading screen with connectivity check
✅ 5-second retry on connection loss
✅ Login screen with Google Sign-In
✅ JWT token management
✅ Secure token storage
✅ Auto token refresh
✅ Theme support (light/dark mode)
✅ Navigation setup

## Project Structure

```
mobile/
├── src/
│   ├── config/          # API configuration
│   ├── contexts/        # React contexts (Auth)
│   ├── hooks/           # Custom hooks (connectivity)
│   ├── screens/         # Screen components
│   ├── services/        # API services
│   └── theme/           # Theme configuration
├── assets/              # Images, fonts, etc.
├── App.tsx              # Root component
└── package.json
```

## Development Tips

### Hot Reload
- Shake your device or press `Cmd+D` (iOS) / `Cmd+M` (Android)
- Select "Enable Fast Refresh"
- Changes appear instantly!

### Debugging
- Shake device → "Debug Remote JS"
- Opens Chrome DevTools
- Use console.log() to debug

### Testing on Multiple Devices
- Start the dev server once
- Scan QR code on multiple phones
- All devices update simultaneously

## Google OAuth Setup

### 1. Google Cloud Console
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials for:
   - **Android**: Package name `com.campusvox.app`
   - **iOS**: Bundle ID `com.campusvox.app`
   - **Web**: For Expo Go development

### 2. Get SHA-1 Certificate (Android)
```bash
# For development
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

### 3. Add to Google Cloud Console
- Add SHA-1 fingerprint to Android credentials
- Add redirect URIs for Expo

## Firebase Setup (for Push Notifications)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Add Android app: `com.campusvox.app`
3. Add iOS app: `com.campusvox.app`
4. Download `google-services.json` (Android)
5. Download `GoogleService-Info.plist` (iOS)
6. Place in `mobile/` directory

## Building for Production

### Android APK
```bash
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

### Both Platforms
```bash
eas build --platform all
```

## Troubleshooting

### "Unable to connect to backend"
- Check API_URL in `.env` uses your computer's IP (not localhost)
- Ensure backend is running: `cd backend && npm run dev`
- Phone and computer must be on same WiFi network

### "Google Sign-In not working"
- Verify OAuth credentials are configured correctly
- Check SHA-1 fingerprint matches
- Ensure redirect URIs include Expo scheme

### "App won't load on phone"
- Make sure Expo Go is updated to latest version
- Try clearing Expo cache: `expo start -c`
- Restart Expo Go app

## Next Steps (Phase 2)

- [ ] Submission form screen
- [ ] Submission history screen
- [ ] Offline storage with AsyncStorage
- [ ] Submission sync when online
- [ ] Pull-to-refresh functionality

## Useful Commands

```bash
# Start development server
npm start

# Start with cache cleared
npm start -- --clear

# Run on Android emulator
npm run android

# Run on iOS simulator (Mac only)
npm run ios

# Run tests
npm test

# Lint code
npm run lint
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [React Navigation](https://reactnavigation.org/)
