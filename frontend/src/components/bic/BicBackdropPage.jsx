import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import logoMarkLight from '../../assets/bic-mark-light.png';
import galaBackdropImg from '../../assets/bic-futuristic-backdrop.jpg';
import bicEmblemLight from '../../assets/bic-emblem-light.png';

/**
 * High-Energy 60fps Digital-Transformation Motion Canvas
 * layered cleanly over the 4K Futuristic Cyber-Stage Artwork:
 * - Rising fiber-optic cyan & gold data streams along the perspective walls
 * - Dual glowing cyan & molten-gold comet orbits swirling around the "12"
 * - Breathing golden sunrise horizon pulse + glittering diamond lens flares
 */
function DigitalStageMotionCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Rising golden & cyan stardust
    const dust = Array.from({ length: 82 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.85,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.00018 + Math.random() * 0.00046,
      sway: 0.004 + Math.random() * 0.009,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.36,
    }));

    // High-speed diagonal digital light streaks racing inward along the perspective walls
    const speedStreaks = Array.from({ length: 14 }, (_, i) => ({
      isRight: i % 2 === 1,
      progress: Math.random(),
      speed: 0.0045 + Math.random() * 0.004,
      laneY: 0.14 + (i % 7) * 0.095,
      cyan: i % 3 !== 0,
    }));

    // Vertical rising fiber-optic data pulses
    const dataStreams = Array.from({ length: 16 }, (_, i) => ({
      x: i % 2 === 0 ? 0.03 + Math.random() * 0.25 : 0.72 + Math.random() * 0.25,
      y: Math.random(),
      len: 34 + Math.random() * 62,
      vy: 0.0016 + Math.random() * 0.0022,
      cyan: Math.random() > 0.35,
    }));

    // Twinkling 4-pointed diamond lens flares
    const flares = Array.from({ length: 12 }, () => ({
      x: 0.06 + Math.random() * 0.88,
      y: 0.08 + Math.random() * 0.68,
      size: 6 + Math.random() * 11,
      phase: Math.random() * Math.PI * 2,
      speed: 1.5 + Math.random() * 1.4,
    }));

    // Orbiting cyan & molten-gold comet trails around the central "12"
    const cometGold = [];
    const cometCyan = [];

    // Expanding golden shockwave rings pulsing out from the stage horizon
    const shockwaves = [];
    let nextShock = 0;

    // Molten-gold & cyan ember fountain erupting upward from the stage horizon
    const makeEmber = () => ({
      x: 0.5 + (Math.random() - 0.5) * 0.36,
      y: 0.79 + Math.random() * 0.03,
      vx: (Math.random() - 0.5) * 0.0011,
      vy: -(0.0016 + Math.random() * 0.0034),
      life: 0.4 + Math.random() * 0.6,
      r: 1 + Math.random() * 2.4,
      gold: Math.random() > 0.3,
    });
    const embers = Array.from({ length: 64 }, makeEmber);

    const drawStar4 = (x, y, size, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(255, 248, 212, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.11, -size * 0.11, size, 0);
      ctx.quadraticCurveTo(size * 0.11, size * 0.11, 0, size);
      ctx.quadraticCurveTo(-size * 0.11, size * 0.11, -size, 0);
      ctx.quadraticCurveTo(-size * 0.11, -size * 0.11, 0, -size);
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (now) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);

      // 1. Breathing golden sunrise pulse on the stage horizon
      const hx = width * 0.5;
      const hy = height * 0.79;
      const pulse = 0.76 + 0.24 * Math.sin(t * 1.6);
      const hGrad = ctx.createRadialGradient(hx, hy, 4, hx, hy, width * 0.26);
      hGrad.addColorStop(0, `rgba(255, 248, 210, ${(0.52 * pulse).toFixed(3)})`);
      hGrad.addColorStop(0.32, `rgba(255, 204, 72, ${(0.22 * pulse).toFixed(3)})`);
      hGrad.addColorStop(1, 'rgba(255, 204, 72, 0)');
      ctx.fillStyle = hGrad;
      ctx.fillRect(hx - width * 0.28, hy - height * 0.2, width * 0.56, height * 0.34);

      ctx.globalCompositeOperation = 'lighter';

      // 1b. Sequential glowing pulse chasing along the neon chevron arrows (>>> and <<<)
      for (let k = 0; k < 3; k++) {
        const inten = Math.max(0, Math.sin(t * 3.2 - k * 0.95));
        const rad = Math.min(width * 0.06, 96);
        const lx = width * (0.115 + k * 0.066);
        const rx2 = width * (0.885 - k * 0.066);
        const gy = height * 0.47;
        [lx, rx2].forEach((gx) => {
          const cg = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
          cg.addColorStop(0, `rgba(40, 255, 240, ${(0.5 * inten).toFixed(3)})`);
          cg.addColorStop(1, 'rgba(40, 255, 240, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(gx, gy, rad, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 1c. Vertical cyan scanner bands sweeping across both perspective grid walls
      const scanP = (t * 0.16) % 1;
      const scanL = width * (0.01 + scanP * 0.34);
      const scanR = width * (0.99 - scanP * 0.34);
      const scanFade = Math.sin(scanP * Math.PI);
      [scanL, scanR].forEach((sx) => {
        const sg = ctx.createLinearGradient(sx - 70, 0, sx + 70, 0);
        sg.addColorStop(0, 'rgba(24, 246, 232, 0)');
        sg.addColorStop(0.5, `rgba(24, 246, 232, ${(0.26 * scanFade).toFixed(3)})`);
        sg.addColorStop(1, 'rgba(24, 246, 232, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(sx - 70, height * 0.04, 140, height * 0.78);
      });

      // 1d. Expanding golden shockwave rings from the horizon
      if (t >= nextShock) {
        shockwaves.push({ born: t });
        nextShock = t + 2.6;
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const age = (t - shockwaves[i].born) / 3.6;
        if (age >= 1) {
          shockwaves.splice(i, 1);
          continue;
        }
        const srx = width * (0.06 + age * 0.52);
        const sry = srx * 0.115;
        ctx.strokeStyle = `rgba(255, 214, 92, ${((1 - age) * 0.7).toFixed(3)})`;
        ctx.lineWidth = 2.4 * (1 - age) + 0.6;
        ctx.beginPath();
        ctx.ellipse(hx, height * 0.865, srx, sry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 1e. Rotating HUD rings with tick marks encircling the giant "12"
      const hudX = width * 0.5;
      const hudY = height * 0.385;
      const hudR = Math.min(width * 0.2, height * 0.34);
      ctx.save();
      ctx.translate(hudX, hudY);
      ctx.rotate(t * 0.18);
      ctx.strokeStyle = 'rgba(94, 248, 234, 0.34)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([34, 20, 10, 20]);
      ctx.beginPath();
      ctx.arc(0, 0, hudR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const major = i % 4 === 0;
        ctx.strokeStyle = major ? 'rgba(255, 220, 110, 0.7)' : 'rgba(255, 220, 110, 0.3)';
        ctx.lineWidth = major ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (hudR + 6), Math.sin(a) * (hudR + 6));
        ctx.lineTo(Math.cos(a) * (hudR + (major ? 18 : 12)), Math.sin(a) * (hudR + (major ? 18 : 12)));
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(hudX, hudY);
      ctx.rotate(-t * 0.3);
      ctx.strokeStyle = 'rgba(255, 214, 92, 0.3)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([60, 28]);
      ctx.beginPath();
      ctx.arc(0, 0, hudR * 0.86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 1f. Ember fountain erupting from the golden horizon
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.vy *= 0.9985;
        e.life -= 0.0062;
        if (e.life <= 0 || e.y < 0.06) {
          embers[i] = makeEmber();
          continue;
        }
        ctx.beginPath();
        ctx.arc(e.x * width, e.y * height, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.gold
          ? `rgba(255, 214, 96, ${Math.min(1, e.life * 1.3).toFixed(3)})`
          : `rgba(80, 252, 240, ${Math.min(1, e.life * 1.2).toFixed(3)})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';

      // 2. Diagonal digital speed streaks racing along left & right perspective grids
      for (const s of speedStreaks) {
        s.progress = (s.progress + s.speed) % 1;
        const fade = Math.sin(s.progress * Math.PI);
        const startX = s.isRight
          ? width * (0.98 - s.progress * 0.3)
          : width * (0.02 + s.progress * 0.3);
        const startY = height * (s.laneY + s.progress * 0.14);
        const dx = s.isRight ? -92 : 92;
        const dy = 24;
        const col = s.cyan ? '20, 248, 232' : '255, 214, 82';
        const g = ctx.createLinearGradient(startX, startY, startX + dx, startY + dy);
        g.addColorStop(0, `rgba(${col}, 0)`);
        g.addColorStop(0.65, `rgba(${col}, ${(0.72 * fade).toFixed(3)})`);
        g.addColorStop(1, `rgba(255, 255, 255, ${(0.85 * fade).toFixed(3)})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(startX + dx, startY + dy);
        ctx.stroke();
      }

      // 3. Vertical fiber-optic data streams on wings
      for (const ds of dataStreams) {
        ds.y -= ds.vy;
        if (ds.y < -0.1) ds.y = 0.86;
        const sx = ds.x * width;
        const sy = ds.y * height;
        const rgb = ds.cyan ? '24, 246, 232' : '255, 216, 94';
        const g = ctx.createLinearGradient(sx, sy, sx, sy + ds.len);
        g.addColorStop(0, `rgba(${rgb}, 0.82)`);
        g.addColorStop(0.4, `rgba(${rgb}, 0.25)`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx, sy + ds.len);
        ctx.stroke();
      }

      // 4. Dual Glowing Orbiting Comet Trails around the central "12"
      const cx = width * 0.5;
      const cy = height * 0.38;
      const rx = Math.min(width * 0.21, 310);
      const ry = Math.min(height * 0.125, 102);
      const tilt = -0.22;

      const pushComet = (trail, angle) => {
        const lx = Math.cos(angle) * rx;
        const ly = Math.sin(angle) * ry;
        trail.push({
          x: cx + lx * Math.cos(tilt) - ly * Math.sin(tilt),
          y: cy + lx * Math.sin(tilt) + ly * Math.cos(tilt),
        });
        if (trail.length > 36) trail.shift();
      };

      pushComet(cometCyan, t * 1.35);
      pushComet(cometGold, t * 1.35 + Math.PI);

      const drawComet = (trail, rgb) => {
        for (let i = 1; i < trail.length; i++) {
          const f = i / trail.length;
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.strokeStyle = `rgba(${rgb}, ${(f * 0.88).toFixed(3)})`;
          ctx.lineWidth = f * 6;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        const head = trail[trail.length - 1];
        if (head) {
          ctx.beginPath();
          ctx.arc(head.x, head.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = `rgb(${rgb})`;
          ctx.shadowBlur = 18;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      };

      drawComet(cometCyan, '18, 248, 234');
      drawComet(cometGold, '255, 206, 68');

      // 5. Rising golden & cyan stardust
      for (const p of dust) {
        p.y -= p.vy;
        if (p.y < 0.02) {
          p.y = 0.85;
          p.x = Math.random();
        }
        const px = (p.x + Math.sin(t * 0.7 + p.phase) * p.sway) * width;
        const py = p.y * height;
        const tw = 0.3 + 0.7 * Math.sin(t * 2.8 + p.phase);
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(255, 230, 140, ${(0.9 * tw).toFixed(3)})`
          : `rgba(82, 252, 240, ${(0.84 * tw).toFixed(3)})`;
        ctx.fill();
      }

      // 6. Twinkling 4-point lens flares
      for (const fl of flares) {
        const tw = Math.max(0, Math.sin(t * fl.speed + fl.phase));
        if (tw > 0.18) {
          drawStar4(fl.x * width, fl.y * height, fl.size * (0.6 + tw * 0.5), tw * 0.88);
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="backdrop-motion-canvas" aria-hidden="true" />;
}

export default function BicBackdropPage() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const hideTimerRef = useRef(0);

  useEffect(() => {
    document.title = 'Kỷ Niệm 12 Năm Thành Lập BIC Cửu Long (2015 - 2027)';

    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);

    const pokeControls = () => {
      setShowControls(true);
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => setShowControls(false), 2600);
    };
    pokeControls();
    window.addEventListener('mousemove', pokeControls, { passive: true });
    window.addEventListener('touchstart', pokeControls, { passive: true });

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('mousemove', pokeControls);
      window.removeEventListener('touchstart', pokeControls);
      window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      className="led-backdrop-viewport led-4k-stage"
      onDoubleClick={toggleFullscreen}
      aria-label="Kỷ niệm 12 năm thành lập BIC Cửu Long"
    >
      {/* 4K Futuristic Digital-Transformation Stage Artwork */}
      <img src={galaBackdropImg} alt="" className="led-4k-bg-image" aria-hidden="true" />

      {/* Vibrant Ambient Stage Glow */}
      <div className="led-4k-ambient-sweep" aria-hidden="true" />

      {/* Live 60fps Digital Speed Streaks, Fiber Streams & Orbiting Comets */}
      <DigitalStageMotionCanvas />

      {/* Blazing High-Contrast Neon-Cyan & Molten-Gold Hero Lockup (100% Verbatim Copy) */}
      <main className="led-4k-hero led-digital-hero">
        <header className="led-4k-brand">
          <img src={logoMarkLight} alt="BIC" className="led-4k-mark" />
          <span className="led-4k-branch">CỬU LONG</span>
        </header>

        <div className="led-4k-twelve-row">
          <span className="led-digital-side side-left">KỶ NIỆM</span>

          <div className="led-4k-twelve-svg-wrap">
            <svg
              className="led-4k-twelve-svg"
              viewBox="0 0 500 280"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="12"
            >
              <defs>
                {/* Blazing Electric-Cyan Crystal Core Fill */}
                <linearGradient id="neonCyanCore" x1="10%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0%" stopColor="#FFF8E2" />
                  <stop offset="28%" stopColor="#FFCB5C" />
                  <stop offset="62%" stopColor="#F7931E" />
                  <stop offset="100%" stopColor="#E27A0A" />
                </linearGradient>
                <radialGradient id="twelveBackGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFC85A" stopOpacity="0.42" />
                  <stop offset="55%" stopColor="#F7931E" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#006B68" stopOpacity="0" />
                </radialGradient>

                {/* BIC Amber-Orange Bevel Rim */}
                <linearGradient id="moltenGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE9BE" />
                  <stop offset="35%" stopColor="#FFB52E" />
                  <stop offset="70%" stopColor="#F7931E" />
                  <stop offset="100%" stopColor="#FFDFA0" />
                </linearGradient>

                {/* Volumetric Swirl Ribbons (BIC teal + amber) */}
                <linearGradient id="swirlCyan" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#26B8A2" stopOpacity="0" />
                  <stop offset="32%" stopColor="#8EE6D6" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#1FA391" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#26B8A2" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="swirlGold" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#F7931E" stopOpacity="0" />
                  <stop offset="34%" stopColor="#FFE0A0" stopOpacity="0.95" />
                  <stop offset="70%" stopColor="#F7931E" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F7931E" stopOpacity="0" />
                </linearGradient>

                <filter id="digitalTwelveBloom" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#26B8A2" floodOpacity="0.6" />
                  <feDropShadow dx="0" dy="4" stdDeviation="14" floodColor="#F7931E" floodOpacity="0.55" />
                </filter>
              </defs>

              {/* Radiant glow disc + giant rotating BIC 4-petal emblem watermark behind "12" */}
              <circle cx="250" cy="140" r="190" fill="url(#twelveBackGlow)" />
              <image
                href={bicEmblemLight}
                x="86"
                y="-16"
                width="328"
                height="311"
                className="led-12-emblem-spin"
              />

              {/* Swirling Dual-Tone Volumetric Orbits */}
              <ellipse
                cx="250"
                cy="144"
                rx="226"
                ry="68"
                transform="rotate(-14 250 144)"
                fill="none"
                stroke="url(#swirlCyan)"
                strokeWidth="7.5"
                strokeDasharray="300 180 120 180"
                className="led-orbit-path-cyan"
                filter="url(#digitalTwelveBloom)"
              />
              <ellipse
                cx="250"
                cy="148"
                rx="214"
                ry="58"
                transform="rotate(-11 250 148)"
                fill="none"
                stroke="url(#swirlGold)"
                strokeWidth="6"
                strokeDasharray="260 200 130 160"
                className="led-orbit-path-gold"
                filter="url(#digitalTwelveBloom)"
              />

              {/* Giant BIC-colored "12": deep extrusion + white-hot teal core + bold amber bevel */}
              <text
                x="254"
                y="238"
                textAnchor="middle"
                className="led-digital-svg-num"
                fill="#4A2402"
                stroke="#4A2402"
                strokeWidth="12"
                opacity="0.9"
              >
                12
              </text>
              <text
                x="250"
                y="230"
                textAnchor="middle"
                className="led-digital-svg-num led-digital-svg-num-main"
                fill="url(#neonCyanCore)"
                stroke="#FFF6E0"
                strokeWidth="9"
                paintOrder="stroke fill"
                filter="url(#digitalTwelveBloom)"
              >
                12
              </text>
            </svg>
          </div>

          <span className="led-digital-side side-right">NĂM</span>
        </div>

        <div className="led-digital-years">2015 - 2027</div>
        <div className="led-digital-flare-bar" aria-hidden="true" />

        <h1 className="led-digital-headline">THÀNH LẬP BIC CỬU LONG</h1>

        <p className="led-4k-date">Đồng Tháp, ngày 01 tháng 01 năm 2027</p>
      </main>

      {/* Auto-hiding Fullscreen Toggle */}
      <button
        type="button"
        className={`led-fs-btn ${showControls ? 'is-visible' : ''}`}
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Chiếu toàn màn hình'}
        title={isFullscreen ? 'Thoát toàn màn hình' : 'Chiếu toàn màn hình (hoặc nhấp đúp)'}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        <span>{isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}</span>
      </button>
    </div>
  );
}
