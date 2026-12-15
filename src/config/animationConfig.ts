import { RENATUS_TOKENS } from '@/config/designTokens';

export interface PerformanceProfile {
  reducedMotion: boolean;
  lowPowerDevice: boolean;
  isTouchPrimary: boolean;
  dprCap: number;
  heroParticleCount: { mobile: number; desktop: number };
  auroraMoteCount: { mobile: number; desktop: number };
  auroraBubbleCount: { mobile: number; desktop: number };
}

export const ANIMATION_CONFIG = {
  reveal: {
    defaultDurationMs: RENATUS_TOKENS.motion.durationMs,
    defaultDistancePx: 24,
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px',
  },
  spotlight: {
    defaultColor: 'rgba(22, 124, 128, 0.12)',
    darkColor: 'rgba(198, 165, 107, 0.16)',
    maxTiltDeg: 4.5,
  },
  tiltFrame: {
    defaultMaxTiltDeg: 4,
    perspectivePx: 1100,
    scaleOnHover: 1.012,
  },
  heroAssembly: {
    replayIntervalMs: 11000,
  },
  explorer: {
    slideIntervalMs: 6000,
  },
  countUp: {
    defaultDurationMs: 1250,
  },
} as const;

export function detectPerformanceProfile(): PerformanceProfile {
  if (typeof window === 'undefined') {
    return {
      reducedMotion: false,
      lowPowerDevice: false,
      isTouchPrimary: false,
      dprCap: 1.5,
      heroParticleCount: { mobile: 32, desktop: 78 },
      auroraMoteCount: { mobile: 14, desktop: 28 },
      auroraBubbleCount: { mobile: 10, desktop: 20 },
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchPrimary = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8;
  const saveData = Boolean(nav.connection?.saveData);
  const lowPowerDevice = saveData || cores <= 2 || memory <= 2;

  return {
    reducedMotion,
    lowPowerDevice,
    isTouchPrimary,
    dprCap: lowPowerDevice ? 1.25 : 2,
    heroParticleCount: lowPowerDevice
      ? { mobile: 18, desktop: 38 }
      : { mobile: 34, desktop: 84 },
    auroraMoteCount: lowPowerDevice
      ? { mobile: 8, desktop: 16 }
      : { mobile: 14, desktop: 30 },
    auroraBubbleCount: lowPowerDevice
      ? { mobile: 6, desktop: 12 }
      : { mobile: 10, desktop: 20 },
  };
}
