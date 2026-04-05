# 🚀 MCQ Master - Quick Reference Card

## ⚡ Quick Start Commands

### Start Web App

```bash
npm install
npm start
# http://localhost:3000 (Dark theme applied!)
```

### Start Mobile App

```bash
cd mobile
npm install
npm start
# Scan QR code or press 'a' for Android, 'i' for iOS
```

### Start Backend

```bash
cd backend
python app.py
# http://localhost:5000
```

---

## 🎨 Dark Theme Colors

```
Primary:    #6366f1 (Indigo)     - Buttons, links, headers
Accent:     #ec4899 (Pink)        - Highlights, hover states
Success:    #10b981 (Green)       - Confirmation messages
Error:      #ef4444 (Red)         - Error states
BG Primary: #0f172a (Dark Blue)   - Main background
Text:       #f1f5f9 (Almost White) - Main text
```

**Update Global Theme:**

- Web: Edit `/src/App.css` `:root` section
- Mobile: Edit `/mobile/src/utils/theme.js`

---

## 📚 Documentation Map

```
START HERE → DESIGN_AESTHETIC_GUIDE.md
                    ↓
         Choose your path:
         ├─ WEB_ONLY → COMPONENT_MIGRATION_GUIDE.md
         ├─ MOBILE → mobile/README.md
         ├─ BOTH → WEB_MOBILE_GUIDE.md
         └─ COMPLETE → COMPLETE_SETUP_INDEX.md
```

| Document                                                     | Purpose                     | Time   |
| ------------------------------------------------------------ | --------------------------- | ------ |
| [DESIGN_AESTHETIC_GUIDE.md](DESIGN_AESTHETIC_GUIDE.md)       | Overview of everything      | 8 min  |
| [WEB_MOBILE_GUIDE.md](WEB_MOBILE_GUIDE.md)                   | Detailed web + mobile guide | 15 min |
| [COMPONENT_MIGRATION_GUIDE.md](COMPONENT_MIGRATION_GUIDE.md) | Update web components       | 10 min |
| [COMPLETE_SETUP_INDEX.md](COMPLETE_SETUP_INDEX.md)           | Master index & navigation   | 5 min  |
| [TRANSFORMATION_SUMMARY.md](TRANSFORMATION_SUMMARY.md)       | What changed & why          | 10 min |
| [mobile/README.md](mobile/README.md)                         | Mobile app setup            | 15 min |
| [backend/README_SETUP.md](backend/README_SETUP.md)           | Backend configuration       | 10 min |

---

## 🌐 Web CSS Classes

### Text Colors

```css
.text-primary       /* #f1f5f9 - Main text */
.text-secondary     /* #cbd5e1 - Lighter text */
.text-tertiary      /* #94a3b8 - Subtle text */
```

### Background Colors

```css
.bg-primary         /* #0f172a - Main background */
.bg-secondary       /* #1e293b - Cards, containers */
.bg-tertiary        /* #334155 - Hover states */
```

### Buttons

```css
.btn                            /* Base style */
.btn-primary                    /* Indigo button */
.btn-secondary                  /* Bordered button */
.btn-outline                    /* Transparent button */
.btn-danger                     /* Red button */
.btn-sm / .btn-lg              /* Sizes */
```

### Spacing

```css
.p-md, .p-lg, .m-md, .m-lg    /* Padding/Margin */
/* Values: xs(8px), sm(12px), md(16px), lg(24px), xl(32px), 2xl(48px) */
```

### Components

```css
.card                           /* Container */
.card-elevated                  /* With shadow */
.card-outline                   /* With border */
.input                          /* Form input */
.flex, .flex-col, .flex-center /* Flex layouts */
```

### Animations

```css
.animate-fade                   /* Fade in */
.animate-slide-up              /* Slide up */
.animate-pulse                 /* Loading pulse */
```

---

## 📱 Mobile Component Usage

### Using Theme Colors

```javascript
import { Colors, Spacing, FontSizes } from "../utils/theme";

<View
  style={{
    backgroundColor: Colors.bg.primary,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  }}
>
  <Text style={{ color: Colors.text.primary }}>Hello</Text>
</View>;
```

### Using Buttons

```javascript
import Button from "../components/Button";

<Button title="Click me" variant="primary" onPress={() => handlePress()} />;
```

### Using Cards

```javascript
import Card from "../components/Card";

<Card variant="elevated">
  <Text>Card content</Text>
</Card>;
```

---

## 🔗 API Endpoints

**Backend runs on:** `http://localhost:5000`

### Health Check

```
GET /health
Response: { "status": "healthy" }
```

### Highlight Text

```
POST /highlight-text
Body: FormData(file: PDF/DOCX)
Response: { "highlighted_text": [...], "status": "success" }
```

### Generate MCQs

```
POST /generate-mcqs
Body: FormData(file: PDF/DOCX, num_questions: int)
Response: { "mcqs": [...], "status": "success" }
```

**Web API Client:** `/src/services/api.js`
**Mobile API Client:** `/mobile/src/services/api.js`

---

## 📁 Key Files

| Path                          | Purpose                       | Edit For         |
| ----------------------------- | ----------------------------- | ---------------- |
| `/src/App.css`                | Web theme colors & components | Styling          |
| `/src/services/api.js`        | Web backend connection        | API changes      |
| `/mobile/src/utils/theme.js`  | Mobile colors & spacing       | Mobile styling   |
| `/mobile/src/services/api.js` | Mobile backend connection     | Mobile API       |
| `/backend/app.py`             | Flask routes                  | Endpoints        |
| `/backend/utils.py`           | PDF/Word processing           | Processing logic |

---

## 🎯 Common Tasks

### Change Primary Color

**Web:**

```css
/* In /src/App.css */
:root {
  --color-primary-600: #your-color;
}
```

**Mobile:**

```javascript
// In /mobile/src/utils/theme.js
primary: { 600: '#your-color' }
```

### Add New Web Component

```css
/* Add to /src/App.css */
.my-component {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  padding: var(--spacing-lg);
}
```

### Update Component to Use New CSS

```jsx
// Before
<div style={{ color: '#333', padding: '20px' }}>

// After
<div className="text-primary p-lg">
```

### Test Backend Connection

**Web console:**

```javascript
fetch("http://localhost:5000/health")
  .then((r) => r.json())
  .then((d) => console.log(d));
```

**Mobile Expo console:**

```javascript
import { api } from "./services/api";
api.get("/health").then(console.log);
```

---

## ⚙️ Configuration

### Web Environment

```bash
# .env.local (optional)
REACT_APP_API_URL=http://localhost:5000
```

### Mobile Environment

```bash
# Create .env or .env.local in /mobile
EXPO_PUBLIC_API_URL=http://localhost:5000
# Note: Android emulator uses http://10.0.2.2:5000
```

### Backend Configuration

```python
# /backend/config.py
MAX_FILE_SIZE = 16 * 1024 * 1024  # 16 MB
ALLOWED_EXTENSIONS = {'pdf', 'docx', 'doc'}
DEBUG = True  # Set False in production
```

---

## 🐛 Troubleshooting

### Web App Not Updating Styles?

```bash
# Hard refresh browser
Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# Clear cache
npm start -- --reset-cache
```

### Mobile App Won't Connect?

```bash
# Check backend is running
cd backend && python app.py

# Use tunnel mode
cd mobile && npm start -- --tunnel
```

### File Upload Fails?

1. Check file size < 16 MB
2. Format is PDF or DOCX
3. Backend is running
4. Network connection OK

### Colors Look Wrong?

1. Check CSS variables defined
2. Hard refresh browser
3. Verify color hex codes
4. Check contrast ratios

---

## 📊 Platform Comparison

| Feature            | Web         | Mobile      |
| ------------------ | ----------- | ----------- |
| **Development**    | Fast        | Moderate    |
| **Deploy**         | URL/Hosting | App Stores  |
| **Users**          | Browser     | iOS/Android |
| **Native UI**      | No          | Yes         |
| **Performance**    | Good        | Excellent   |
| **Offline**        | Limited     | Full        |
| **Time to Market** | 1-2 weeks   | 1-2 months  |

---

## 🚀 Deployment Checklist

### Web

- [ ] Update API URL for production
- [ ] Run `npm run build`
- [ ] Test production build
- [ ] Deploy to hosting (Vercel, Netlify, etc.)
- [ ] Set up custom domain
- [ ] Enable HTTPS
- [ ] Set up monitoring

### Mobile

- [ ] Update API URL
- [ ] Update version in `app.json`
- [ ] Build: `cd mobile && npm run build`
- [ ] Sign app (APK/IPA)
- [ ] Test on real devices
- [ ] Submit to stores
- [ ] Monitor crashes

---

## 📞 Getting Help

1. **Check Documentation**
   - Is it in DESIGN_AESTHETIC_GUIDE.md? ✅
   - Is it in WEB_MOBILE_GUIDE.md? ✅
   - Check COMPONENT_MIGRATION_GUIDE.md? ✅

2. **Search Code**
   - Look for similar examples in components
   - Check comments in code files
   - Review App.css for CSS variables

3. **Common Issues**
   - Check troubleshooting sections
   - Verify setup steps completed
   - Test backend connection
   - Check console for errors

---

## 💾 Quick File Links

**READ FIRST:**

- [DESIGN_AESTHETIC_GUIDE.md](DESIGN_AESTHETIC_GUIDE.md) ⭐ START HERE

**SETUP GUIDES:**

- [WEB_MOBILE_GUIDE.md](WEB_MOBILE_GUIDE.md)
- [mobile/README.md](mobile/README.md)
- [backend/README_SETUP.md](backend/README_SETUP.md)

**NAVIGATION:**

- [COMPLETE_SETUP_INDEX.md](COMPLETE_SETUP_INDEX.md)

**CODE MIGRATION:**

- [COMPONENT_MIGRATION_GUIDE.md](COMPONENT_MIGRATION_GUIDE.md)

**OVERVIEW:**

- [TRANSFORMATION_SUMMARY.md](TRANSFORMATION_SUMMARY.md)

---

## ✅ What's Included

### ✨ NEW Features

- Professional dark mode theme (web & mobile)
- Modern CSS variable system
- 5 complete mobile screens
- Reusable components (Button, Card)
- Theme utilities
- Complete documentation

### ✅ Ready to Use

- Flask backend with endpoints
- API clients (web & mobile)
- File upload functionality
- MCQ generation
- Text highlighting
- Result sharing
- History tracking

### 📦 Production Ready

- Error handling
- Input validation
- Loading states
- Responsive design
- Mobile optimization
- Security basics

---

## 🎉 You're Ready!

Everything is set up and documented.

**Next step:** Open [DESIGN_AESTHETIC_GUIDE.md](DESIGN_AESTHETIC_GUIDE.md) and start building!

---

**Happy coding! 🚀✨**

_Last Updated: April 5, 2026 | Version 2.0_
