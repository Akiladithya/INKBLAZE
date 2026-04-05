/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark Mode Professional Theme
        primary: {
          50: "#f0f4ff",
          100: "#e0e9ff",
          200: "#c7d9ff",
          300: "#a4bfff",
          400: "#7c9aff",
          500: "#6366f1", // Indigo
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
        dark: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
        accent: {
          50: "#fdf2f8",
          100: "#fce7f3",
          500: "#ec4899", // Pink
          600: "#db2777",
          700: "#be185d",
        },
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444",
        bg: {
          primary: "#0f172a",    // Very dark blue-gray
          secondary: "#1e293b",  // Dark blue-gray
          tertiary: "#334155",   // Medium dark blue-gray
        },
        text: {
          primary: "#f1f5f9",    // Almost white
          secondary: "#cbd5e1",  // Light gray
          tertiary: "#94a3b8",   // Medium gray
        },
      },
      spacing: {
        xs: "8px",
        sm: "12px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
      },
      fontSize: {
        xs: ["12px", "16px"],
        sm: ["14px", "20px"],
        base: ["16px", "24px"],
        lg: ["18px", "28px"],
        xl: ["20px", "30px"],
        "2xl": ["24px", "32px"],
        "3xl": ["30px", "36px"],
        "4xl": ["36px", "40px"],
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.25)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.35)",
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};
