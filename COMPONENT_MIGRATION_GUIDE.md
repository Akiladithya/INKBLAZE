# Web Component Migration Guide

Transform your React components to use the new **professional dark mode aesthetic**.

---

## 🎯 Quick Examples

### Before & After

#### Landing Page

**Before:**

```jsx
// Old style - inline CSS
export default function LandingPage() {
  return (
    <div style={{ backgroundColor: "#f4f4f4", padding: "20px" }}>
      <h1 style={{ color: "#333", fontSize: "32px" }}>MCQ Master</h1>
      <button
        style={{ backgroundColor: "#444", color: "#fff", padding: "10px 20px" }}
      >
        Get Started
      </button>
    </div>
  );
}
```

**After:**

```jsx
// New style - CSS classes
export default function LandingPage() {
  return (
    <div className="bg-primary p-lg">
      <h1 className="text-primary">MCQ Master</h1>
      <button className="btn btn-primary btn-lg">Get Started</button>
    </div>
  );
}
```

**Result:**

- 👍 Cleaner JSX
- 👍 Consistent styling
- 👍 Professional look
- 👍 Easy theme changes

---

## 📋 Class Mapping Guide

### Colors

```jsx
// Text colors
<span className="text-primary">Dark Mode Light</span>           {/* #f1f5f9 */}
<span className="text-secondary">Slightly darker</span>        {/* #cbd5e1 */}
<span className="text-tertiary">Subtle gray</span>             {/* #94a3b8 */}

// Background colors
<div className="bg-primary">Very dark blue</div>              {/* #0f172a */}
<div className="bg-secondary">Dark gray-blue</div>             {/* #1e293b */}
<div className="bg-tertiary">Lighter gray-blue</div>           {/* #334155 */}
```

### Spacing

```jsx
// Padding: add "p-" prefix
<div className="p-xs">8px padding</div>        {/* --spacing-xs: 8px */}
<div className="p-sm">12px padding</div>       {/* --spacing-sm: 12px */}
<div className="p-md">16px padding</div>       {/* --spacing-md: 16px */}
<div className="p-lg">24px padding</div>       {/* --spacing-lg: 24px */}
<div className="p-xl">32px padding</div>       {/* --spacing-xl: 32px */}

// Margins: add "m-" prefix
<div className="m-md">16px margin</div>
<div className="m-lg">24px margin</div>
```

### Buttons

```jsx
// Base button
<button className="btn">Unstyled button</button>

// Variants
<button className="btn btn-primary">Primary (Indigo)</button>
<button className="btn btn-secondary">Secondary (Border)</button>
<button className="btn btn-outline">Outline (Transparent)</button>
<button className="btn btn-danger">Danger (Red)</button>

// Sizes
<button className="btn btn-sm btn-primary">Small</button>
<button className="btn btn-primary">Medium (default)</button>
<button className="btn btn-lg btn-primary">Large</button>

// States
<button className="btn btn-primary" disabled>Disabled</button>
<button className="btn btn-primary" onClick={...}>Clickable</button>

// Combined
<button className="btn btn-primary btn-lg">Large Primary Button</button>
```

### Cards

```jsx
// Base card
<div className="card">
  <h2>Card Title</h2>
  <p>Card content</p>
</div>

// Variants
<div className="card card-elevated">Elevated (more shadow)</div>
<div className="card card-outline">Outline (border, no shadow)</div>

// Combined
<div className="card card-elevated p-lg">
  <h3 className="text-primary m-md">Title</h3>
  <p className="text-secondary">Description</p>
</div>
```

### Flex Layout

```jsx
// Basic flex
<div className="flex">
  <span>Left</span>
  <span>Right</span>
</div>

// Vertical flex
<div className="flex flex-col">
  <span>Top</span>
  <span>Bottom</span>
</div>

// Centered
<div className="flex flex-center" style={{ height: '200px' }}>
  <img src="logo.png" alt="Logo" />
</div>

// Space between
<div className="flex flex-between">
  <h1>Title</h1>
  <button>Action</button>
</div>
```

### Forms

```jsx
// Input
<input
  type="text"
  className="input p-md"
  placeholder="Enter text..."
/>

// Form group
<div className="form-group">
  <label className="form-label">Email</label>
  <input type="email" className="input" />
</div>

// With error
<div className="form-group">
  <label className="form-label">Password</label>
  <input type="password" className="input" />
  <div className="form-helpertext form-error">
    Password is required
  </div>
</div>
```

### Animations

```jsx
// Fade in
<div className="animate-fade">Content fades in</div>

// Slide up
<div className="animate-slide-up">Content slides up</div>

// Pulse
<div className="animate-pulse">Loading indicator...</div>
```

---

## 🔄 Step-by-Step Migration

### Step 1: Update HTML Structure

Change inline styles to classes:

```jsx
// ❌ Before
<div style={{ padding: '20px', backgroundColor: '#1e293b' }}>

// ✅ After
<div className="p-lg bg-secondary">
```

### Step 2: Use CSS Variables (if needed)

For complex styling, use CSS variables:

```jsx
// In component
<div style={{ fontSize: 'var(--font-2xl)', color: 'var(--text-primary)' }}>
  Title
</div>

// Or better, add to App.css:
.myCustomClass {
  font-size: var(--font-2xl);
  color: var(--text-primary);
}
```

### Step 3: Color Mapping

```
Old Color    →    New Class
#333         →    text-primary
#666         →    text-secondary
#999         →    text-tertiary
#f4f4f4      →    bg-secondary
#fff         →    text-primary
#444 (#btn)  →    btn btn-primary
```

### Step 4: Test & Verify

1. Run `npm start`
2. Check all pages look good
3. Verify colors are readable (dark text on dark background)
4. Test responsive on mobile

---

## 📱 Complete Component Examples

### Example 1: Simple Card Component

**Before:**

```jsx
export function Card({ title, children }) {
  return (
    <div
      style={{
        backgroundColor: "#1e293b",
        borderRadius: "8px",
        padding: "20px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        marginBottom: "16px",
      }}
    >
      <h3 style={{ color: "#f1f5f9", marginBottom: "10px" }}>{title}</h3>
      <div style={{ color: "#cbd5e1" }}>{children}</div>
    </div>
  );
}
```

**After:**

```jsx
export function Card({ title, children }) {
  return (
    <div className="card m-md">
      <h3 className="text-primary m-sm">{title}</h3>
      <div className="text-secondary">{children}</div>
    </div>
  );
}
```

### Example 2: Upload Form

**Before:**

```jsx
export function UploadForm() {
  return (
    <div style={{ padding: "24px", backgroundColor: "#1e293b" }}>
      <h2 style={{ color: "#f1f5f9" }}>Upload Document</h2>

      <input
        type="file"
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "16px",
          backgroundColor: "#0f172a",
          border: "1px solid #475569",
          color: "#f1f5f9",
        }}
      />

      <button
        style={{
          marginTop: "16px",
          padding: "12px 24px",
          backgroundColor: "#4f46e5",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Upload
      </button>
    </div>
  );
}
```

**After:**

```jsx
export function UploadForm() {
  return (
    <div className="card p-lg m-lg">
      <h2 className="text-primary m-md">Upload Document</h2>

      <input type="file" className="input m-md" />

      <button className="btn btn-primary m-md">Upload</button>
    </div>
  );
}
```

### Example 3: List Display

**Before:**

```jsx
export function ResultsList({ items }) {
  return (
    <div style={{ backgroundColor: "#0f172a", padding: "24px" }}>
      <h2 style={{ color: "#f1f5f9" }}>Results</h2>
      <div>
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              backgroundColor: "#1e293b",
              padding: "16px",
              marginBottom: "12px",
              borderRadius: "8px",
              borderLeft: "4px solid #6366f1",
            }}
          >
            <h4 style={{ color: "#f1f5f9" }}>{item.title}</h4>
            <p style={{ color: "#cbd5e1" }}>{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**After:**

```jsx
export function ResultsList({ items }) {
  return (
    <div className="bg-primary p-lg">
      <h2 className="text-primary m-md">Results</h2>
      <div>
        {items.map((item, i) => (
          <div
            key={i}
            className="card m-sm"
            style={{ borderLeft: "4px solid var(--color-primary-600)" }}
          >
            <h4 className="text-primary">{item.title}</h4>
            <p className="text-secondary">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 🎨 Advanced: CSS Modules with Classes

For complex, unique component styles, combine CSS modules:

**MyComponent.module.css:**

```css
.container {
  background-color: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  animation: slideIn var(--transition-normal);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

**MyComponent.js:**

```jsx
import styles from "./MyComponent.module.css";

export function MyComponent() {
  return (
    <div className={`${styles.container} m-lg`}>
      Combined CSS Module + Classes
    </div>
  );
}
```

---

## 📝 Migration Checklist

Use this checklist to migrate each component:

- [ ] **Spacing:** Replace inline padding/margin with classes
- [ ] **Colors:** Replace hex colors with CSS classes
- [ ] **Buttons:** Update to `.btn .btn-primary` format
- [ ] **Cards:** Wrap in `.card` class
- [ ] **Text:** Use `.text-primary`, `.text-secondary`
- [ ] **Responsive:** Add media query classes if needed
- [ ] **Animations:** Add `.animate-*` classes
- [ ] **Test:** Run app and verify layout
- [ ] **Verify:** Check all colors readable
- [ ] **Document:** Add comments explaining unusual styles

---

## 🚀 Migration Order (Recommended)

1. **LandingPage** - Simple colors & buttons
2. **UploadPage** - Forms & basic layout
3. **MCQsPage** - Lists & cards
4. **HighlightedPage** - Results display
5. **HistoryPage** - Complex lists

This order goes from simplest to most complex!

---

## ❓ Common Questions

**Q: Should I remove old CSS files?**
A: Yes, once migrated. Old component CSS is no longer needed.

**Q: Can I use inline styles with classes?**
A: Yes, for unique styles. Classes first, inline second.

**Q: How do I change the theme?**
A: Edit CSS variables in `src/App.css` `:root` section.

**Q: Are components responsive?**
A: Yes, media queries in App.css handle mobile layout.

**Q: Can I use CSS-in-JS libraries?**
A: Sure, but App.css classes are simpler.

---

## 📚 Reference

**All Available Classes:**

- Colors: `text-primary`, `text-secondary`, `text-tertiary`, `bg-primary`, `bg-secondary`, `bg-tertiary`
- Spacing: `p-xs`, `p-sm`, `p-md`, `p-lg`, `p-xl`, `m-xs`, `m-sm`, `m-md`, `m-lg`, `m-xl`
- Buttons: `btn`, `btn-primary`, `btn-secondary`, `btn-outline`, `btn-danger`, `btn-sm`, `btn-lg`
- Cards: `card`, `card-elevated`, `card-outline`
- Forms: `input`, `form-group`, `form-label`, `form-helpertext`, `form-error`
- Layout: `flex`, `flex-col`, `flex-center`, `flex-between`
- Animations: `animate-fade`, `animate-slide-up`, `animate-pulse`

See `src/App.css` for complete reference with all values.

---

**Happy Migrating!** 🎨✨

Once migrated, your app will have a beautiful professional look across all pages!
