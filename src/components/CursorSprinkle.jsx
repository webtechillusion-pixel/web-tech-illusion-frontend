import { useEffect, useRef } from 'react';

const COLORS = ['#3b82f6', '#60a5fa', '#38bdf8', '#f59e0b', '#a855f7', '#ffffff'];

const CursorSprinkle = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    let rafId = null;

    // Smooth follower ring + dot
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let targetRingScale = 1;
    let isVisible = false;
    let lastSpawnX = -999;
    let lastSpawnY = -999;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnParticles = (x, y, count = 3, burst = false) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.8 + Math.random() * 4.2 : 0.45 + Math.random() * 1.4;
        const isStar = burst ? Math.random() > 0.25 : Math.random() > 0.35;
        particles.push({
          x: x + (Math.random() - 0.5) * (burst ? 10 : 8),
          y: y + (Math.random() - 0.5) * (burst ? 10 : 8),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + (burst ? 0.2 : 0.3),
          size: burst ? 2.6 + Math.random() * 3.2 : 1.8 + Math.random() * 2.4,
          alpha: 1,
          decay: burst ? 0.018 + Math.random() * 0.014 : 0.02 + Math.random() * 0.016,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isStar,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.12,
        });
      }

      if (particles.length > 220) {
        particles = particles.slice(-220);
      }

      startLoop();
    };

    const drawStar = (x, y, radius, rotation, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = color;
      ctx.beginPath();
      const inner = radius * 0.28;
      for (let i = 0; i < 4; i++) {
        const a1 = (i * Math.PI) / 2;
        const a2 = a1 + Math.PI / 4;
        if (i === 0) ctx.moveTo(Math.cos(a1) * radius, Math.sin(a1) * radius);
        else ctx.lineTo(Math.cos(a1) * radius, Math.sin(a1) * radius);
        ctx.lineTo(Math.cos(a2) * inner, Math.sin(a2) * inner);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth spring lerp for outer cursor ring
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ringScale += (targetRingScale - ringScale) * 0.18;

      // Draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.vx *= 0.982;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        if (p.isStar) {
          drawStar(p.x, p.y, p.size * 1.65, p.rotation, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Draw sleek luminous cursor halo & core dot
      if (isVisible) {
        const radius = 15 * ringScale;
        ctx.save();
        ctx.beginPath();
        ctx.arc(ringX, ringY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = targetRingScale > 1 ? 'rgba(37, 99, 235, 0.55)' : 'rgba(59, 130, 246, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = 'rgba(59, 130, 246, 0.45)';
        ctx.shadowBlur = 12;
        ctx.stroke();

        // Subtle inner dot
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#2563eb';
        ctx.fill();
        ctx.restore();
      }

      const ringSettled =
        Math.abs(mouseX - ringX) < 0.25 &&
        Math.abs(mouseY - ringY) < 0.25 &&
        Math.abs(targetRingScale - ringScale) < 0.01;

      if (particles.length > 0 || (isVisible && !ringSettled)) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const isInteractive = (el) => {
      if (!el || !el.closest) return false;
      return Boolean(el.closest('a, button, input, select, textarea, [role="button"]'));
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;
      targetRingScale = isInteractive(e.target) ? 1.55 : 1;

      const dx = e.clientX - lastSpawnX;
      const dy = e.clientY - lastSpawnY;
      if (dx * dx + dy * dy >= 20) {
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        spawnParticles(e.clientX, e.clientY, 3, false);
      } else {
        startLoop();
      }
    };

    const onMouseDown = (e) => {
      targetRingScale = 0.8;
      spawnParticles(e.clientX, e.clientY, 16, true);
    };

    const onMouseUp = (e) => {
      targetRingScale = isInteractive(e.target) ? 1.55 : 1;
      startLoop();
    };

    const onMouseLeave = () => {
      isVisible = false;
      startLoop();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
};

export default CursorSprinkle;
