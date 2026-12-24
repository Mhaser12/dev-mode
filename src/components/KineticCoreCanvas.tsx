import { useEffect, useRef } from 'react';
import type { DevMode } from '../data/portfolioData';

interface KineticCoreCanvasProps {
  mode: DevMode;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function buildIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    { x: -1, y: phi, z: 0 },
    { x: 1, y: phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi },
    { x: 0, y: 1, z: phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 },
    { x: phi, y: 0, z: 1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z: 1 },
  ];

  const vertices = raw.map((v) => {
    const len = Math.hypot(v.x, v.y, v.z);
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z,
      );
      if (dist < 1.15) {
        edges.push([i, j]);
      }
    }
  }
  return { vertices, edges };
}

function buildOuterRing(segments = 24, radius = 1.48): Vec3[] {
  const pts: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push({ x: Math.cos(a) * radius, y: 0, z: Math.sin(a) * radius });
  }
  return pts;
}

export function KineticCoreCanvas({ mode }: KineticCoreCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<DevMode>(mode);
  const pointerRef = useRef({ targetX: 0.25, targetY: -0.2, x: 0.25, y: -0.2 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { vertices, edges } = buildIcosahedron();
    const ringA = buildOuterRing(32, 1.46);
    const ringB = buildOuterRing(24, 1.72);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let angleX = 0.45;
    let angleY = 0.6;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (v: Vec3, rx: number, ry: number, rz: number, scale: number) => {
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      let x = v.x * cosY - v.z * sinY;
      let z = v.x * sinY + v.z * cosY;
      let y = v.y;

      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z * sinX;
      const z2 = y * sinX + z * cosX;
      y = y2;
      z = z2;

      // Rotate Z
      const cosZ = Math.cos(rz);
      const sinZ = Math.sin(rz);
      const x3 = x * cosZ - y * sinZ;
      const y3 = x * sinZ + y * cosZ;

      const perspective = 4.2 / (4.2 + z);
      return {
        px: width / 2 + x3 * scale * perspective,
        py: height / 2 + y3 * scale * perspective,
        depth: z,
        perspective,
      };
    };

    const renderFrame = (timeMs: number) => {
      const isChaos = modeRef.current === 'chaos';
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.06;
      p.y += (p.targetY - p.y) * 0.06;

      if (!reducedMotion) {
        angleY += isChaos ? 0.02 : 0.0055;
        angleX += isChaos ? 0.011 : 0.0022;
      }

      const rx = angleX + p.y * 0.85;
      const ry = angleY + p.x * 0.85;
      const scale = Math.min(width, height) * 0.255;

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural crosshairs
      ctx.strokeStyle = 'rgba(245, 243, 238, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      // Corner bracket reticle
      const pad = 20;
      const tick = 14;
      ctx.strokeStyle = isChaos ? '#FF4D00' : '#C6FF00';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pad, pad + tick);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + tick, pad);
      ctx.moveTo(width - pad - tick, pad);
      ctx.lineTo(width - pad, pad);
      ctx.lineTo(width - pad, pad + tick);
      ctx.moveTo(pad, height - pad - tick);
      ctx.lineTo(pad, height - pad);
      ctx.lineTo(pad + tick, height - pad);
      ctx.moveTo(width - pad - tick, height - pad);
      ctx.lineTo(width - pad, height - pad);
      ctx.lineTo(width - pad, height - pad - tick);
      ctx.stroke();

      // Outer orbit ring A
      ctx.beginPath();
      ringA.forEach((pt, idx) => {
        const proj = project(pt, rx + 0.55, ry * 0.65, 0.35, scale);
        if (idx === 0) ctx.moveTo(proj.px, proj.py);
        else ctx.lineTo(proj.px, proj.py);
      });
      ctx.closePath();
      ctx.strokeStyle = isChaos ? 'rgba(255, 77, 0, 0.55)' : 'rgba(198, 255, 0, 0.38)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Outer dashed telemetry ring B
      ringB.forEach((pt, idx) => {
        if (idx % 2 === 1) return;
        const next = ringB[(idx + 1) % ringB.length];
        const a = project(pt, -rx * 0.4 + 1.05, ry * 0.35, -0.4, scale);
        const b = project(next, -rx * 0.4 + 1.05, ry * 0.35, -0.4, scale);
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = 'rgba(245, 243, 238, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Inner polyhedron edges
      const projected = vertices.map((v) => project(v, rx, ry, isChaos ? Math.sin(timeMs * 0.002) * 0.2 : 0, scale));
      edges.forEach(([i, j]) => {
        const a = projected[i];
        const b = projected[j];
        const avgDepth = (a.depth + b.depth) / 2;
        const alpha = Math.max(0.18, Math.min(0.95, 0.68 - avgDepth * 0.38));
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = isChaos
          ? `rgba(255, 77, 0, ${alpha})`
          : `rgba(245, 243, 238, ${alpha})`;
        ctx.lineWidth = avgDepth < 0 ? 1.5 : 0.9;
        ctx.stroke();
      });

      // Sharp vertex nodes
      projected.forEach((pt, idx) => {
        const isAccent = idx % 3 === 0;
        const size = pt.depth < 0 ? (isAccent ? 4.5 : 3) : 2;
        ctx.fillStyle = isAccent
          ? isChaos
            ? '#C6FF00'
            : '#C6FF00'
          : idx % 4 === 1
            ? '#FF4D00'
            : '#F5F3EE';
        ctx.fillRect(pt.px - size / 2, pt.py - size / 2, size, size);
      });

      // Tiny orbital coordinate markers
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(245, 243, 238, 0.55)';
      ctx.fillText(`RX ${(rx % 6.28).toFixed(2)}`, pad + 10, height - pad - 10);
      ctx.fillText(`RY ${(ry % 6.28).toFixed(2)}`, width - pad - 60, height - pad - 10);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', handlePointerMove);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      data-cursor="EXPLORE"
      className="chaos-frame relative flex h-full min-h-[320px] w-full flex-col border border-[#262626] bg-[#0D0D0D] transition-all duration-300"
    >
      <div className="flex items-center justify-between border-b border-[#1E1E1E] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D9B95]">
        <span>OBJ / KINETIC CORE</span>
        <span className={mode === 'chaos' ? 'text-[#FF4D00]' : 'text-[#C6FF00]'}>
          {mode === 'chaos' ? 'OVERDRIVE' : 'INTERACTIVE'}
        </span>
      </div>
      <div className="relative flex-1 min-h-[280px]">
        <canvas
          ref={canvasRef}
          data-testid="hero-kinetic-canvas"
          aria-label="Interactive 3D wireframe polyhedron responding to cursor motion"
          className="block h-full w-full"
        />
      </div>
    </div>
  );
}
