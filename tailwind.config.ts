import type { Config } from 'tailwindcss';

/**
 * Design tokens for Renatus Cancer Centre.
 * Active Tailwind v4 theme directives live in src/styles/index.css (@theme).
 * Exported here for TypeScript reference and programmatic styling consistency.
 */
export const designTokens = {
  colors: {
    navy: '#102B46',
    teal: '#167C80',
    softWhite: '#F5F8FA',
    pureWhite: '#FFFFFF',
    gold: '#C6A56B',
    darkText: '#273444',
    secondaryText: '#667085',
  },
  fontFamily: {
    serif: ['Playfair Display', 'Georgia', 'serif'],
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  },
  radii: {
    button: '8px',
    card: '14px',
    editorial: '16px',
  },
} as const;

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: designTokens.colors.navy,
        teal: designTokens.colors.teal,
        'soft-white': designTokens.colors.softWhite,
        gold: designTokens.colors.gold,
        ink: designTokens.colors.darkText,
        muted: designTokens.colors.secondaryText,
      },
      fontFamily: {
        serif: [...designTokens.fontFamily.serif],
        sans: [...designTokens.fontFamily.sans],
      },
    },
  },
};

export default config;
