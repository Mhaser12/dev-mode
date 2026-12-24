import { useEffect, useRef } from 'react';

interface MatrixRainCanvasProps {
  active: boolean;
}

export function MatrixRainCanvas({ active }: MatrixRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = '01DEVMODE<>/{}[]#$';
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];
    let rafId = 0;
    let lastDraw = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.ceil(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (now - lastDraw < 55) return;
      lastDraw = now;

      ctx.fillStyle = 'rgba(9, 9, 9, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(198, 255, 0, 0.32)';

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="matrix-rain-canvas"
      className="pointer-events-none fixed inset-0 z-[5] opacity-65"
    />
  );
}
