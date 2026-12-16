import type { Config } from 'tailwindcss';

/**
 * Design tokens for Renatus Cancer Centre.
 * Active Tailwind v4 theme directives live in src/styles/index.css (@theme).
 * Exported here for TypeScript reference and programmatic styling consistency.
 */
export const designTokens = {
  colors: {
    navy: '#102B46',
    navyDeep: '#0B1F33',
    teal: '#167C80',
    tealDark: '#116265',
    pearlWhite: '#F5F8FA',
    softNeutral: '#E9EFF2',
    pureWhite: '#FFFFFF',
    gold: '#C6A56B',
    goldDeep: '#7D5F2B',
    primaryText: '#172B3A',
    secondaryText: '#4F6070',
    borderSubtle: '#D9E2E8',
  },
  fontFamily: {
    serif: ['Playfair Display', 'Georgia', 'serif'],
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  },
  radii: {
    button: '8px',
    card: '12px',
    editorial: '16px',
  },
  motion: {
    microMs: 180,
    standardMs: 340,
    revealMs: 620,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
} as const;

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: designTokens.colors.navy,
        'navy-deep': designTokens.colors.navyDeep,
        teal: designTokens.colors.teal,
        'teal-dark': designTokens.colors.tealDark,
        'soft-white': designTokens.colors.pearlWhite,
        'soft-neutral': designTokens.colors.softNeutral,
        gold: designTokens.colors.gold,
        'gold-deep': designTokens.colors.goldDeep,
        ink: designTokens.colors.primaryText,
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
