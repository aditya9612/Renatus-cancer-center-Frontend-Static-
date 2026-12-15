import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';
import { detectPerformanceProfile } from '@/config/animationConfig';
import { readBrandRgbTuple } from '@/config/designTokens';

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
  { x: 0, y: -1.15, z: 0 },
  { x: 0.95, y: 0.35, z: 0.65 },
  { x: -0.95, y: 0.35, z: 0.65 },
  { x: 0, y: 0.35, z: -1.05 },
  { x: 0, y: 1.25, z: 0 },
];

const PRISM_FACES: [number, number, number][] = [
  [0, 2, 1],
  [0, 3, 2],
  [0, 1, 3],
  [4, 1, 2],
  [4, 2, 3],
  [4, 3, 1],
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
  if (depth <= 60) return null;
  const scale = fov / depth;
  const alpha = Math.max(0.06, Math.min(1, 1.12 - depth / 1380));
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

export function HeroMotionBackground({ containerRef }: HeroMotionBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const perf = detectPerformanceProfile();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    const tealRgb = readBrandRgbTuple('--brand-secondary-rgb', [22, 124, 128]);
    const goldRgb = readBrandRgbTuple('--brand-accent-rgb', [198, 165, 107]);
    const mistRgb = readBrandRgbTuple('--brand-mist-rgb', [123, 188, 192]);
    const pearlRgb = readBrandRgbTuple('--brand-pearl-rgb', [245, 248, 250]);
    const palette = [tealRgb, goldRgb, mistRgb, pearlRgb];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isRunning = false;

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

    const initScene = () => {
      const pCount = width < 768 ? perf.heroParticleCount.mobile : perf.heroParticleCount.desktop;
      const spreadY = width <= 1024 ? Math.max(1, height / 640) : 1;

      particles = Array.from({ length: pCount }, (_, i) => {
        const y = (Math.random() - 0.5) * 620 * spreadY;
        return {
          x: (Math.random() - 0.5) * 1360,
          y,
          baseY: y,
          z: (Math.random() - 0.5) * 840,
          vx: (Math.random() - 0.5) * 0.28,
          vz: -0.35 - Math.random() * 0.5,
          size: 1.4 + Math.random() * 2.1,
          color: palette[i % palette.length],
          phase: Math.random() * Math.PI * 2,
        };
      });

      const spreadX = width < 768 ? 0.56 : width <= 1024 ? 0.8 : 1;
      const sizeScale = width < 768 ? 0.68 : 0.92;

      const solidConfigs: Omit<FloatingSolid3D, 'rx' | 'ry' | 'rz'>[] = perf.lowPowerDevice
        ? [
            { x: -420 * spreadX, y: -150 * spreadY, z: 90, radius: 46 * sizeScale, vrx: 0.005, vry: 0.007, vrz: 0.003, bobPhase: 0.3, color: goldRgb, kind: 'octahedron' },
            { x: 430 * spreadX, y: -140 * spreadY, z: -20, radius: 52 * sizeScale, vrx: -0.004, vry: 0.006, vrz: -0.003, bobPhase: 2.1, color: mistRgb, kind: 'prism' },
          ]
        : [
            { x: -450 * spreadX, y: -165 * spreadY, z: 80, radius: 48 * sizeScale, vrx: 0.005, vry: 0.008, vrz: 0.003, bobPhase: 0.3, color: goldRgb, kind: 'octahedron' },
            { x: 470 * spreadX, y: -155 * spreadY, z: -30, radius: 56 * sizeScale, vrx: -0.005, vry: 0.007, vrz: -0.003, bobPhase: 1.7, color: mistRgb, kind: 'octahedron' },
            { x: 370 * spreadX, y: 195 * spreadY, z: 120, radius: 42 * sizeScale, vrx: 0.006, vry: -0.006, vrz: 0.004, bobPhase: 3.1, color: tealRgb, kind: 'prism' },
            { x: -350 * spreadX, y: 185 * spreadY, z: 150, radius: 38 * sizeScale, vrx: -0.006, vry: -0.008, vrz: 0.003, bobPhase: 4.5, color: goldRgb, kind: 'prism' },
          ];

      solids = solidConfigs.map((cfg) => ({
        ...cfg,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
      }));
    };

    const hostEl = containerRef?.current ?? canvas.parentElement;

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
          trail.push({
            x: px,
            y: py,
            life: 1,
            size: 2.8 + Math.random() * 2.4,
            color: Math.random() > 0.45 ? goldRgb : mistRgb,
          });
          if (trail.length > 22) trail.shift();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!hostEl || prefersReduced || perf.lowPowerDevice) return;
      const rect = hostEl.getBoundingClientRect();
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 10,
        maxRadius: 210,
        alpha: 0.42,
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

    const lightDir = normalize({ x: -0.45, y: -0.65, z: -0.6 });
    let time = 0;
    let lastNow = performance.now();

    const draw3DRibbonHelix = (camRx: number, camRy: number, fov: number) => {
      const isVertical = width <= 1024;
      const centerX = isVertical ? width * 0.5 : width * 0.58;
      const centerY = height * 0.5;
      const camZ = isVertical ? 720 : 700;
      const steps = perf.lowPowerDevice ? 28 : isVertical ? 44 : 40;

      const strandA: (Projected | null)[] = [];
      const strandB: (Projected | null)[] = [];

      if (isVertical) {
        const verticalSpan = Math.max(height * 1.02, 720);
        const radius = width < 520 ? Math.max(76, width * 0.24) : Math.min(132, width * 0.2);

        for (let i = 0; i < steps; i++) {
          const t = i / (steps - 1);
          const angle = t * Math.PI * 3.8 + time * 0.9;
          const yBase = (t - 0.5) * verticalSpan;
          const xDrift = Math.sin(t * Math.PI * 2 + time * 0.3) * (width < 520 ? 16 : 28);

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

          const rotA = rotate3D(pA, camRx * 0.18 + 0.08, camRy * 0.22, -0.05);
          const rotB = rotate3D(pB, camRx * 0.18 + 0.08, camRy * 0.22, -0.05);

          strandA.push(project(rotA, centerX, centerY, fov, camZ));
          strandB.push(project(rotB, centerX, centerY, fov, camZ));
        }
      } else {
        const span = 820;
        const radius = 104;

        for (let i = 0; i < steps; i++) {
          const t = i / (steps - 1);
          const angle = t * Math.PI * 3.1 + time * 0.9;
          const xBase = (t - 0.5) * span;
          const yTilt = (t - 0.5) * -150;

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

          const rotA = rotate3D(pA, camRx * 0.2 + 0.1, camRy * 0.22 - 0.16, 0.12);
          const rotB = rotate3D(pB, camRx * 0.2 + 0.1, camRy * 0.22 - 0.16, 0.12);

          strandA.push(project(rotA, centerX, centerY, fov, camZ));
          strandB.push(project(rotB, centerX, centerY, fov, camZ));
        }
      }

      for (let i = 0; i < steps; i += 2) {
        const a = strandA[i];
        const b = strandB[i];
        if (!a || !b) continue;
        const avgAlpha = Math.min(a.alpha, b.alpha) * 0.16;
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(${mistRgb}, ${avgAlpha})`);
        grad.addColorStop(0.5, `rgba(${goldRgb}, ${avgAlpha * 1.25})`);
        grad.addColorStop(1, `rgba(${tealRgb}, ${avgAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.7, ((a.scale + b.scale) * 0.5) * 1.15);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const renderStrand = (pts: (Projected | null)[], rgb: string) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          if (!p1 || !p2) continue;
          ctx.strokeStyle = `rgba(${rgb}, ${Math.min(p1.alpha, p2.alpha) * 0.26})`;
          ctx.lineWidth = Math.max(0.9, p1.scale * 1.8);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        for (let i = 0; i < pts.length; i += 2) {
          const p = pts[i];
          if (!p) continue;
          const r = 2.6 * p.scale;
          ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.16})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.58})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      renderStrand(strandA, mistRgb);
      renderStrand(strandB, goldRgb);
    };

    const drawShaded3DSolids = (camRx: number, camRy: number, fov: number, dt: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const camZ = 740;

      const sortedSolids = solids
        .map((solid) => {
          if (!prefersReduced) {
            solid.rx += solid.vrx * dt;
            solid.ry += solid.vry * dt;
            solid.rz += solid.vrz * dt;
            solid.bobPhase += 0.014 * dt;
          }
          const bobY = Math.sin(solid.bobPhase) * 14;
          const worldCenter = rotate3D(
            { x: solid.x, y: solid.y + bobY, z: solid.z },
            camRx * 0.22,
            camRy * 0.28,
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
            { x: solid.x + spun.x, y: solid.y + bobY + spun.y, z: solid.z + spun.z },
            camRx * 0.22,
            camRy * 0.28,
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
          const alphaScale = f.facing > 0 ? 0.1 + f.brightness * 0.12 : 0.035;
          ctx.beginPath();
          ctx.moveTo(f.p0.x, f.p0.y);
          ctx.lineTo(f.p1.x, f.p1.y);
          ctx.lineTo(f.p2.x, f.p2.y);
          ctx.closePath();

          ctx.fillStyle = `rgba(${solid.color}, ${alphaScale})`;
          ctx.fill();

          ctx.strokeStyle = `rgba(${solid.color}, ${f.facing > 0 ? 0.28 : 0.08})`;
          ctx.lineWidth = f.facing > 0 ? 1.1 : 0.65;
          ctx.stroke();
        }
      }
    };

    const drawInteractive3DParticles = (camRx: number, camRy: number, fov: number, dt: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const camZ = 690;

      const projected: { p: SpaceParticle; pt: Projected }[] = [];

      for (const p of particles) {
        if (!prefersReduced) {
          p.phase += 0.022 * dt;
          p.x += p.vx * dt;
          p.z += p.vz * dt;
          p.y = p.baseY + Math.sin(p.phase + p.x * 0.005) * 16;

          if (p.z < -440) {
            p.z = 440;
            p.x = (Math.random() - 0.5) * 1360;
          }
          if (p.x < -700) p.x = 700;
          else if (p.x > 700) p.x = -700;
        }

        const rotated = rotate3D({ x: p.x, y: p.y, z: p.z }, camRx * 0.28, camRy * 0.34);
        const pt = project(rotated, cx, cy, fov, camZ);
        if (pt) {
          if (pointer.active && !prefersReduced) {
            const dx = pt.x - pointer.x;
            const dy = pt.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 160 && dist > 1) {
              const push = (1 - dist / 160) * 18;
              pt.x += (dx / dist) * push;
              pt.y += (dy / dist) * push;
              pt.alpha = Math.min(1, pt.alpha + (1 - dist / 160) * 0.38);
            }
          }
          projected.push({ p, pt });
        }
      }

      projected.sort((a, b) => b.pt.z - a.pt.z);

      for (const { p, pt } of projected) {
        const r = Math.max(0.85, p.size * pt.scale);

        ctx.fillStyle = `rgba(${p.color}, ${pt.alpha * 0.14})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p.color}, ${pt.alpha * 0.65})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();

        if (pointer.active) {
          const dist = Math.hypot(pt.x - pointer.x, pt.y - pointer.y);
          if (dist < 145) {
            const strength = 1 - dist / 145;
            ctx.strokeStyle = `rgba(${goldRgb}, ${strength * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    };

    const drawCursorFX = (dt: number) => {
      if (pointer.active) {
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        aura.addColorStop(0, `rgba(${goldRgb}, 0.14)`);
        aura.addColorStop(0.4, `rgba(${tealRgb}, 0.1)`);
        aura.addColorStop(0.75, `rgba(${mistRgb}, 0.04)`);
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const tp = trail[i];
        tp.life -= 0.032 * dt;
        if (tp.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${tp.color}, ${tp.life * 0.36})`;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.size * tp.life * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 5.5 * dt;
        sw.alpha *= Math.pow(0.955, dt);
        if (sw.radius >= sw.maxRadius || sw.alpha < 0.02) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${goldRgb}, ${sw.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(sw.x, sw.y, sw.radius, sw.radius * 0.65, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(32, now - lastNow) / 16.667;
      lastNow = now;

      if (!prefersReduced) {
        time += 0.011 * dt;
      }

      pointer.nx += (pointer.targetNx - pointer.nx) * 0.08;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.08;
      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;

      if (cursorRingRef.current && cursorDotRef.current) {
        if (pointer.active && !prefersReduced && !perf.isTouchPrimary && !perf.lowPowerDevice) {
          cursorRingRef.current.style.opacity = '1';
          cursorDotRef.current.style.opacity = '1';
          cursorRingRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) rotateX(${-pointer.ny * 24}deg) rotateY(${pointer.nx * 24}deg)`;
          cursorDotRef.current.style.transform = `translate3d(${pointer.targetX}px, ${pointer.targetY}px, 0) translate(-50%, -50%)`;
        } else {
          cursorRingRef.current.style.opacity = '0';
          cursorDotRef.current.style.opacity = '0';
        }
      }

      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        const fov = Math.max(580, width * 0.62);
        const camRx = -pointer.ny * 0.32;
        const camRy = pointer.nx * 0.4;

        draw3DRibbonHelix(camRx, camRy, fov);
        drawShaded3DSolids(camRx, camRy, fov, dt);
        drawInteractive3DParticles(camRx, camRy, fov, dt);
        drawCursorFX(dt);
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
      if (hostEl && !perf.isTouchPrimary) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerdown', onPointerDown);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [containerRef]);

  return (
    <div className="renatus-hero-motion" aria-hidden="true">
      <div className="renatus-hero-3d-stage">
        <div className="renatus-hero-3d-floor" />
        <div className="renatus-hero-3d-ring renatus-hero-3d-ring-1" />
        <div className="renatus-hero-3d-ring renatus-hero-3d-ring-2" />
      </div>

      <div className="renatus-hero-orb renatus-hero-orb-1" />
      <div className="renatus-hero-orb renatus-hero-orb-2" />
      <div className="renatus-hero-orb renatus-hero-orb-3" />

      <canvas ref={canvasRef} className="renatus-hero-canvas" />

      <div ref={cursorRingRef} className="renatus-cursor-ring" />
      <div ref={cursorDotRef} className="renatus-cursor-dot" />
    </div>
  );
}
