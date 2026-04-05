# Web + Mobile Development Guide

This project now supports both **React Web** (improved aesthetics) and **React Native Mobile** (production-ready).

## 📱 Project Overview

```
pythonproject/
├── src/                    # React Web (Improved CSS)
├── mobile/                 # React Native (NEW)
├── backend/                # Flask Python Backend (Shared)
└── ...
```

Both versions use the same Flask backend and share similar features.

## 🎨 Design System

### Dark Mode Professional Theme

All versions use the same professional dark color scheme:

| Element        | Color          | Hex     |
| -------------- | -------------- | ------- |
| Primary        | Indigo         | #6366f1 |
| Accent         | Pink           | #ec4899 |
| Background     | Very Dark Blue | #0f172a |
| Surface        | Dark Gray-Blue | #1e293b |
| Text Primary   | Almost White   | #f1f5f9 |
| Text Secondary | Light Gray     | #cbd5e1 |

### CSS Variables (Web)

The web version uses CSS custom properties for theming:

```css
:root {
  --bg-primary: #0f172a;
  --color-primary-600: #4f46e5;
  --text-primary: #f1f5f9;
  /* ... more variables */
}
```

Update these in `src/App.css` to customize the theme globally.

### NativeWind (Mobile)

The mobile version uses Tailwind CSS (NativeWind):

```javascript
<View className="bg-bg-primary p-lg rounded-lg shadow-md">
  <Text className="text-text-primary">Hello</Text>
</View>
```

Customize in `mobile/tailwind.config.js`

## 🚀 Getting Started

### Web Version (React)

```bash
# Install dependencies
npm install

# Update CSS (already done in src/App.css)

# Start development server
npm start
```

**Features:**

- Modern CSS with variables
- Dark mode professional theme
- Responsive design
- Improved components (Button, Card, etc.)
- Same backend connectivity

### Mobile Version (React Native)

```bash
# Install dependencies
cd mobile
npm install

# Start Expo dev server
npm start

# Run on Android emulator
npm run android

# Run on iOS simulator (macOS)
npm run ios

# Test with Expo Go (scan QR code on phone)
```

**Features:**

- Professional dark mode UI
- Smooth animations
- Mobile-optimized forms
- Navigation stack
- Same backend connectivity
- Ready for iOS/Android builds

## 📚 Using the New CSS (Web)

### Helper Classes

```html
<!-- Text colors -->
<div class="text-primary">Primary text</div>
<div class="text-secondary">Secondary text</div>

<!-- Backgrounds -->
<div class="bg-secondary card">Card content</div>

<!-- Spacing -->
<div class="p-lg m-md">Padded content</div>

<!-- Flex layouts -->
<div class="flex flex-between">
  <span>Left</span>
  <span>Right</span>
</div>
```

### Components

```html
<!-- Buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-danger">Delete</button>

<!-- Sizes -->
<button class="btn btn-sm">Small</button>
<button class="btn btn-lg">Large</button>

<!-- Cards -->
<div class="card">Content</div>
<div class="card card-elevated">Elevated card</div>
<div class="card card-outline">Outline card</div>
```

### Animations

```html
<div class="animate-fade">Fade in</div>
<div class="animate-slide-up">Slide up</div>
```

## 📱 Using React Native Components

### Screens Structure

```javascript
// src/screens/YourScreen.js
import { View, Text } from "react-native";
import Button from "../components/Button";
import Card from "../components/Card";
import { Colors, Spacing } from "../utils/theme";

export default YourScreen = () => {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg.primary }}>
      <Card variant="elevated">
        <Text style={{ color: Colors.text.primary }}>Your content</Text>
        <Button title="Click me" onPress={() => {}} />
      </Card>
    </View>
  );
};
```

### Using Theme Colors

```javascript
import { Colors, FontSizes, BorderRadius } from "../utils/theme";

// In styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.bg.primary,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  text: {
    color: Colors.text.primary,
    fontSize: FontSizes.base,
  },
});
```

## ⚙️ Backend Integration

Both versions use the same API service but with slight differences:

### Web (Axios with React Hook)

```javascript
import { highlightText } from "../services/api";

const result = await highlightText(file);
```

### Mobile (Expo with React Hook)

```javascript
import { highlightText } from "../services/api";

const result = await highlightText(file, (progress) => {
  // Handle progress
  setProgress(progress);
});
```

Refer to:

- Web API: `src/services/api.js`
- Mobile API: `mobile/src/services/api.js`

## 🔄 Migration Guide (Web)

If you want to update your existing web components to use the new CSS:

### Step 1: Update Component Files

```javascript
// Old
import "./MyComponent.css";
<div className="old-styling">...</div>;

// New
import "../App.css";
<div className="card p-lg">
  <h2 className="text-primary">Title</h2>
  <button className="btn btn-primary">Click</button>
</div>;
```

### Step 2: Remove Old CSS Files

delete: `src/components/*.css`

These utilities are now in `src/App.css`

### Step 3: Use New Classes

Replace component-specific CSS with App.css utilities:

```javascript
// LandingPage.js
export default () => (
  <div className="bg-primary flex flex-center" style={{ height: "100vh" }}>
    <img src="logo.png" alt="Logo" className="m-lg" />
    <h1 className="text-primary">MCQ Master</h1>
    <button className="btn btn-primary btn-lg">Get Started</button>
  </div>
);
```

## 📦 Building for Production

### Web Build

```bash
npm run build
```

Output in `build/` folder - ready to deploy to:

- Vercel
- Netlify
- Any static hosting
- Docker container

### Mobile Build (Android)

```bash
cd mobile
npm run build
# Follow EAS prompts
```

Outputs: APK for distribution or upload to Google Play Store

### Mobile Build (iOS)

```bash
cd mobile
npm run build
# Follow EAS prompts
```

Outputs: IPA for TestFlight or App Store

## 🎯 Choosing Web vs Mobile

| Factor               | Web         | Mobile            |
| -------------------- | ----------- | ----------------- |
| **Development Time** | Faster      | Longer            |
| **Cross-Platform**   | Browser     | iOS + Android     |
| **Offline**          | Limited     | Full support      |
| **Native Feel**      | No          | Yes               |
| **Distribution**     | URL/Browser | App Stores        |
| **Performance**      | Good        | Excellent         |
| **Maintenance**      | 1 codebase  | 1 shared codebase |

### Recommendation:

1. **Start with Web** (faster iteration)
2. **Later add Mobile** (expand reach)
3. **Share Backend** (both use Flask API)
4. **Maintain unified Design** (same theme)

## 🔧 Configuration

### Web Theme Customization

Edit `src/App.css`:

```css
:root {
  --color-primary-600: #your-color;
  --bg-primary: #your-bg;
  /* Update other colors */
}
```

### Mobile Theme Customization

Edit `mobile/tailwind.config.js` and `mobile/src/utils/theme.js`

```javascript
// theme.js
export const Colors = {
  primary: { 600: "#your-color" },
  // ...
};
```

## 📊 Performance

### Web

- Lightweight CSS framework
- React optimization
- ~50KB (compressed, gzipped)

### Mobile

- Native performance
- Optimized for touch
- ~20-30MB app size (smaller with optimization)

## 📱 Responsive Design

### Web

Built-in responsive CSS media queries:

```css
@media (max-width: 768px) {
  /* Mobile styles */
}
```

### Mobile

Dimensions handled automatically by React Native

## 🔐 Security Notes

Both versions:

- Use HTTPS in production
- Validate file uploads
- Sanitize API responses
- Store files securely
- No sensitive data in localStorage

## 🚀 Deployment Checklist

### Web

- [ ] Build optimized: `npm run build`
- [ ] Test: `npm start`
- [ ] Update backend URL for production
- [ ] Enable HTTPS
- [ ] Set up monitoring
- [ ] Configure CDN

### Mobile

- [ ] Update app version in `app.json`
- [ ] Build for both platforms
- [ ] Test on real devices
- [ ] Update backend URL
- [ ] Sign APPs/IPAs
- [ ] Submit to stores

## 📞 Support & Resources

- React Web: https://react.dev/
- React Native: https://reactnative.dev/
- NativeWind: https://www.nativewind.dev/
- Expo: https://docs.expo.dev/
- Flask: https://flask.palletsprojects.com/

## 🎨 Design Resources

- Colors in use: See `Colors` object in mobile/src/utils/theme.js
- CSS Variables: See `:root` in src/App.css
- Icons: Using emoji (can be replaced with icon libraries)

## 📝 Next Steps

1. **Update Web Components** - Use new CSS utilities
2. **Test Mobile Build** - Run Expo app
3. **Deploy Web** - Build and host
4. **Publish Mobile** - Submit to app stores
5. **Monitor** - Setup analytics and error tracking
6. **Maintain** - Keep both versions updated

---

**Happy coding! 🚀**

For questions, refer to the backend documentation in `/backend/README_SETUP.md`
