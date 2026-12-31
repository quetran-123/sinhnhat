import { useEffect, useRef } from 'react';

/**
 * 60fps Living Cinemagraph Ambient Layer for Scenes 1, 2, 4, and 5:
 * - Scene 0 (Silk & Water): shimmering golden water reflections + drifting bokeh orbs + rising golden dust
 * - Scene 1 (Mekong Bridge Night): flowing golden-cyan river light currents + shimmering bridge water reflections + warm fireflies
 * - Scene 3 (Peaceful River Night): soft drifting river mist + warm fireflies + central shimmering moonlight glints
 * - Scene 4 (Luminous Emerald Cosmos): twinkling 4-point golden stars + drifting stardust + occasional graceful shooting stars
 */
export default function SceneAmbientCanvas({ scene }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Seeded particle pools per scene
    const fireflies = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * w,
      y: h * (scene === 1 || scene === 3 ? 0.48 + Math.random() * 0.46 : 0.08 + Math.random() * 0.84),
      r: 1.4 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 14,
      vy: -(4 + Math.random() * 10),
      phase: Math.random() * Math.PI * 2,
      speed: 1.4 + Math.random() * 1.8,
      gold: i % 4 !== 0,
    }));

    const waterGlints = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: h * (0.74 + Math.random() * 0.24),
      len: 18 + Math.random() * 48,
      vx: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.34,
    }));

    const cosmosStars = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      speed: 1.2 + Math.random() * 2.4,
      isFourPoint: i % 5 === 0,
      gold: i % 3 !== 0,
    }));

    let shootingStar = null;
    let nextShootAt = performance.now() + 2600;
    let lastTime = performance.now();

    const drawFourPointStar = (x, y, size, alpha, color) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = size * 2.4;
      ctx.beginPath();
      ctx.moveTo(x, y - size);
      ctx.quadraticCurveTo(x + size * 0.14, y - size * 0.14, x + size, y);
      ctx.quadraticCurveTo(x + size * 0.14, y + size * 0.14, x, y + size);
      ctx.quadraticCurveTo(x - size * 0.14, y + size * 0.14, x - size, y);
      ctx.quadraticCurveTo(x - size * 0.14, y - size * 0.14, x, y - size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, w, h);

      // SCENE 0: Ethereal Silk & Shimmering Water Reflections
      if (scene === 0) {
        // Horizontal shimmering golden water reflections near bottom
        for (const g of waterGlints) {
          g.x += g.vx * dt;
          if (g.x - g.len > w) g.x = -g.len;
          const shimmer = 0.45 + 0.55 * Math.sin(t * 2.4 + g.phase);
          const grad = ctx.createLinearGradient(g.x - g.len, g.y, g.x + g.len, g.y);
          grad.addColorStop(0, 'rgba(255, 232, 158, 0)');
          grad.addColorStop(0.5, `rgba(255, 236, 174, ${(g.alpha * shimmer).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 232, 158, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(g.x - g.len, g.y, g.len * 2, 1.8);
        }

        // Drifting warm golden & mint bokeh motes
        for (const f of fireflies) {
          f.x += Math.sin(t * 0.6 + f.phase) * 10 * dt;
          f.y += f.vy * 0.55 * dt;
          if (f.y < -20) {
            f.y = h + 16;
            f.x = Math.random() * w;
          }
          const pulse = 0.35 + 0.65 * Math.sin(t * f.speed + f.phase);
          const rad = f.r * (1.8 + pulse * 0.9);
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad * 2.4);
          if (f.gold) {
            grad.addColorStop(0, `rgba(255, 242, 192, ${(0.72 * pulse).toFixed(3)})`);
            grad.addColorStop(0.5, `rgba(245, 200, 107, ${(0.25 * pulse).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(245, 200, 107, 0)');
          } else {
            grad.addColorStop(0, `rgba(176, 255, 244, ${(0.55 * pulse).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(126, 249, 236, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, rad * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // SCENE 1: Mekong Bridge Night — Glowing River Currents + Water Shimmer + Fireflies
      if (scene === 1) {
        // Soft flowing golden-cyan light wave ribbon on water
        ctx.save();
        for (let k = 0; k < 2; k++) {
          ctx.beginPath();
          const baseY = h * (0.82 + k * 0.065);
          for (let x = 0; x <= w; x += 24) {
            const y = baseY + Math.sin(x * 0.008 + t * (1.2 + k * 0.35) + k * 2) * (7 + k * 3);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = k === 0 ? 'rgba(255, 228, 146, 0.22)' : 'rgba(126, 249, 236, 0.18)';
          ctx.lineWidth = k === 0 ? 2 : 1.5;
          ctx.shadowColor = k === 0 ? 'rgba(255, 220, 120, 0.6)' : 'rgba(126, 249, 236, 0.5)';
          ctx.shadowBlur = 10;
          ctx.stroke();
        }
        ctx.restore();

        // Shimmering water reflections across lower Mekong river
        for (const g of waterGlints) {
          g.x += g.vx * 0.65 * dt;
          if (g.x - g.len > w) g.x = -g.len;
          const shimmer = 0.4 + 0.6 * Math.sin(t * 2.8 + g.phase);
          const grad = ctx.createLinearGradient(g.x - g.len, g.y, g.x + g.len, g.y);
          grad.addColorStop(0, 'rgba(255, 224, 130, 0)');
          grad.addColorStop(0.5, `rgba(255, 232, 156, ${(g.alpha * shimmer).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 224, 130, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(g.x - g.len, g.y, g.len * 2, 1.8);
        }

        // Warm fireflies hovering gently above the riverbanks
        for (const f of fireflies) {
          f.x += (f.vx + Math.sin(t * 0.9 + f.phase) * 12) * dt;
          f.y += Math.cos(t * 0.7 + f.phase) * 7 * dt;
          if (f.x < -10) f.x = w + 10;
          if (f.x > w + 10) f.x = -10;
          const pulse = 0.28 + 0.72 * Math.sin(t * f.speed + f.phase);
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3.4);
          grad.addColorStop(0, `rgba(255, 244, 186, ${(0.88 * pulse).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(245, 200, 107, ${(0.32 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(245, 200, 107, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // SCENE 3 (Cảnh 4): Tranquil River Night — Central Moonlight Shimmer + Drifting Mist + Fireflies
      if (scene === 3) {
        // Gentle central shimmering golden moonlight glints on the river
        for (let i = 0; i < 18; i++) {
          const gy = h * (0.64 + (i / 18) * 0.34);
          const spread = 24 + (i / 18) * 95;
          const gx = w * 0.5 + Math.sin(t * 1.3 + i * 1.7) * (spread * 0.35);
          const glen = 18 + (i / 18) * 46;
          const shimmer = 0.35 + 0.65 * Math.sin(t * 2.5 + i * 1.1);
          const grad = ctx.createLinearGradient(gx - glen, gy, gx + glen, gy);
          grad.addColorStop(0, 'rgba(255, 236, 174, 0)');
          grad.addColorStop(0.5, `rgba(255, 240, 186, ${(0.28 * shimmer).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 236, 174, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(gx - glen, gy, glen * 2, 1.8);
        }

        // Warm golden fireflies drifting peacefully near riverbanks
        for (const f of fireflies) {
          f.x += (f.vx * 0.7 + Math.sin(t * 0.7 + f.phase) * 9) * dt;
          f.y += Math.cos(t * 0.6 + f.phase) * 6 * dt;
          if (f.x < -10) f.x = w + 10;
          if (f.x > w + 10) f.x = -10;
          const pulse = 0.25 + 0.75 * Math.sin(t * f.speed + f.phase);
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3.2);
          grad.addColorStop(0, `rgba(255, 244, 194, ${(0.78 * pulse).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(245, 200, 107, ${(0.24 * pulse).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(245, 200, 107, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // SCENE 4 (Cảnh 5): Luminous Emerald Cosmos — Twinkling Stars + Occasional Shooting Star
      if (scene === 4) {
        for (const s of cosmosStars) {
          s.x += 2.2 * dt;
          if (s.x > w + 10) s.x = -10;
          const twinkle = 0.25 + 0.75 * Math.sin(t * s.speed + s.phase);
          if (s.isFourPoint) {
            drawFourPointStar(
              s.x,
              s.y,
              4.2 + s.r * 2.2,
              0.82 * twinkle,
              s.gold ? '#FFF0B8' : '#A6FFF5'
            );
          } else {
            ctx.fillStyle = s.gold
              ? `rgba(255, 240, 186, ${(0.72 * twinkle).toFixed(3)})`
              : `rgba(154, 248, 238, ${(0.62 * twinkle).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Occasional graceful golden shooting star across upper sky
        if (!shootingStar && now >= nextShootAt) {
          shootingStar = {
            x: w * (0.15 + Math.random() * 0.65),
            y: h * (0.06 + Math.random() * 0.22),
            vx: 360 + Math.random() * 180,
            vy: 115 + Math.random() * 65,
            life: 0,
            maxLife: 0.95,
          };
        }

        if (shootingStar) {
          shootingStar.life += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;
          const p = shootingStar.life / shootingStar.maxLife;
          const alpha = Math.sin(p * Math.PI) * 0.9;
          const tailX = shootingStar.x - shootingStar.vx * 0.16;
          const tailY = shootingStar.y - shootingStar.vy * 0.16;
          const grad = ctx.createLinearGradient(tailX, tailY, shootingStar.x, shootingStar.y);
          grad.addColorStop(0, 'rgba(255, 238, 178, 0)');
          grad.addColorStop(1, `rgba(255, 248, 214, ${alpha.toFixed(3)})`);
          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(shootingStar.x, shootingStar.y);
          ctx.stroke();
          ctx.restore();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
            nextShootAt = now + 3800 + Math.random() * 3400;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [scene]);

  return <canvas ref={canvasRef} className="scene-ambient-canvas" aria-hidden="true" />;
}
