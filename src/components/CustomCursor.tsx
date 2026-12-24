import { useEffect, useRef, useState } from 'react';
import type { DevMode } from '../data/portfolioData';

interface CustomCursorProps {
  mode: DevMode;
}

export function CustomCursor({ mode }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      setIsVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorZone) {
        setLabel(cursorZone.dataset.cursor ?? '');
      } else if (target?.closest('a')) {
        setLabel('OPEN');
      } else {
        setLabel('');
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.85 : 1})`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isPressed]);

  if (!enabled) return null;

  const activeColor = mode === 'chaos' ? '#FF4D00' : '#C6FF00';
  const expanded = Boolean(label);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 transition-opacity duration-150"
        style={{
          backgroundColor: activeColor,
          opacity: isVisible && !expanded ? 1 : 0,
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[89] flex items-center justify-center border font-mono text-[10px] font-bold tracking-[0.14em] transition-[width,height,background-color,color,opacity] duration-150"
        style={{
          width: expanded ? 78 : 34,
          height: expanded ? 32 : 34,
          borderColor: activeColor,
          backgroundColor: expanded ? activeColor : 'transparent',
          color: '#090909',
          opacity: isVisible ? 1 : 0,
        }}
      >
        {expanded ? label : ''}
      </div>
    </>
  );
}
