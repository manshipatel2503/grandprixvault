/**
 * Design Tokens Configuration
 *
 * This file defines the project's design tokens including colors, spacing,
 * typography, border radius, shadows, and more. All values are mapped to CSS variables
 * to ensure consistent theming and easy customization.
 *
 * These tokens are used throughout the Tailwind config and the application
 * to maintain a unified design system.
 */
import { fontFamily } from 'tailwindcss/defaultTheme';

export const designTokens = {
  colors: {
    // Brand colors
    brand: {
      red: 'var(--color-brand-red)',
      'red-dark': 'var(--color-brand-red-dark)',
      'red-light': 'var(--color-brand-red-light)',
      black: 'var(--color-brand-black)',
      gray: 'var(--color-brand-gray)',
      silver: 'var(--color-brand-silver)',
      carbon: 'var(--color-brand-carbon)',
      yellow: 'var(--color-brand-yellow)',
      'yellow-light': 'var(--color-brand-yellow-light)',
      'high-light': 'var(--color-brand-highlight)',
    },

    // Interface colors
    background: 'var(--color-background)',
    foreground: 'var(--color-foreground)',
    card: 'var(--color-card)',
    'card-foreground': 'var(--color-card-foreground)',
    popover: 'var(--color-popover)',
    'popover-foreground': 'var(--color-popover-foreground)',
    primary: 'var(--color-primary)',
    'primary-foreground': 'var(--color-primary-foreground)',
    secondary: 'var(--color-secondary)',
    'secondary-foreground': 'var(--color-secondary-foreground)',
    muted: 'var(--color-muted)',
    'muted-foreground': 'var(--color-muted-foreground)',
    accent: 'var(--color-accent)',
    'accent-foreground': 'var(--color-accent-foreground)',
    destructive: 'var(--color-destructive)',
    'destructive-foreground': 'var(--color-destructive-foreground)',
    border: 'var(--color-border)',
    input: 'var(--color-input)',
    ring: 'var(--color-ring)',

    // Sidebar colors
    sidebar: {
      background: 'var(--color-sidebar-background)',
      foreground: 'var(--color-sidebar-foreground)',
      primary: 'var(--color-sidebar-primary)',
      'primary-foreground': 'var(--color-sidebar-primary-foreground)',
      accent: 'var(--color-sidebar-accent)',
      'accent-foreground': 'var(--color-sidebar-accent-foreground)',
      border: 'var(--color-sidebar-border)',
      ring: 'var(--color-sidebar-ring)',
    },
  },

  spacing: {
    px: 'var(--spacing-px)',
    0: 'var(--spacing-0)',
    0.5: 'var(--spacing-0-5)',
    1: 'var(--spacing-1)',
    1.5: 'var(--spacing-1-5)',
    2: 'var(--spacing-2)',
    2.5: 'var(--spacing-2-5)',
    3: 'var(--spacing-3)',
    3.5: 'var(--spacing-3-5)',
    4: 'var(--spacing-4)',
    5: 'var(--spacing-5)',
    6: 'var(--spacing-6)',
    8: 'var(--spacing-8)',
    10: 'var(--spacing-10)',
    12: 'var(--spacing-12)',
    16: 'var(--spacing-16)',
    20: 'var(--spacing-20)',
    24: 'var(--spacing-24)',
    32: 'var(--spacing-32)',
    40: 'var(--spacing-40)',
    48: 'var(--spacing-48)',
    56: 'var(--spacing-56)',
    64: 'var(--spacing-64)',
  },

  fontSize: {
    xs: 'var(--font-size-xs)',
    sm: 'var(--font-size-sm)',
    base: 'var(--font-size-base)',
    lg: 'var(--font-size-lg)',
    xl: 'var(--font-size-xl)',
    '2xl': 'var(--font-size-2xl)',
    '3xl': 'var(--font-size-3xl)',
    '4xl': 'var(--font-size-4xl)',
    '5xl': 'var(--font-size-5xl)',
  },

  fontFamily: {
    sans: ['Inter', ...fontFamily.sans],
  },

  fontWeight: {
    thin: 'var(--font-weight-thin)',
    extralight: 'var(--font-weight-extralight)',
    light: 'var(--font-weight-light)',
    normal: 'var(--font-weight-normal)',
    medium: 'var(--font-weight-medium)',
    semibold: 'var(--font-weight-semibold)',
    bold: 'var(--font-weight-bold)',
    extrabold: 'var(--font-weight-extrabold)',
    black: 'var(--font-weight-black)',
  },

  lineHeight: {
    none: 'var(--line-height-none)',
    tight: 'var(--line-height-tight)',
    snug: 'var(--line-height-snug)',
    normal: 'var(--line-height-normal)',
    relaxed: 'var(--line-height-relaxed)',
    loose: 'var(--line-height-loose)',
  },

  letterSpacing: {
    tighter: 'var(--letter-spacing-tighter)',
    tight: 'var(--letter-spacing-tight)',
    normal: 'var(--letter-spacing-normal)',
    wide: 'var(--letter-spacing-wide)',
    wider: 'var(--letter-spacing-wider)',
    widest: 'var(--letter-spacing-widest)',
  },

  borderRadius: {
    none: 'var(--radius-none)',
    sm: 'var(--radius-sm)',
    base: 'var(--radius-base)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
    xl: 'var(--radius-xl)',
    '2xl': 'var(--radius-2xl)',
    '3xl': 'var(--radius-3xl)',
    full: 'var(--radius-full)',
  },

  boxShadow: {
    sm: 'var(--shadow-sm)',
    base: 'var(--shadow-base)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)',
    xl: 'var(--shadow-xl)',
    '2xl': 'var(--shadow-2xl)',
    inner: 'var(--shadow-inner)',
    none: 'var(--shadow-none)',
  },

  zIndex: {
    0: 'var(--z-0)',
    10: 'var(--z-10)',
    20: 'var(--z-20)',
    30: 'var(--z-30)',
    40: 'var(--z-40)',
    50: 'var(--z-50)',
    auto: 'var(--z-auto)',
  },
} as const;
