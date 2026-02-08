/**
 * Benediction Logistics — Design Tokens
 * =======================================
 * Brand-consistent design tokens derived from the company logo.
 *
 * Primary brand color: Warm Orange (#D07B2F)
 * Brand personality: Fast, reliable, professional, trustworthy
 * Established: Since 2016
 */

// ─── Color Palette ───────────────────────────────────────────────────────────

export const colors = {
  /** Primary brand orange — extracted from logo */
  primary: {
    50: "#FEF7ED",
    100: "#FCECD6",
    200: "#F9D5AC",
    300: "#F5B878",
    400: "#EF9642",
    500: "#D07B2F", // ← brand primary
    600: "#B86420",
    700: "#994D1B",
    800: "#7D3E1D",
    900: "#66341B",
    950: "#38190B",
  },

  /** Neutral warm grays — consistent with the warm brand tone */
  neutral: {
    50: "#FAFAF8",
    100: "#F5F4F1",
    200: "#E8E6E1",
    300: "#D6D3CC",
    400: "#ADA89E",
    500: "#8A8478",
    600: "#6E6A5E",
    700: "#5A574D",
    800: "#4A4840",
    900: "#2D2B26",
    950: "#1A1915",
  },

  /** Dark charcoal — for text, headers, and high-contrast elements */
  dark: {
    DEFAULT: "#1A1915",
    light: "#2D2B26",
    muted: "#4A4840",
  },

  /** Light / off-white — warm backgrounds */
  light: {
    DEFAULT: "#FEFDFB",
    warm: "#FEF7ED",
    muted: "#F5F4F1",
  },

  /** Accent — complementary deep teal for CTAs and highlights */
  accent: {
    50: "#EEFBF7",
    100: "#D5F5EB",
    200: "#AEE9D8",
    300: "#79D7C0",
    400: "#44BEA3",
    500: "#23A389",
    600: "#168470",
    700: "#136A5B",
    800: "#13544A",
    900: "#12463E",
    950: "#062924",
  },

  /** Semantic colors */
  success: {
    light: "#D1FAE5",
    DEFAULT: "#16A34A",
    dark: "#14532D",
  },
  warning: {
    light: "#FEF3C7",
    DEFAULT: "#EAB308",
    dark: "#713F12",
  },
  error: {
    light: "#FEE2E2",
    DEFAULT: "#DC2626",
    dark: "#7F1D1D",
  },
  info: {
    light: "#DBEAFE",
    DEFAULT: "#2563EB",
    dark: "#1E3A8A",
  },

  /** Static */
  white: "#FFFFFF",
  black: "#000000",
} as const;

// ─── Typography ──────────────────────────────────────────────────────────────

export const typography = {
  /** Font families */
  fontFamily: {
    heading: "'Poppins', sans-serif", // Bold, modern — mirrors "LOGISTICS" feel
    body: "'Inter', sans-serif", // Clean, highly readable
    mono: "'Geist Mono', 'Fira Code', monospace",
  },

  /** Font sizes (rem) */
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
    "6xl": "3.75rem", // 60px
    "7xl": "4.5rem", // 72px
  },

  /** Font weights */
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  /** Line heights */
  lineHeight: {
    none: 1,
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  /** Letter spacing */
  letterSpacing: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0em",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em", // For uppercase "LOGISTICS" style headings
  },
} as const;

// ─── Spacing & Layout ────────────────────────────────────────────────────────

export const spacing = {
  px: "1px",
  0: "0",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  3.5: "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  7: "1.75rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  14: "3.5rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  28: "7rem",
  32: "8rem",
  36: "9rem",
  40: "10rem",
  48: "12rem",
  56: "14rem",
  64: "16rem",
} as const;

// ─── Border Radius ───────────────────────────────────────────────────────────

export const borderRadius = {
  none: "0",
  sm: "0.25rem",
  DEFAULT: "0.5rem",
  md: "0.625rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.25rem",
  "3xl": "1.5rem",
  full: "9999px",
} as const;

// ─── Shadows ─────────────────────────────────────────────────────────────────

export const shadows = {
  sm: "0 1px 2px 0 rgba(26, 25, 21, 0.05)",
  DEFAULT: "0 1px 3px 0 rgba(26, 25, 21, 0.1), 0 1px 2px -1px rgba(26, 25, 21, 0.1)",
  md: "0 4px 6px -1px rgba(26, 25, 21, 0.1), 0 2px 4px -2px rgba(26, 25, 21, 0.1)",
  lg: "0 10px 15px -3px rgba(26, 25, 21, 0.1), 0 4px 6px -4px rgba(26, 25, 21, 0.1)",
  xl: "0 20px 25px -5px rgba(26, 25, 21, 0.1), 0 8px 10px -6px rgba(26, 25, 21, 0.1)",
  "2xl": "0 25px 50px -12px rgba(26, 25, 21, 0.25)",
  /** Brand glow effect using primary color */
  glow: "0 0 20px rgba(208, 123, 47, 0.3)",
  "glow-lg": "0 0 40px rgba(208, 123, 47, 0.4)",
  none: "none",
} as const;

// ─── Transitions ─────────────────────────────────────────────────────────────

export const transitions = {
  duration: {
    fast: "150ms",
    DEFAULT: "200ms",
    slow: "300ms",
    slower: "500ms",
  },
  easing: {
    DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
} as const;

// ─── Breakpoints ─────────────────────────────────────────────────────────────

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ─── Z-Index Scale ───────────────────────────────────────────────────────────

export const zIndex = {
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  overlay: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
} as const;

// ─── Brand Constants ─────────────────────────────────────────────────────────

export const brand = {
  name: "Benediction",
  tagline: "Logistics By Benediction",
  since: 2016,
  logo: "/images/logo.png",
  description:
    "Fast, reliable logistics and delivery services. Trusted since 2016.",
} as const;
