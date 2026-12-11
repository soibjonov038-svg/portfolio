import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

const RADAR_SCORES = [95, 94, 91, 88, 90, 93];
const LOGICAL_WIDTH = 440;
const LOGICAL_HEIGHT = 350;

export function SkillsCanvas({ axes }) {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const pointsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let progress = 0;
    let pulsePhase = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = LOGICAL_WIDTH / 2;
    const cy = LOGICAL_HEIGHT / 2;
    const maxRadius = 92;
    const count = RADAR_SCORES.length;

    const draw = () => {
      progress = Math.min(progress + 0.035, 1);
      pulsePhase += 0.04;

      ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      const primaryRgb = isDark ? '212, 175, 55' : '140, 36, 50';
      const goldRgb = isDark ? '212, 175, 55' : '180, 138, 44';
      const textRgb = isDark ? '246, 242, 232' : '19, 28, 46';

      // Draw concentric web rings
      const levels = 4;
      for (let lvl = 1; lvl <= levels; lvl++) {
        const r = (maxRadius / levels) * lvl;
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${goldRgb}, ${lvl === levels ? 0.34 : 0.15})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw axis lines
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * maxRadius, cy + Math.sin(angle) * maxRadius);
        ctx.strokeStyle = `rgba(${goldRgb}, 0.2)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Compute polygon points
      const pts = RADAR_SCORES.map((score, i) => {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const r = (score / 100) * maxRadius * progress;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        return {
          x: cx + cosA * r,
          y: cy + sinA * r,
          labelX: cx + cosA * (maxRadius + 20),
          labelY: cy + sinA * (maxRadius + 22),
          score,
          label: axes[i] || '',
          angle,
          cosA,
        };
      });
      pointsRef.current = pts;

      // Fill radar polygon
      ctx.beginPath();
      pts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxRadius);
      grad.addColorStop(0, `rgba(${primaryRgb}, 0.35)`);
      grad.addColorStop(1, `rgba(${goldRgb}, 0.12)`);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = `rgba(${primaryRgb}, 0.9)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw vertices and axis labels
      pts.forEach((p, idx) => {
        const isHovered = hoveredIdx === idx;
        const glowRadius = isHovered ? 9 + Math.sin(pulsePhase) * 2 : 5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryRgb}, ${isHovered ? 0.35 : 0.18})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, isHovered ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${primaryRgb})`;
        ctx.fill();

        // Label
        ctx.font = `${isHovered ? '700' : '600'} 11.5px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = isHovered ? `rgb(${primaryRgb})` : `rgba(${textRgb}, 0.88)`;
        ctx.textAlign =
          Math.abs(p.cosA) < 0.2 ? 'center' : p.cosA > 0 ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.label, p.labelX, p.labelY);
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [axes, isDark, hoveredIdx]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH;
    const my = ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT;

    let closest = null;
    let minDist = 30;
    pointsRef.current.forEach((p, idx) => {
      const d = Math.hypot(mx - p.x, my - p.y);
      if (d < minDist) {
        minDist = d;
        closest = idx;
      }
    });
    setHoveredIdx(closest);
  };

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIdx(null)}
        className="w-full max-w-[440px] aspect-[440/350] cursor-crosshair"
      />
      <div className="mt-3 min-h-[28px] text-center">
        {hoveredIdx !== null ? (
          <span className="badge badge-primary badge-outline px-4 py-3 font-mono-code text-xs font-semibold">
            {axes[hoveredIdx]} — {RADAR_SCORES[hoveredIdx]}%
          </span>
        ) : (
          <span className="text-xs opacity-65">
            {axes[0]} • {RADAR_SCORES[0]}%
          </span>
        )}
      </div>
    </div>
  );
}
