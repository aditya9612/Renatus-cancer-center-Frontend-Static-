/**
 * Centralized design tokens for Renatus Cancer Centre.
 * Matches Tailwind v4 theme variables and supplies runtime RGB/hex tokens
 * for Canvas and interactive motion components without hardcoding colors.
 */
export const RENATUS_TOKENS = {
  colors: {
    primary: '#102B46',
    primaryDeep: '#0B1F33',
    secondary: '#167C80',
    secondaryDark: '#116265',
    accent: '#C6A56B',
    accentLight: '#DFC796',
    softWhite: '#F5F8FA',
    pureWhite: '#FFFFFF',
    ink: '#273444',
    muted: '#667085',
    borderSubtle: '#E2E8F0',
    mistTeal: '#7BBCC0',
  },
  rgb: {
    primary: '16, 43, 70',
    secondary: '22, 124, 128',
    accent: '198, 165, 107',
    mistTeal: '123, 188, 192',
    pearl: '245, 248, 250',
  },
  motion: {
    durationMs: 650,
    easingCss: 'cubic-bezier(0.22, 1, 0.36, 1)',
    easingTuple: [0.22, 1, 0.36, 1] as const,
  },
} as const;

export const PATHWAY_ACCENTS: Record<string, string> = {
  'medical-oncology': '#167C80',
  'breast-cancer': '#1F6E8C',
  'breast-surgery': '#102B46',
  'cancer-prevention': '#2B8A7E',
  nutrition: '#9B7B43',
  'mental-health': '#3B6E8C',
  physiotherapy: '#1D7874',
};

export function readBrandRgbTuple(varName: string, fallback: [number, number, number]): string {
  if (typeof window === 'undefined') return fallback.join(', ');
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return val || fallback.join(', ');
}

export function hexToRgbTuple(hex: string | undefined, fallback: [number, number, number] = [22, 124, 128]): [number, number, number] {
  if (!hex) return fallback;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return fallback;
}
