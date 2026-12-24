import { useEffect, useRef } from 'react';

const FIREWORK_PALETTES = [
  ['#FFC20E', '#FFE082', '#FFF8DC', '#F5A623'],
  ['#2DD4BF', '#5EEAD4', '#FFC20E', '#FFFFFF'],
  ['#FFD54F', '#FFB300', '#00BFA5', '#FFF3C4'],
];

export default function GalaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Floating golden ambient stardust
    const dustCount = Math.min(65, Math.floor((width * height) / 22000));
    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.4,
      vy: -(0.18 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.25,
    }));

    const rockets = [];
    const sparks = [];

    function spawnRocket(targetX, targetY) {
      const startX = targetX ?? width * (0.15 + Math.random() * 0.7);
      const peakY = targetY ?? height * (0.14 + Math.random() * 0.32);
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(7.5 + Math.random() * 3.2),
        peakY,
        color: palette[0],
        palette,
        trail: [],
      });
    }

    function explode(x, y, palette) {
      const count = 42 + Math.floor(Math.random() * 24);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 4.4;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.6 + Math.random() * 2.2,
          color: palette[i % palette.length],
          gravity: 0.045,
        });
      }
    }

    // Subtle sparkle trail on mouse move / touch
    let lastTrail = 0;
    const addTouchSparkle = (x, y) => {
      const now = performance.now();
      if (now - lastTrail < 35) return;
      lastTrail = now;
      for (let i = 0; i < 3; i++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2 - 0.4,
          life: 0.9,
          decay: 0.032,
          size: 1.5 + Math.random() * 1.6,
          color: i % 2 === 0 ? '#FFE082' : '#5EEAD4',
          gravity: 0.015,
        });
      }
    };

    const onPointerMove = (e) => addTouchSparkle(e.clientX, e.clientY);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Immediate opening grand fireworks volley
    spawnRocket(width * 0.25, height * 0.24);
    setTimeout(() => spawnRocket(width * 0.75, height * 0.22), 320);
    setTimeout(() => spawnRocket(width * 0.5, height * 0.18), 680);

    let lastLaunch = performance.now();

    function render(now) {
      // Soft transparent trail fade so firework arcs look luminous & silky
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Periodic gala fireworks every ~1.7s
      if (now - lastLaunch > 1700) {
        lastLaunch = now;
        spawnRocket();
        if (Math.random() > 0.55) {
          setTimeout(() => spawnRocket(), 260);
        }
      }

      // Draw floating golden stardust
      for (const p of dust) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.03;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const twinkle = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(255, 224, 130, ${twinkle})`
          : `rgba(94, 234, 212, ${twinkle * 0.85})`;
        ctx.fill();
      }

      // Update & draw ascending rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.06;

        // Glowing rocket trail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const a = ((t + 1) / r.trail.length) * 0.7;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 130, ${a})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF8DC';
        ctx.fill();

        if (r.y <= r.peakY || r.vy >= -0.8) {
          explode(r.x, r.y, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Update & draw chrysanthemum firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.982;
        s.vy = s.vy * 0.982 + s.gravity;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, s.life);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.5 + 0.5 * s.life), 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="bic-gala-canvas" aria-hidden="true" />;
}
