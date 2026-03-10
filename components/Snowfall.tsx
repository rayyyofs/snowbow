'use client';

import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  wobble: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  opacity: number;
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const canvas: HTMLCanvasElement = el;
    const context: CanvasRenderingContext2D = ctx;
    let flakes: Flake[] = [];
    let rafId: number;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function init() {
      resize();
      flakes = [];
      const total = 580;
      for (let i = 0; i < total; i++) {
        const layer = i < 320 ? 'fine' : i < 480 ? 'mid' : 'large';
        flakes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r:
            layer === 'fine'
              ? Math.random() * 1.2 + 0.4
              : layer === 'mid'
                ? Math.random() * 1.8 + 1.0
                : Math.random() * 2.8 + 1.6,
          speed:
            layer === 'fine'
              ? Math.random() * 0.5 + 0.2
              : layer === 'mid'
                ? Math.random() * 0.7 + 0.35
                : Math.random() * 0.95 + 0.5,
          drift: (Math.random() - 0.5) * 0.5,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.014 + 0.005,
          wobbleAmp: Math.random() * 0.6 + 0.15,
          opacity:
            layer === 'fine'
              ? Math.random() * 0.28 + 0.1
              : layer === 'mid'
                ? Math.random() * 0.38 + 0.15
                : Math.random() * 0.28 + 0.12,
        });
      }
    }

    function draw() {
      context.clearRect(0, 0, canvas.width, canvas.height);
      flakes.forEach((f) => {
        context.beginPath();
        context.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        /* Subtle shadow so flakes are visible on both dark and light backgrounds */
        context.shadowColor = 'rgba(0,0,0,0.15)';
        context.shadowBlur = 2;
        context.shadowOffsetX = 0;
        context.shadowOffsetY = 1;
        context.fillStyle = `rgba(255,255,255,${f.opacity})`;
        context.fill();
        context.shadowColor = 'transparent';
        context.shadowBlur = 0;

        f.wobble += f.wobbleSpeed;
        f.x += f.drift + Math.sin(f.wobble) * f.wobbleAmp;
        f.y += f.speed;

        if (f.y > canvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * canvas.width;
        }
        if (f.x < -6) f.x = canvas.width + 6;
        if (f.x > canvas.width + 6) f.x = -6;
      });
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', init);
    init();
    draw();
    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-canvas" style={{ pointerEvents: 'none' }} aria-hidden />;
}
