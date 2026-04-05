// Dark Mode Professional Theme
export const Colors = {
  // Primary - Indigo
  primary: {
    50: '#f0f4ff',
    100: '#e0e9ff',
    200: '#c7d9ff',
    300: '#a4bfff',
    400: '#7c9aff',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
  },

  // Dark backgrounds
  dark: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Accent - Pink
  accent: {
    50: '#fdf2f8',
    100: '#fce7f3',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
  },

  // Status colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',

  // Background
  bg: {
    primary: '#0f172a',     // Very dark blue-gray (main bg)
    secondary: '#1e293b',   // Dark blue-gray (cards, sections)
    tertiary: '#334155',    // Medium dark blue-gray (elevated)
    hover: '#475569',       // Hover state
  },

  // Text
  text: {
    primary: '#f1f5f9',     // Almost white (main text)
    secondary: '#cbd5e1',   // Light gray (secondary text)
    tertiary: '#94a3b8',    // Medium gray (placeholder, hint)
    inverse: '#0f172a',     // Dark (on light backgrounds)
  },

  // Borders
  border: {
    light: '#475569',
    medium: '#64748b',
    dark: '#334155',
  },

  // Shadows (as strings for RN elevation)
  shadow: {
    sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 1, elevation: 1 },
    md: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 3 },
    lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 5, elevation: 5 },
    xl: { shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.35, shadowRadius: 10, elevation: 10 },
  },
};

export const Spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 999,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
};

export const FontWeights = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const LineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
};
