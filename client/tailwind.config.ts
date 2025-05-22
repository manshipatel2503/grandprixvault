import type { Config } from 'tailwindcss';
import { designTokens } from './src/styles/tokens/config';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: designTokens.colors,
      spacing: designTokens.spacing,
      fontSize: designTokens.fontSize,
      fontFamily: designTokens.fontFamily,
      fontWeight: designTokens.fontWeight,
      lineHeight: designTokens.lineHeight,
    },
  },
  plugins: [],
};

export default config;
