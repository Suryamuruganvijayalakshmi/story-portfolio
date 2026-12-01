import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ParticleFieldProps {
  active?: boolean;
  tint?: string;
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
}

/**
 * 4K / HiDPI-aware atmospheric dust motes canvas.
 * - Scales backing buffer to devicePixelRatio (capped at 2x for 60/120fps headroom).
 * - Automatically pauses RAF loop when inactive, offscreen, or tab hidden.
 */
export const ParticleField: React.FC<ParticleFieldProps> = ({
  active = true,
  tint = '212, 169, 106',
  density = 32,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? Math.min(16, Math.floor(density * 0.5)) : density;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resizeCanvas = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.05 - Math.random() * 0.18,
      radius: 0.65 + Math.random() * 1.45,
      alpha: 0.08 + Math.random() * 0.42,
      alphaDir: Math.random() > 0.5 ? 0.0022 : -0.0022,
    }));

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeCanvas) : null;
    resizeObserver?.observe(canvas);

    let isVisible = true;
    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((e) => e.isIntersecting);
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(32, now - lastTime) / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha += p.alphaDir * dt;
        if (p.alpha >= 0.54 || p.alpha <= 0.06) {
          p.alphaDir *= -1;
        }
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tint}, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [active, reducedMotion, tint, density]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`media-4k pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
