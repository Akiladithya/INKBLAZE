# React Native Mobile App Setup

Complete guide to running the React Native mobile version of MCQ Master.

## Prerequisites

- Node.js 16+ and npm
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (for testing) or Android/iOS emulator
- Your Flask backend running on `http://localhost:5000` (or update API URL)

## Installation

### 1. Install Dependencies

```bash
cd mobile
npm install
```

### 2. Create .env File (Optional)

Create `.env.local` in the mobile folder if your backend runs on different URL:

```
EXPO_PUBLIC_API_URL=http://your-backend-url:5000
```

Default is `http://localhost:5000`

### 3. Update Tailwind Config

The project uses NativeWind for styling. Configuration is in `tailwind.config.js`.

## Running the App

### Development Mode

```bash
# Start Expo dev server
npm start

# For Android
npm run android

# For iOS (macOS only)
npm run ios

# For Web
npm run web
```

### Running with Expo Go

1. Download "Expo Go" app on your phone
2. Run `npm start`
3. Scan the QR code with the Expo Go app

### Running on Emulator

Android:

```bash
npm run android
```

iOS (requires macOS):

```bash
npm run ios
```

## Building for Production

### Android APK/AAB

First, set up EAS:

```bash
npm install -g eas-cli
eas login
```

Build:

```bash
npm run build
```

### iOS IPA

```bash
npm run build
```

### Web Build

```bash
npm run build
```

## Project Structure

```
mobile/
├── App.js                      # Main entry point with navigation
├── app.json                    # Expo configuration
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind CSS for React Native
├── src/
│   ├── screens/               # App screens
│   │   ├── LandingScreen.js
│   │   ├── UploadScreen.js
│   │   ├── HighlightedScreen.js
│   │   ├── MCQsScreen.js
│   │   └── HistoryScreen.js
│   ├── components/            # Reusable components
│   │   ├── Button.js
│   │   └── Card.js
│   ├── services/              # API service
│   │   └── api.js
│   └── utils/                 # Utilities
│       └── theme.js
└── assets/                    # Icons, images, etc.
```

## Features Implemented

### Screens

- **Landing Screen**: Home page with features overview
- **Upload Screen**: File picker and document upload
- **Highlighted Screen**: Display highlighted sentences and MCQs
- **MCQs Screen**: Display generated questions
- **History Screen**: Track recent documents

### Components

- **Button**: Customizable button with variants (primary, secondary, outline, danger)
- **Card**: Card component with variants (default, elevated, outline)
- **Theme**: Complete dark mode professional theme

### Navigation

- Stack-based navigation with React Navigation
- Smooth animations between screens

## Theming

The app uses a professional dark mode theme:

**Colors:**

- Primary: Indigo (#6366f1)
- Accent: Pink (#ec4899)
- Background: Dark blue-gray (#0f172a)
- Text: Light gray (#f1f5f9)
- Status: Success (green), Warning (amber), Error (red)

**Customize in:** `src/utils/theme.js`

## Configuration

### API URL

Default: `http://localhost:5000`

To change, set environment variable:

```
EXPO_PUBLIC_API_URL=your-api-url
```

### File Upload

- Maximum size: 16 MB
- Supported formats: PDF, DOCX
- Uses Expo Document Picker

### Styling

- Uses **NativeWind** (Tailwind for React Native)
- Tailwind config: `tailwind.config.js`
- Theme utilities: `src/utils/theme.js`

## Troubleshooting

### Backend Connection Error

**Problem:** "No response from server"

**Solution:**

1. Ensure Flask backend is running on port 5000
2. Check internet connectivity
3. Update `EXPO_PUBLIC_API_URL` in `.env.local`

### Expo Go QR Code Issue

**Problem:** QR code won't scan

**Solution:**

1. Restart Expo dev server: `npm start`
2. Press 'r' to reload
3. Or use the tunnel option: `npm start -- --tunnel`

### Image/Asset Issues

**Problem:** Assets not loading

**Solution:**

1. Clear cache: `expo start -c`
2. Reinstall modules: `rm -rf node_modules && npm install`
3. Clear Expo cache: `expo cache clean`

### Slow Performance

**Problem:** App runs slowly

**Solution:**

1. Disable development tools in Expo settings
2. Run on physical device instead of emulator
3. Check backend response times

## Development Tips

### Adding New Screens

1. Create new file in `src/screens/`
2. Add route in `App.js` Navigator
3. Use navigation hook: `useNavigation()`

### Adding New Components

1. Create in `src/components/`
2. Use theme utilities for consistency
3. Export for reuse

### Styling

- Use `className` from NativeWind/Tailwind
- Or use StyleSheet for performance-critical components
- Reference colors from `src/utils/theme.js` for custom styles

### Testing

```bash
# Test on web without Expo Go
npm run web

# Test specific file
npm test src/screens/LandingScreen.js
```

## Performance Optimization

- Uses React Native (compiled to native code)
- Tailwind CSS for minimal bundle size
- Navigation lazy loading
- Image optimization

## Security Notes

- API calls use Axios with timeout
- File validation before upload
- Error messages don't expose sensitive data

## Deployment

### Android

1. Build APK: `eas build --platform android`
2. Sign and upload to Google Play Store
3. Or distribute APK directly

### iOS

1. Build IPA: `eas build --platform ios`
2. Sign and upload to App Store
3. Or use TestFlight for beta testing

### Web

1. Export: `expo export:web`
2. Host static files on web server
3. Or deploy to Vercel, Netlify, etc.

## Environment Variables

Create `.env.local` file:

```
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:5000

# App Configuration (optional)
EXPO_PUBLIC_APP_NAME=MCQ Master
EXPO_PUBLIC_LOG_LEVEL=info
```

## Library Versions

Key dependencies:

- React Native: 0.73.0
- Expo: 50.0.0
- React Navigation: 6.1.9
- Axios: 1.6.4
- NativeWind: 2.0.11

## Support

For issues:

1. Check Expo documentation: https://docs.expo.dev/
2. Check React Navigation docs: https://reactnavigation.org/
3. Review backend logs for API issues
4. Test with Expo Go first before building

## License

[Add your license]
