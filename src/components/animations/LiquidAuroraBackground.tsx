import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';
import { detectPerformanceProfile } from '@/config/animationConfig';
import { hexToRgbTuple, readBrandRgbTuple } from '@/config/designTokens';

interface LiquidAuroraBackgroundProps {
  containerRef?: RefObject<HTMLElement | null>;
  accentColor?: string;
  className?: string;
}

interface SoftCloud {
  bx: number;
  by: number;
  radiusRatio: number;
  freqX: number;
  freqY: number;
  ampX: number;
  ampY: number;
  parallax: number;
  phase: number;
  rgb: string;
  alpha: number;
  useAccent?: boolean;
}

interface GlassBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  rgb: string;
  ring: boolean;
}

interface FlowMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  phase: number;
  rgb: string;
}

interface HoverTrailPoint {
  x: number;
  y: number;
  life: number;
  size: number;
  rgb: string;
}

interface SoftRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  rgb: string;
}

function lerpRgb(
  current: [number, number, number],
  target: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    current[0] + (target[0] - current[0]) * t,
    current[1] + (target[1] - current[1]) * t,
    current[2] + (target[2] - current[2]) * t,
  ];
}

export function LiquidAuroraBackground({
  containerRef,
  accentColor = '#167C80',
  className = 'renatus-aurora-canvas',
}: LiquidAuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetAccentRef = useRef<[number, number, number]>(hexToRgbTuple(accentColor));

  useEffect(() => {
    const [r, g, b] = hexToRgbTuple(accentColor, [22, 124, 128]);
    targetAccentRef.current = [
      Math.round(r * 0.72 + 22 * 0.28),
      Math.round(g * 0.72 + 124 * 0.28),
      Math.round(b * 0.72 + 128 * 0.28),
    ];
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const perf = detectPerformanceProfile();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    const primaryRgb = readBrandRgbTuple('--brand-primary-rgb', [16, 43, 70]);
    const secondaryRgb = readBrandRgbTuple('--brand-secondary-rgb', [22, 124, 128]);
    const accentRgb = readBrandRgbTuple('--brand-accent-rgb', [198, 165, 107]);
    const mistRgb = readBrandRgbTuple('--brand-mist-rgb', [123, 188, 192]);
    const softPalette = [secondaryRgb, mistRgb, accentRgb, primaryRgb];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isRunning = false;
    let currentAccent: [number, number, number] = [...targetAccentRef.current];

    let bubbles: GlassBubble[] = [];
    let motes: FlowMote[] = [];
    const hoverTrail: HoverTrailPoint[] = [];
    const ripples: SoftRipple[] = [];

    const clouds: SoftCloud[] = [
      { bx: 0.14, by: 0.2, radiusRatio: 0.35, freqX: 0.32, freqY: 0.25, ampX: 0.07, ampY: 0.06, parallax: 56, phase: 0.2, rgb: secondaryRgb, alpha: 0.18, useAccent: true },
      { bx: 0.86, by: 0.24, radiusRatio: 0.32, freqX: 0.24, freqY: 0.34, ampX: 0.06, ampY: 0.07, parallax: -46, phase: 1.9, rgb: accentRgb, alpha: 0.15 },
      { bx: 0.78, by: 0.82, radiusRatio: 0.36, freqX: 0.28, freqY: 0.22, ampX: 0.07, ampY: 0.05, parallax: 62, phase: 3.4, rgb: mistRgb, alpha: 0.17 },
      { bx: 0.22, by: 0.8, radiusRatio: 0.3, freqX: 0.23, freqY: 0.3, ampX: 0.05, ampY: 0.06, parallax: -38, phase: 4.8, rgb: primaryRgb, alpha: 0.08 },
    ];

    const pointer = {
      x: -999,
      y: -999,
      targetX: -999,
      targetY: -999,
      nx: 0,
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      lastTrailX: -999,
      lastTrailY: -999,
      hoverMix: 0,
      active: false,
    };

    const scrollState = {
      lastY: typeof window !== 'undefined' ? window.scrollY : 0,
      progress: 0,
      targetProgress: 0,
      velocity: 0,
      pendingDelta: 0,
    };

    const hostEl = containerRef?.current ?? canvas.parentElement;

    const updateScrollTarget = () => {
      if (!hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height * 0.5;
      const raw = (vh * 0.5 - center) / (vh * 0.75 + rect.height * 0.35);
      scrollState.targetProgress = Math.max(-1.2, Math.min(1.2, raw));
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - scrollState.lastY;
      scrollState.lastY = y;
      scrollState.pendingDelta += dy;
      updateScrollTarget();
    };

    const initScene = () => {
      const bubbleCount = width < 768 ? perf.auroraBubbleCount.mobile : perf.auroraBubbleCount.desktop;
      bubbles = Array.from({ length: bubbleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.14 - Math.random() * 0.22,
        radius: 9 + Math.random() * 22,
        depth: 0.5 + Math.random() * 0.85,
        swayAmp: 0.2 + Math.random() * 0.38,
        swayFreq: 0.55 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.18,
        rgb: softPalette[i % softPalette.length],
        ring: i % 3 === 0,
      }));

      const moteCount = width < 768 ? perf.auroraMoteCount.mobile : perf.auroraMoteCount.desktop;
      motes = Array.from({ length: moteCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.22,
        size: 1.8 + Math.random() * 2.2,
        depth: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rgb: softPalette[i % softPalette.length],
      }));
    };

    const resize = () => {
      if (!hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, perf.dprCap);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
      updateScrollTarget();
    };

    resize();

    const resizeObserver = hostEl ? new ResizeObserver(resize) : null;
    if (hostEl && resizeObserver) resizeObserver.observe(hostEl);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !hostEl || prefersReduced) return;
      const rect = hostEl.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointer.targetX = px;
      pointer.targetY = py;
      pointer.targetNx = (px / rect.width - 0.5) * 2;
      pointer.targetNy = (py / rect.height - 0.5) * 2;

      if (!pointer.active) {
        pointer.x = px;
        pointer.y = py;
      }
      pointer.active = true;

      if (!perf.lowPowerDevice) {
        const distMoved = Math.hypot(px - pointer.lastTrailX, py - pointer.lastTrailY);
        if (distMoved > 14) {
          pointer.lastTrailX = px;
          pointer.lastTrailY = py;
          hoverTrail.push({
            x: px,
            y: py,
            life: 1,
            size: 4 + Math.random() * 4,
            rgb: softPalette[Math.floor(Math.random() * softPalette.length)],
          });
          if (hoverTrail.length > 20) hoverTrail.shift();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!hostEl || prefersReduced || perf.lowPowerDevice) return;
      const rect = hostEl.getBoundingClientRect();
      const [r, g, b] = currentAccent.map(Math.round);
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 12,
        maxRadius: 210,
        alpha: 0.34,
        rgb: `${r}, ${g}, ${b}`,
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    };

    if (hostEl && !perf.isTouchPrimary) {
      hostEl.addEventListener('pointermove', onPointerMove, { passive: true });
      hostEl.addEventListener('pointerdown', onPointerDown, { passive: true });
      hostEl.addEventListener('pointerleave', onPointerLeave);
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    let time = 0;
    let lastNow = performance.now();

    const drawSoftAuroraClouds = (accentTupleStr: string) => {
      const baseDim = Math.max(width, height * 1.12);
      for (const c of clouds) {
        const cx =
          width * (c.bx + Math.sin(time * c.freqX + c.phase) * c.ampX) +
          pointer.nx * 24;
        const cy =
          height * (c.by + Math.cos(time * c.freqY + c.phase) * c.ampY) +
          pointer.ny * 18 +
          scrollState.progress * c.parallax;
        const radius = baseDim * c.radiusRatio * (1 + pointer.hoverMix * 0.035);
        const rgb = c.useAccent ? accentTupleStr : c.rgb;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${rgb}, ${c.alpha})`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${c.alpha * 0.42})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFlowingSilkWaves = (accentTupleStr: string) => {
      const scrollSurge = Math.min(1.2, Math.abs(scrollState.velocity) * 0.03);
      const waves = [
        {
          yRatio: 0.28,
          parallax: 32,
          amp1: 28 + scrollSurge * 14,
          amp2: 14,
          freq1: 0.003,
          freq2: 0.0062,
          speed: 0.65,
          phase: 0.4,
          fillTop: `rgba(${accentTupleStr}, ${0.1 + pointer.hoverMix * 0.025})`,
          fillBottom: `rgba(${mistRgb}, 0.015)`,
          stroke: `rgba(${accentTupleStr}, ${0.18 + pointer.hoverMix * 0.06})`,
        },
        {
          yRatio: 0.56,
          parallax: -24,
          amp1: 34 + scrollSurge * 16,
          amp2: 16,
          freq1: 0.0026,
          freq2: 0.0052,
          speed: -0.52,
          phase: 2.1,
          fillTop: `rgba(${accentRgb}, 0.09)`,
          fillBottom: `rgba(${secondaryRgb}, 0.015)`,
          stroke: `rgba(${accentRgb}, ${0.18 + pointer.hoverMix * 0.05})`,
        },
        {
          yRatio: 0.78,
          parallax: 38,
          amp1: 26 + scrollSurge * 12,
          amp2: 13,
          freq1: 0.0035,
          freq2: 0.0068,
          speed: 0.46,
          phase: 3.9,
          fillTop: `rgba(${mistRgb}, 0.1)`,
          fillBottom: `rgba(${primaryRgb}, 0.01)`,
          stroke: `rgba(${secondaryRgb}, ${0.16 + pointer.hoverMix * 0.05})`,
        },
      ];

      const step = Math.max(24, Math.round(width / 36));

      for (const w of waves) {
        const baseY =
          height * w.yRatio +
          scrollState.progress * w.parallax +
          pointer.ny * 8;
        const pts: { x: number; y: number }[] = [];

        for (let x = -step; x <= width + step; x += step) {
          let hoverLift = 0;
          if (pointer.hoverMix > 0.01) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const influence = Math.exp(-(dx * dx) / 26000) * Math.exp(-(dy * dy) / 36000);
            hoverLift = (dy >= 0 ? 1 : -1) * influence * 22 * pointer.hoverMix;
          }

          const y =
            baseY +
            Math.sin(x * w.freq1 + time * w.speed + w.phase) * w.amp1 +
            Math.cos(x * w.freq2 - time * w.speed * 0.7 + w.phase) * w.amp2 +
            hoverLift;
          pts.push({ x, y });
        }

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
        }
        ctx.lineTo(width + step, height + 20);
        ctx.lineTo(-step, height + 20);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(0, baseY - 60, 0, height);
        waveGrad.addColorStop(0, w.fillTop);
        waveGrad.addColorStop(0.55, w.fillBottom);
        waveGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = waveGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
        }
        ctx.strokeStyle = w.stroke;
        ctx.lineWidth = 1.4 + pointer.hoverMix * 0.3;
        ctx.stroke();
      }
    };

    const drawFlowMotesAndThreads = (dt: number, accentTupleStr: string) => {
      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx * dt + Math.sin(time * 0.65 + m.phase) * 0.12 * dt;
          m.y +=
            m.vy * dt +
            Math.cos(time * 0.55 + m.phase) * 0.1 * dt -
            scrollState.velocity * 0.1 * m.depth;

          if (pointer.active) {
            const dx = m.x - pointer.x;
            const dy = m.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 160) {
              const force = ((160 - dist) / 160) * 0.6 * dt;
              m.x += (dx / dist) * force;
              m.y += (dy / dist) * force;
            }
          }

          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
          if (m.y < -20) m.y = height + 20;
          if (m.y > height + 20) m.y = -20;
        }
      }

      const maxLinkDist = width < 768 ? 110 : 145;
      for (let i = 0; i < motes.length; i++) {
        const a = motes[i];
        for (let j = i + 1; j < motes.length; j++) {
          const b = motes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxLinkDist) {
            const strength = 1 - dist / maxLinkDist;
            ctx.strokeStyle = `rgba(${accentTupleStr}, ${strength * 0.13})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.hoverMix > 0.02) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < 190) {
            const strength = (1 - pDist / 190) * pointer.hoverMix;
            ctx.strokeStyle = `rgba(${accentRgb}, ${strength * 0.28})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const m of motes) {
        const pulse = 0.72 + Math.sin(time * 1.6 + m.phase) * 0.28;
        const pDist = pointer.hoverMix > 0.02 ? Math.hypot(m.x - pointer.x, m.y - pointer.y) : 999;
        const hoverBoost = pDist < 180 ? (1 - pDist / 180) * 0.5 * pointer.hoverMix : 0;

        ctx.fillStyle = `rgba(${m.rgb}, ${(0.14 + hoverBoost * 0.18) * pulse})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (3 + hoverBoost * 2), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${m.rgb}, ${Math.min(0.85, (0.46 + hoverBoost * 0.3) * pulse)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (1 + hoverBoost * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSoftGlassBubbles = (dt: number) => {
      for (const b of bubbles) {
        if (!prefersReduced) {
          b.x += (b.vx + Math.sin(time * b.swayFreq + b.phase) * b.swayAmp) * dt;
          b.y += b.vy * dt - scrollState.velocity * 0.14 * b.depth;

          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 175) {
              const push = ((175 - dist) / 175) * 0.8 * dt;
              b.x += (dx / dist) * push;
              b.y += (dy / dist) * push;
            }
          }

          if (b.y < -b.radius * 2) {
            b.y = height + b.radius * 2;
            b.x = Math.random() * width;
          } else if (b.y > height + b.radius * 2.5) {
            b.y = -b.radius * 2;
            b.x = Math.random() * width;
          }
          if (b.x < -b.radius * 2) b.x = width + b.radius * 2;
          if (b.x > width + b.radius * 2) b.x = -b.radius * 2;
        }

        const pDist = pointer.hoverMix > 0.02 ? Math.hypot(b.x - pointer.x, b.y - pointer.y) : 999;
        const hoverProximity = pDist < 200 ? (1 - pDist / 200) * pointer.hoverMix : 0;
        const radius = b.radius * (1 + hoverProximity * 0.2);
        const breath = 0.82 + Math.sin(time * 1.2 + b.phase) * 0.18;
        const alpha = Math.min(0.48, b.alpha * breath + hoverProximity * 0.18);

        const orbGrad = ctx.createRadialGradient(
          b.x - radius * 0.32,
          b.y - radius * 0.32,
          radius * 0.08,
          b.x,
          b.y,
          radius,
        );
        orbGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.86, alpha * 2)})`);
        orbGrad.addColorStop(0.55, `rgba(${b.rgb}, ${alpha * 0.55})`);
        orbGrad.addColorStop(1, `rgba(${b.rgb}, ${alpha * 0.06})`);

        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.88, alpha * 1.35)})`;
        ctx.lineWidth = (b.ring ? 1.25 : 0.85) + hoverProximity * 0.5;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.75, alpha * 1.75)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius * 0.72, Math.PI * 1.12, Math.PI * 1.56);
        ctx.stroke();
      }
    };

    const drawPointerHoverAndRipples = (dt: number, accentTupleStr: string) => {
      if (pointer.hoverMix > 0.01) {
        const auraRadius = 230;
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, auraRadius);
        aura.addColorStop(0, `rgba(${accentTupleStr}, ${0.18 * pointer.hoverMix})`);
        aura.addColorStop(0.38, `rgba(${accentRgb}, ${0.11 * pointer.hoverMix})`);
        aura.addColorStop(0.72, `rgba(${mistRgb}, ${0.05 * pointer.hoverMix})`);
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();

        const ringR = 24 + Math.sin(time * 2.5) * 3.5;
        ctx.strokeStyle = `rgba(${accentTupleStr}, ${0.22 * pointer.hoverMix})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = hoverTrail.length - 1; i >= 0; i--) {
        const tp = hoverTrail[i];
        tp.life -= 0.028 * dt;
        if (tp.life <= 0) {
          hoverTrail.splice(i, 1);
          continue;
        }
        const r = tp.size * (0.4 + tp.life * 0.8);
        const grad = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, r * 2);
        grad.addColorStop(0, `rgba(255, 255, 255, ${tp.life * 0.42})`);
        grad.addColorStop(0.45, `rgba(${tp.rgb}, ${tp.life * 0.24})`);
        grad.addColorStop(1, `rgba(${tp.rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, r * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 4 * dt;
        rp.alpha *= Math.pow(0.96, dt);
        if (rp.radius >= rp.maxRadius || rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(32, now - lastNow) / 16.667;
      lastNow = now;

      scrollState.velocity = scrollState.velocity * Math.pow(0.86, dt) + scrollState.pendingDelta * 0.22;
      scrollState.pendingDelta = 0;
      scrollState.progress += (scrollState.targetProgress - scrollState.progress) * Math.min(1, 0.12 * dt);

      if (!prefersReduced) {
        const speedBoost = 1 + Math.min(1.6, Math.abs(scrollState.velocity) * 0.04);
        time += 0.014 * dt * speedBoost;
      }

      currentAccent = lerpRgb(currentAccent, targetAccentRef.current, Math.min(1, 0.05 * dt));
      const accentTupleStr = `${Math.round(currentAccent[0])}, ${Math.round(currentAccent[1])}, ${Math.round(currentAccent[2])}`;

      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;
      pointer.nx += (pointer.targetNx - pointer.nx) * 0.09;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.09;
      const targetHoverMix = pointer.active ? 1 : 0;
      pointer.hoverMix += (targetHoverMix - pointer.hoverMix) * Math.min(1, 0.12 * dt);

      if (hostEl && !prefersReduced) {
        hostEl.style.setProperty('--aurora-scroll-p', scrollState.progress.toFixed(3));
        hostEl.style.setProperty('--aurora-hover-x', `${(pointer.nx * 50 + 50).toFixed(1)}%`);
        hostEl.style.setProperty('--aurora-hover-y', `${(pointer.ny * 50 + 50).toFixed(1)}%`);
      }

      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        drawSoftAuroraClouds(accentTupleStr);
        drawFlowingSilkWaves(accentTupleStr);
        drawFlowMotesAndThreads(dt, accentTupleStr);
        drawSoftGlassBubbles(dt);
        drawPointerHoverAndRipples(dt, accentTupleStr);
      }

      if (!prefersReduced && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (isRunning) return;
      if (prefersReduced) {
        renderFrame(performance.now());
        return;
      }
      if (isVisible && !document.hidden) {
        isRunning = true;
        lastNow = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      cancelAnimationFrame(rafId);
      isRunning = false;
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopLoop();
        renderFrame(performance.now());
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('scroll', onScroll);
      if (hostEl && !perf.isTouchPrimary) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerdown', onPointerDown);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
