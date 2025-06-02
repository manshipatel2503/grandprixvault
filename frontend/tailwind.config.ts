import type { Config } from 'tailwindcss';
import { designTokens } from './src/styles/tokens/config';

export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: designTokens.colors,
      spacing: designTokens.spacing,
      fontSize: designTokens.fontSize,
      fontFamily: {
        sans: [...designTokens.fontFamily.sans],
      },
      fontWeight: designTokens.fontWeight,
      lineHeight: designTokens.lineHeight,
      boxShadow: designTokens.boxShadow,
      zIndex: designTokens.zIndex,
      letterSpacing: designTokens.letterSpacing,
      borderRadius: designTokens.borderRadius,

    },
  },
  plugins: [],
} satisfies Config;
