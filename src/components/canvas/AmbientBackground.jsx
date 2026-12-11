import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

const CODE_GLYPHS = ['</>', '{ }', '✦', '[ ]', '=>', '◆'];

export function AmbientBackground() {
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
    let scrollY = window.scrollY || 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    const nodes = [];
    const glyphs = [];

    const initScene = () => {
      nodes.length = 0;
      glyphs.length = 0;

      const nodeCount = Math.min(Math.max(Math.floor((width * height) / 26000), 28), 64);
      for (let i = 0; i < nodeCount; i++) {
        const depth = Math.random() * 0.7 + 0.3;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35 * depth,
          vy: (Math.random() - 0.5) * 0.35 * depth,
          radius: (Math.random() * 1.8 + 1.1) * depth,
          depth,
          phase: Math.random() * Math.PI * 2,
          isEmerald: i % 5 === 0,
        });
      }

      const glyphCount = width < 640 ? 6 : 11;
      for (let i = 0; i < glyphCount; i++) {
        glyphs.push({
          text: CODE_GLYPHS[i % CODE_GLYPHS.length],
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -(Math.random() * 0.18 + 0.08),
          vx: (Math.random() - 0.5) * 0.12,
          size: Math.random() * 5 + 11,
          phase: Math.random() * Math.PI * 2,
          depth: Math.random() * 0.5 + 0.3,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let tick = 0;

    const draw = () => {
      tick += 0.006;
      ctx.clearRect(0, 0, width, height);

      const primaryRgb = isDark ? '212, 175, 55' : '140, 36, 50';
      const goldRgb = isDark ? '212, 175, 55' : '180, 138, 44';
      const emeraldRgb = isDark ? '52, 211, 153' : '27, 77, 62';

      // 1. Subtle Architectural Blueprint Dot/Cross Matrix with slow scroll parallax
      const gridStep = 72;
      const offsetY = -(scrollY * 0.14) % gridStep;
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.065 : 0.06})`;
      ctx.lineWidth = 1;
      for (let gx = gridStep / 2; gx < width; gx += gridStep) {
        for (let gy = offsetY; gy < height + gridStep; gy += gridStep) {
          ctx.beginPath();
          ctx.moveTo(gx - 2.5, gy);
          ctx.lineTo(gx + 2.5, gy);
          ctx.moveTo(gx, gy - 2.5);
          ctx.lineTo(gx, gy + 2.5);
          ctx.stroke();
        }
      }

      // 2. Scroll-Reactive Orbital Geometric Rings (gives lower sections classic depth)
      const ringCenters = [
        {
          cx: width * 0.88,
          cy: height * 0.28 - ((scrollY * 0.08) % (height * 0.6)),
          r: Math.min(width, height) * 0.28,
          dir: 1,
        },
        {
          cx: width * 0.12,
          cy: height * 0.78 - ((scrollY * 0.06) % (height * 0.5)),
          r: Math.min(width, height) * 0.24,
          dir: -1,
        },
      ];

      ringCenters.forEach((ring) => {
        ctx.save();
        ctx.translate(ring.cx, ring.cy);
        ctx.rotate(tick * 0.35 * ring.dir);

        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.setLineDash([8, 14]);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.1 : 0.08})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, ring.r * 0.68, 0, Math.PI * 1.45);
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${emeraldRgb}, ${isDark ? 0.11 : 0.07})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.restore();
      });

      // 3. Soft Cursor Radial Aura
      if (mouse.active) {
        const aura = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
        aura.addColorStop(0, `rgba(${primaryRgb}, ${isDark ? 0.09 : 0.07})`);
        aura.addColorStop(1, `rgba(${primaryRgb}, 0)`);
        ctx.fillStyle = aura;
        ctx.fillRect(mouse.x - 240, mouse.y - 240, 480, 480);
      }

      // 4. Floating Code & Ornamental Glyphs
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      glyphs.forEach((g) => {
        g.phase += 0.015;
        g.x += g.vx;
        g.y += g.vy;

        if (g.y < -30) g.y = height + 30;
        if (g.x < -30) g.x = width + 30;
        if (g.x > width + 30) g.x = -30;

        const alpha = (0.075 + Math.sin(g.phase) * 0.035) * g.depth;
        ctx.font = `600 ${g.size}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${primaryRgb}, ${alpha})`;
        ctx.fillText(g.text, g.x, g.y);
      });

      // 5. Constellation Nodes + Soft Halos + Lines
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.phase += 0.025;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const drawY = ((p.y - scrollY * 0.08 * p.depth) % height + height) % height;

        // Subtle cursor magnetic pull/repel
        if (mouse.active) {
          const dxM = p.x - mouse.x;
          const dyM = drawY - mouse.y;
          const distM = Math.hypot(dxM, dyM);
          if (distM < 170) {
            const lineA = (1 - distM / 170) * (isDark ? 0.28 : 0.2);
            ctx.beginPath();
            ctx.moveTo(p.x, drawY);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${lineA})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        const rgb = p.isEmerald ? emeraldRgb : goldRgb;
        const alpha = 0.26 + Math.sin(p.phase) * 0.14;

        // Soft halo
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.25})`;
        ctx.fill();

        // Crisp core
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();

        // Connect neighboring nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const p2 = nodes[j];
          const drawY2 = ((p2.y - scrollY * 0.08 * p2.depth) % height + height) % height;
          const dist = Math.hypot(p.x - p2.x, drawY - drawY2);
          if (dist < 135) {
            const lineAlpha = (1 - dist / 135) * (isDark ? 0.14 : 0.1);
            ctx.beginPath();
            ctx.moveTo(p.x, drawY);
            ctx.lineTo(p2.x, drawY2);
            ctx.strokeStyle = `rgba(${goldRgb}, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isDark]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Soft Multi-Section Atmospheric Gradient Glows */}
      <div
        className="absolute -left-32 top-[8%] h-[420px] w-[420px] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--color-primary), transparent 70%)',
        }}
      />
      <div
        className="absolute -right-32 top-[48%] h-[460px] w-[460px] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-8%] left-1/3 h-[380px] w-[380px] rounded-full opacity-12 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--color-primary), transparent 70%)',
        }}
      />

      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
