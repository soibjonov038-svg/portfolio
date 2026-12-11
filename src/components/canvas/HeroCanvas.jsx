import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export function HeroCanvas() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    let angle = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      angle += 0.0025;
      ctx.clearRect(0, 0, width, height);

      const primaryRgb = isDark ? '212, 175, 55' : '140, 36, 50';
      const cx = width > 1024 ? width * 0.74 : width * 0.5;
      const cy = width > 1024 ? height * 0.44 : height * 0.62;
      const baseR = Math.min(width, height) * 0.34;

      // Subtle Golden Astrolabe Focal Halo behind the Hero Crest
      ctx.save();
      ctx.translate(cx, cy);

      // Outer dashed orbit
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.setLineDash([4, 12]);
      ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.2 : 0.14})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Inner counter-rotating arc
      ctx.save();
      ctx.rotate(-angle * 1.4);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.76, 0.3, Math.PI * 1.35);
      ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.24 : 0.16})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Small orbital node on arc
      const dotX = Math.cos(0.3) * baseR * 0.76;
      const dotY = Math.sin(0.3) * baseR * 0.76;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${primaryRgb}, 0.65)`;
      ctx.fill();
      ctx.restore();

      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
