import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

interface HeroMotionBackgroundProps {
  containerRef?: RefObject<HTMLElement | null>;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
  alpha: number;
}

interface SpaceParticle {
  x: number;
  y: number;
  z: number;
  baseY: number;
  vx: number;
  vz: number;
  size: number;
  color: string;
  phase: number;
}

interface FloatingSolid3D {
  x: number;
  y: number;
  z: number;
  radius: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  bobPhase: number;
  color: string;
  kind: 'octahedron' | 'prism';
}

interface CursorTrailPoint {
  x: number;
  y: number;
  life: number;
  size: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Renatus Cancer Centre atmospheric palette (RGB tuples):
 * Deep Navy Mist, Clinical Teal, Soft Luminous Teal, Warm Champagne Gold.
 */
const RENATUS_PALETTE = [
  '22, 124, 128',   // Renatus Teal (#167C80)
  '98, 184, 188',   // Soft Luminous Teal
  '198, 165, 107',  // Renatus Champagne Gold (#C6A56B)
  '144, 178, 210',  // Soft Slate-Navy Highlight
];

function rotate3D(p: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y1 = p.y * cx - p.z * sx;
  const z1 = p.y * sx + p.z * cx;

  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x2 = p.x * cy + z1 * sy;
  const z2 = -p.x * sy + z1 * cy;

  if (rz === 0) return { x: x2, y: y1, z: z2 };

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

function project(p: Vec3, cx: number, cy: number, fov: number, camZ: number): Projected | null {
  const depth = camZ + p.z;
  if (depth <= 70) return null;
  const scale = fov / depth;
  const alpha = Math.max(0.05, Math.min(1, 1.12 - depth / 1380));
  return {
    x: cx + p.x * scale,
    y: cy + p.y * scale,
    z: depth,
    scale,
    alpha,
  };
}

function subVec(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1, z: 0 },
];

const OCTA_FACES: [number, number, number][] = [
  [0, 2, 1],
  [0, 3, 2],
  [0, 4, 3],
  [0, 1, 4],
  [5, 1, 2],
  [5, 2, 3],
  [5, 3, 4],
  [5, 4, 1],
];

const PRISM_VERTS: Vec3[] = [
  { x: 0, y: -1.12, z: 0 },
  { x: 0.92, y: 0.34, z: 0.62 },
  { x: -0.92, y: 0.34, z: 0.62 },
  { x: 0, y: 0.34, z: -1.0 },
  { x: 0, y: 1.2, z: 0 },
];

const PRISM_FACES: [number, number, number][] = [
  [0, 2, 1],
  [0, 3, 2],
  [0, 1, 3],
  [4, 1, 2],
  [4, 2, 3],
  [4, 3, 1],
];

/**
 * Calm, dignity-first 3D background motion canvas and CSS architectural depth stage
 * adapted for Renatus Cancer Centre's navy, teal, and champagne gold palette.
 * Strictly non-interactive in layout (`pointer-events-none`, `aria-hidden`), pauses
 * completely when outside the viewport or tab-hidden, simplifies on mobile, and
 * honours `prefers-reduced-motion`.
 */
export function HeroMotionBackground({ containerRef }: HeroMotionBackgroundProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [isInViewport, setIsInViewport] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const finePointerQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(hover: hover) and (pointer: fine)')
        : null;

    let prefersReduced = motionQuery?.matches ?? false;
    let hasFinePointer = finePointerQuery?.matches ?? false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    let particles: SpaceParticle[] = [];
    let solids: FloatingSolid3D[] = [];
    const trail: CursorTrailPoint[] = [];
    const shockwaves: Shockwave[] = [];

    const pointer = {
      x: -999,
      y: -999,
      targetX: -999,
      targetY: -999,
      nx: 0,
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      active: false,
      lastTrailX: -999,
      lastTrailY: -999,
    };

    const isCompactDevice = () => width < 768 || !hasFinePointer;

    const initScene = () => {
      const compact = isCompactDevice();
      const pCount = compact ? 24 : 68;
      const spreadY = width <= 1024 ? Math.max(1, height / 640) : 1;

      particles = Array.from({ length: pCount }, (_, i) => {
        const y = (Math.random() - 0.5) * 660 * spreadY;
        return {
          x: (Math.random() - 0.5) * 1420,
          y,
          baseY: y,
          z: (Math.random() - 0.5) * 900,
          vx: (Math.random() - 0.5) * 0.14,
          vz: -0.14 - Math.random() * 0.24,
          size: compact ? 1.2 + Math.random() * 1.4 : 1.3 + Math.random() * 2.1,
          color: RENATUS_PALETTE[i % RENATUS_PALETTE.length],
          phase: Math.random() * Math.PI * 2,
        };
      });

      if (compact) {
        solids = [];
        return;
      }

      const spreadX = width <= 1024 ? 0.8 : 1;
      const solidConfigs: Omit<FloatingSolid3D, 'rx' | 'ry' | 'rz'>[] = [
        {
          x: -460 * spreadX,
          y: -175 * spreadY,
          z: 90,
          radius: 48,
          vrx: 0.0022,
          vry: 0.0032,
          vrz: 0.0012,
          bobPhase: 0.3,
          color: '98, 184, 188',
          kind: 'octahedron',
        },
        {
          x: 470 * spreadX,
          y: -170 * spreadY,
          z: -30,
          radius: 56,
          vrx: -0.002,
          vry: 0.0028,
          vrz: -0.0014,
          bobPhase: 1.7,
          color: '198, 165, 107',
          kind: 'octahedron',
        },
        {
          x: 385 * spreadX,
          y: 210 * spreadY,
          z: 130,
          radius: 42,
          vrx: 0.0026,
          vry: -0.0024,
          vrz: 0.0016,
          bobPhase: 3.1,
          color: '22, 124, 128',
          kind: 'prism',
        },
        {
          x: -365 * spreadX,
          y: 195 * spreadY,
          z: 170,
          radius: 38,
          vrx: -0.0024,
          vry: -0.003,
          vrz: 0.0015,
          bobPhase: 4.5,
          color: '144, 178, 210',
          kind: 'prism',
        },
        {
          x: 65 * spreadX,
          y: -235 * spreadY,
          z: 210,
          radius: 30,
          vrx: 0.0028,
          vry: 0.0034,
          vrz: -0.0016,
          bobPhase: 2.4,
          color: '198, 165, 107',
          kind: 'octahedron',
        },
      ];

      solids = solidConfigs.map((cfg) => ({
        ...cfg,
        rx: (cfg.bobPhase * 0.7) % Math.PI,
        ry: (cfg.bobPhase * 1.1) % Math.PI,
        rz: (cfg.bobPhase * 0.4) % Math.PI,
      }));
    };

    const hostEl = containerRef?.current ?? layerRef.current?.parentElement ?? canvas.parentElement;

    const resize = () => {
      const target = hostEl ?? canvas.parentElement;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };

    resize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && hostEl ? new ResizeObserver(resize) : null;
    if (hostEl && resizeObserver) resizeObserver.observe(hostEl);

    const lightDir = normalize({ x: -0.45, y: -0.65, z: -0.6 });
    let time = 0;
    let lastNow = performance.now();

    const draw3DRibbonHelix = (camRx: number, camRy: number, fov: number) => {
      const isVertical = width <= 1024;
      const centerX = isVertical ? width * 0.5 : width * 0.62;
      const centerY = height * 0.5;
      const camZ = isVertical ? 740 : 700;
      const steps = isVertical ? 42 : 44;

      const strandA: (Projected | null)[] = [];
      const strandB: (Projected | null)[] = [];

      if (isVertical) {
        const verticalSpan = Math.max(height * 0.95, 700);
        const radius = width < 520 ? Math.max(72, width * 0.24) : Math.min(130, width * 0.2);

        for (let i = 0; i < steps; i++) {
          const t = i / (steps - 1);
          const angle = t * Math.PI * 3.8 + time * 0.42;
          const yBase = (t - 0.5) * verticalSpan;
          const xDrift = Math.sin(t * Math.PI * 2 + time * 0.22) * (width < 520 ? 14 : 26);

          const pA: Vec3 = {
            x: xDrift + Math.sin(angle) * radius,
            y: yBase,
            z: Math.cos(angle) * radius,
          };
          const pB: Vec3 = {
            x: xDrift + Math.sin(angle + Math.PI) * radius,
            y: yBase,
            z: Math.cos(angle + Math.PI) * radius,
          };

          const rotA = rotate3D(pA, camRx * 0.16 + 0.08, camRy * 0.2, -0.06);
          const rotB = rotate3D(pB, camRx * 0.16 + 0.08, camRy * 0.2, -0.06);

          strandA.push(project(rotA, centerX, centerY, fov, camZ));
          strandB.push(project(rotB, centerX, centerY, fov, camZ));
        }
      } else {
        const span = 840;
        const radius = 108;

        for (let i = 0; i < steps; i++) {
          const t = i / (steps - 1);
          const angle = t * Math.PI * 3.2 + time * 0.42;
          const xBase = (t - 0.5) * span;
          const yTilt = (t - 0.5) * -155;

          const pA: Vec3 = {
            x: xBase,
            y: yTilt + Math.sin(angle) * radius,
            z: Math.cos(angle) * radius,
          };
          const pB: Vec3 = {
            x: xBase,
            y: yTilt + Math.sin(angle + Math.PI) * radius,
            z: Math.cos(angle + Math.PI) * radius,
          };

          const rotA = rotate3D(pA, camRx * 0.18 + 0.12, camRy * 0.22 - 0.18, 0.14);
          const rotB = rotate3D(pB, camRx * 0.18 + 0.12, camRy * 0.22 - 0.18, 0.14);

          strandA.push(project(rotA, centerX, centerY, fov, camZ));
          strandB.push(project(rotB, centerX, centerY, fov, camZ));
        }
      }

      // Delicate clinical helix rungs in Renatus teal -> gold
      for (let i = 0; i < steps; i += 2) {
        const a = strandA[i];
        const b = strandB[i];
        if (!a || !b) continue;
        const avgAlpha = Math.min(a.alpha, b.alpha) * 0.16;
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(98, 184, 188, ${avgAlpha})`);
        grad.addColorStop(0.5, `rgba(22, 124, 128, ${avgAlpha * 1.15})`);
        grad.addColorStop(1, `rgba(198, 165, 107, ${avgAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.75, ((a.scale + b.scale) * 0.5) * 1.1);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const renderStrand = (pts: (Projected | null)[], rgb: string, baseOpacity: number) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          if (!p1 || !p2) continue;
          ctx.strokeStyle = `rgba(${rgb}, ${Math.min(p1.alpha, p2.alpha) * baseOpacity})`;
          ctx.lineWidth = Math.max(0.9, p1.scale * 1.65);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        for (let i = 0; i < pts.length; i += 2) {
          const p = pts[i];
          if (!p) continue;
          const r = 2.4 * p.scale;
          ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.12})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.52})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      renderStrand(strandA, '98, 184, 188', 0.24);
      renderStrand(strandB, '198, 165, 107', 0.2);
    };

    const drawShaded3DSolids = (camRx: number, camRy: number, fov: number, dt: number) => {
      if (solids.length === 0) return;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const camZ = 760;

      const sortedSolids = solids
        .map((solid) => {
          if (!prefersReduced) {
            solid.rx += solid.vrx * dt;
            solid.ry += solid.vry * dt;
            solid.rz += solid.vrz * dt;
            solid.bobPhase += 0.008 * dt;
          }
          const bobY = Math.sin(solid.bobPhase) * 14;
          const worldCenter = rotate3D(
            { x: solid.x, y: solid.y + bobY, z: solid.z },
            camRx * 0.2,
            camRy * 0.24,
          );
          return { solid, worldCenter, bobY };
        })
        .sort((a, b) => b.worldCenter.z - a.worldCenter.z);

      for (const { solid, bobY } of sortedSolids) {
        const baseVerts = solid.kind === 'octahedron' ? OCTA_VERTS : PRISM_VERTS;
        const faces = solid.kind === 'octahedron' ? OCTA_FACES : PRISM_FACES;

        const transformedVerts = baseVerts.map((v) => {
          const spun = rotate3D(
            { x: v.x * solid.radius, y: v.y * solid.radius, z: v.z * solid.radius },
            solid.rx,
            solid.ry,
            solid.rz,
          );
          return rotate3D(
            {
              x: solid.x + spun.x,
              y: solid.y + bobY + spun.y,
              z: solid.z + spun.z,
            },
            camRx * 0.2,
            camRy * 0.24,
          );
        });

        const projectedVerts = transformedVerts.map((tv) => project(tv, cx, cy, fov, camZ));

        const faceList = faces
          .map((face) => {
            const v0 = transformedVerts[face[0]];
            const v1 = transformedVerts[face[1]];
            const v2 = transformedVerts[face[2]];
            const p0 = projectedVerts[face[0]];
            const p1 = projectedVerts[face[1]];
            const p2 = projectedVerts[face[2]];
            if (!p0 || !p1 || !p2) return null;

            const n = normalize(cross(subVec(v1, v0), subVec(v2, v0)));
            const avgZ = (p0.z + p1.z + p2.z) / 3;
            const facing = -n.z;
            const brightness = Math.max(0.15, dot(n, lightDir) * 0.5 + 0.5);
            return { p0, p1, p2, avgZ, facing, brightness };
          })
          .filter((f): f is NonNullable<typeof f> => f !== null)
          .sort((a, b) => b.avgZ - a.avgZ);

        for (const f of faceList) {
          const alphaScale = f.facing > 0 ? 0.05 + f.brightness * 0.065 : 0.015;
          ctx.beginPath();
          ctx.moveTo(f.p0.x, f.p0.y);
          ctx.lineTo(f.p1.x, f.p1.y);
          ctx.lineTo(f.p2.x, f.p2.y);
          ctx.closePath();

          ctx.fillStyle = `rgba(${solid.color}, ${alphaScale})`;
          ctx.fill();

          ctx.strokeStyle = `rgba(${solid.color}, ${f.facing > 0 ? 0.22 : 0.06})`;
          ctx.lineWidth = f.facing > 0 ? 0.95 : 0.55;
          ctx.stroke();
        }
      }
    };

    const drawInteractive3DParticles = (camRx: number, camRy: number, fov: number, dt: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const camZ = 680;
      const compact = isCompactDevice();

      const projected: { p: SpaceParticle; pt: Projected }[] = [];

      for (const p of particles) {
        if (!prefersReduced) {
          p.phase += 0.014 * dt;
          p.x += p.vx * dt;
          p.z += p.vz * dt;
          p.y = p.baseY + Math.sin(p.phase + p.x * 0.005) * 14;

          if (p.z < -460) {
            p.z = 460;
            p.x = (Math.random() - 0.5) * 1420;
          }
          if (p.x < -720) p.x = 720;
          else if (p.x > 720) p.x = -720;
        }

        const rotated = rotate3D({ x: p.x, y: p.y, z: p.z }, camRx * 0.24, camRy * 0.3);
        const pt = project(rotated, cx, cy, fov, camZ);
        if (pt) {
          if (pointer.active && !compact && !prefersReduced) {
            const dx = pt.x - pointer.x;
            const dy = pt.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150 && dist > 1) {
              const push = (1 - dist / 150) * 14;
              pt.x += (dx / dist) * push;
              pt.y += (dy / dist) * push;
              pt.alpha = Math.min(1, pt.alpha + (1 - dist / 150) * 0.28);
            }
          }
          projected.push({ p, pt });
        }
      }

      projected.sort((a, b) => b.pt.z - a.pt.z);

      for (const { p, pt } of projected) {
        const r = Math.max(0.8, p.size * pt.scale);

        // Soft ambient halo
        ctx.fillStyle = `rgba(${p.color}, ${pt.alpha * 0.1})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Calm core particle
        ctx.fillStyle = `rgba(${p.color}, ${pt.alpha * 0.52})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle cursor-proximity silk threads on desktop
        if (pointer.active && !compact && !prefersReduced) {
          const dist = Math.hypot(pt.x - pointer.x, pt.y - pointer.y);
          if (dist < 135) {
            const strength = 1 - dist / 135;
            ctx.strokeStyle = `rgba(198, 165, 107, ${strength * 0.2})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    };

    const drawCursorFX = (dt: number) => {
      if (isCompactDevice() || prefersReduced) return;

      // Subtle Cursor Spotlight Aura in Teal & Gold
      if (pointer.active) {
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
        aura.addColorStop(0, 'rgba(98, 184, 188, 0.12)');
        aura.addColorStop(0.42, 'rgba(22, 124, 128, 0.065)');
        aura.addColorStop(0.72, 'rgba(198, 165, 107, 0.035)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle Cursor Whisper Trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const tp = trail[i];
        tp.life -= 0.04 * dt;
        if (tp.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${tp.color}, ${tp.life * 0.24})`;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.size * tp.life * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click-triggered Calm Sonar Ripples
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 4.2 * dt;
        sw.alpha *= Math.pow(0.955, dt);
        if (sw.radius >= sw.maxRadius || sw.alpha < 0.015) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(198, 165, 107, ${sw.alpha * 0.55})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(sw.x, sw.y, sw.radius, sw.radius * 0.65, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (sw.radius > 28) {
          ctx.strokeStyle = `rgba(98, 184, 188, ${sw.alpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(
            sw.x,
            sw.y,
            sw.radius * 0.72,
            sw.radius * 0.72 * 0.65,
            0,
            0,
            Math.PI * 2,
          );
          ctx.stroke();
        }
      }
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const fov = Math.max(580, width * 0.62);
      draw3DRibbonHelix(0, 0, fov);
      drawShaded3DSolids(0, 0, fov, 0);
      drawInteractive3DParticles(0, 0, fov, 0);
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!isVisible || !isTabVisible) return;

      const dt = Math.min(32, Math.max(0, now - lastNow)) / 16.667;
      lastNow = now;

      if (!prefersReduced) {
        time += 0.008 * dt;
      }

      pointer.nx += (pointer.targetNx - pointer.nx) * 0.07;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.07;
      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;

      if (cursorRingRef.current && cursorDotRef.current) {
        if (pointer.active && !prefersReduced && !isCompactDevice()) {
          cursorRingRef.current.style.opacity = '1';
          cursorDotRef.current.style.opacity = '1';
          cursorRingRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) rotateX(${-pointer.ny * 20}deg) rotateY(${pointer.nx * 20}deg)`;
          cursorDotRef.current.style.transform = `translate3d(${pointer.targetX}px, ${pointer.targetY}px, 0) translate(-50%, -50%)`;
        } else {
          cursorRingRef.current.style.opacity = '0';
          cursorDotRef.current.style.opacity = '0';
        }
      }

      ctx.clearRect(0, 0, width, height);
      const fov = Math.max(580, width * 0.62);
      const camRx = -pointer.ny * 0.22;
      const camRy = pointer.nx * 0.28;

      draw3DRibbonHelix(camRx, camRy, fov);
      drawShaded3DSolids(camRx, camRy, fov, dt);
      drawInteractive3DParticles(camRx, camRy, fov, dt);
      drawCursorFX(dt);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawStaticFrame();
        return;
      }
      if (!rafId && isVisible && isTabVisible) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              setIsInViewport(entry.isIntersecting);
              if (isVisible && isTabVisible) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.01 },
          )
        : null;
    visibilityObserver?.observe(canvas);

    const onDocumentVisibility = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onDocumentVisibility);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isCompactDevice() || prefersReduced || !hostEl) return;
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

      const distMoved = Math.hypot(px - pointer.lastTrailX, py - pointer.lastTrailY);
      if (distMoved > 14) {
        pointer.lastTrailX = px;
        pointer.lastTrailY = py;
        trail.push({
          x: px,
          y: py,
          life: 1,
          size: 2.5 + Math.random() * 2,
          color: RENATUS_PALETTE[Math.floor(Math.random() * RENATUS_PALETTE.length)],
        });
        if (trail.length > 18) trail.shift();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isCompactDevice() || prefersReduced || !hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 10,
        maxRadius: 210,
        alpha: 0.52,
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    };

    if (hostEl) {
      hostEl.addEventListener('pointermove', onPointerMove, { passive: true });
      hostEl.addEventListener('pointerdown', onPointerDown, { passive: true });
      hostEl.addEventListener('pointerleave', onPointerLeave);
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      stopLoop();
      if (prefersReduced) {
        pointer.active = false;
        if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
        if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
        drawStaticFrame();
      } else {
        startLoop();
      }
    };

    const onPointerCapabilityChange = (e: MediaQueryListEvent) => {
      hasFinePointer = e.matches;
      initScene();
    };

    motionQuery?.addEventListener('change', onMotionChange);
    finePointerQuery?.addEventListener('change', onPointerCapabilityChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener('visibilitychange', onDocumentVisibility);
      motionQuery?.removeEventListener('change', onMotionChange);
      finePointerQuery?.removeEventListener('change', onPointerCapabilityChange);
      if (hostEl) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerdown', onPointerDown);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [containerRef]);

  return (
    <div
      ref={layerRef}
      className="renatus-hero-motion-layer"
      data-paused={!isInViewport ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* CSS 3D Perspective Architectural Stage & Floating Orbital Rings */}
      <div className="renatus-hero-3d-stage">
        <div className="renatus-hero-3d-floor" />
        <div className="renatus-hero-3d-ring renatus-hero-3d-ring-1" />
        <div className="renatus-hero-3d-ring renatus-hero-3d-ring-2" />
        <div className="renatus-hero-3d-ring renatus-hero-3d-ring-3" />
      </div>

      {/* Soft Navy, Teal & Warm Gold Atmospheric Glow Orbs (Radial Gradients, Zero Heavy Blur) */}
      <div className="renatus-hero-orb renatus-hero-orb-1" />
      <div className="renatus-hero-orb renatus-hero-orb-2" />
      <div className="renatus-hero-orb renatus-hero-orb-3" />

      {/* 3D Canvas: Double-Helix Ribbon, Glass Polyhedra, Slow Particles & Cursor Sonar */}
      <canvas ref={canvasRef} className="renatus-hero-motion-canvas" />

      {/* Subtle Desktop-Only Cursor Halo & Gold Core */}
      <div ref={cursorRingRef} className="renatus-hero-cursor-ring" />
      <div ref={cursorDotRef} className="renatus-hero-cursor-dot" />
    </div>
  );
}
