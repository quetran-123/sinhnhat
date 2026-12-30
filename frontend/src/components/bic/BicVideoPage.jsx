import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import logoMarkLight from '../../assets/bic-mark-light.png';

const CANVAS_W = 1920;
const CANVAS_H = 1080;
const TOTAL_DURATION = 105; // 1 phút 45 giây

// 28 curated real photos spanning all chapters in 3 emotional acts
const TIMELINE = [
  // INTRO (0 - 8s)
  {
    type: 'intro',
    start: 0,
    end: 8,
    headline: '01.01.2015',
    sub: 'Mọi hành trình lớn đều bắt đầu từ một niềm tin.',
  },

  // ACT 1: TỰ HÀO HÀNH TRÌNH ĐÃ QUA (8 - 34s)
  {
    type: 'act-title',
    start: 8,
    end: 11.2,
    actNum: 'HỒI I',
    title: 'Tự Hào Hành Trình Đã Qua',
    sub: 'Những bước chân đầu tiên và dấu ấn 12 năm vững bước',
  },
  { type: 'photo', start: 11.2, end: 14.1, src: '/album-real/ch1-01.jpg', fx: 0, caption: '01.01.2015 — Ngày ấy chúng ta gặp nhau', sub: '12 năm vững bước — 12 năm tự hào mang tên BIC Cửu Long.' },
  { type: 'photo', start: 14.1, end: 17.0, src: '/album-real/ch1-02.jpg', fx: 1, caption: 'Những viên gạch đầu tiên đầy nhiệt huyết', sub: '12 năm vững bước — 12 năm tự hào mang tên BIC Cửu Long.' },
  { type: 'photo', start: 17.0, end: 19.9, src: '/album-real/ch1-04.jpg', fx: 2, caption: 'Kiên định niềm tin từ thuở sơ khai', sub: '12 năm vững bước — 12 năm tự hào mang tên BIC Cửu Long.' },
  { type: 'photo', start: 19.9, end: 22.8, src: '/album-real/ch1-06.jpg', fx: 3, caption: 'Đặt nền móng vững chắc tại vùng đất Chín Rồng', sub: '12 năm vững bước — 12 năm tự hào mang tên BIC Cửu Long.' },
  { type: 'photo', start: 22.8, end: 25.6, src: '/album-real/ch5-01.jpg', fx: 0, caption: 'Những khoảnh khắc làm nên tự hào', sub: 'Chính sự kiên định đã viết nên 12 năm rực rỡ.' },
  { type: 'photo', start: 25.6, end: 28.4, src: '/album-real/ch5-03.jpg', fx: 1, caption: 'Dấu ấn vinh danh và những cột mốc đáng nhớ', sub: 'Chính sự kiên định đã viết nên 12 năm rực rỡ.' },
  { type: 'photo', start: 28.4, end: 31.2, src: '/album-real/ch5-06.jpg', fx: 2, caption: 'Khẳng định vị thế uy tín hàng đầu ĐBSCL', sub: 'Chính sự kiên định đã viết nên 12 năm rực rỡ.' },
  { type: 'photo', start: 31.2, end: 34.0, src: '/album-real/ch5-08.jpg', fx: 3, caption: 'Tự hào tập thể BIC Cửu Long bản lĩnh', sub: 'Chính sự kiên định đã viết nên 12 năm rực rỡ.' },

  // ACT 2: TRÂN TRỌNG NHỮNG NGƯỜI ĐỒNG HÀNH (34 - 70s)
  {
    type: 'act-title',
    start: 34.0,
    end: 37.2,
    actNum: 'HỒI II',
    title: 'Trân Trọng Những Người Đồng Hành',
    sub: 'Từ đồng nghiệp đến đồng đội — cùng nhau đi qua mọi chặng đường',
  },
  { type: 'photo', start: 37.2, end: 40.2, src: '/album-real/ch2-01.jpg', fx: 0, caption: 'Từ đồng nghiệp đến đồng đội', sub: 'Đi qua thử thách cùng nhau, lan tỏa yêu thương cùng nhau.' },
  { type: 'photo', start: 40.2, end: 43.2, src: '/album-real/ch3-01.jpg', fx: 1, caption: '2021 — Chung tay sẻ chia vượt qua đại dịch COVID-19', sub: 'Đi qua thử thách cùng nhau, lan tỏa yêu thương cùng nhau.' },
  { type: 'photo', start: 43.2, end: 46.2, src: '/album-real/ch3-09.jpg', fx: 2, caption: '2022 — Thành kính tri ân Ngày Thương binh – Liệt sĩ', sub: 'Đi qua thử thách cùng nhau, lan tỏa yêu thương cùng nhau.' },
  { type: 'photo', start: 46.2, end: 49.2, src: '/album-real/ch3-13.jpg', fx: 3, caption: 'Hiến máu nhân đạo — Lan tỏa tấm lòng nhân ái', sub: 'Đi qua thử thách cùng nhau, lan tỏa yêu thương cùng nhau.' },
  { type: 'photo', start: 49.2, end: 52.2, src: '/album-real/ch3-17.jpg', fx: 0, caption: 'Sẻ chia yêu thương vì cộng đồng', sub: 'Đi qua thử thách cùng nhau, lan tỏa yêu thương cùng nhau.' },
  { type: 'photo', start: 52.2, end: 55.2, src: '/album-real/ch4-02.jpg', fx: 1, caption: 'Thanh xuân đâu chỉ có công việc', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },
  { type: 'photo', start: 55.2, end: 58.2, src: '/album-real/ch4-08.jpg', fx: 2, caption: 'Những chuyến đi tràn ngập tiếng cười', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },
  { type: 'photo', start: 58.2, end: 61.2, src: '/album-real/ch4-14.jpg', fx: 3, caption: 'Làm hết sức — Chơi hết mình', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },
  { type: 'photo', start: 61.2, end: 64.2, src: '/album-real/ch4-20.jpg', fx: 0, caption: 'Những gương mặt đã viết nên thanh xuân BIC Cửu Long', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },
  { type: 'photo', start: 64.2, end: 67.1, src: '/album-real/ch4-26.jpg', fx: 1, caption: 'Một tập thể gắn kết — Một đại gia đình', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },
  { type: 'photo', start: 67.1, end: 70.0, src: '/album-real/ch4-31.jpg', fx: 2, caption: 'Trân quý từng khoảnh khắc có nhau', sub: 'Thành tựu lớn nhất sau 12 năm — là chúng ta vẫn ở đây, bên cạnh nhau.' },

  // ACT 3: KHÁT VỌNG CHẶNG ĐƯỜNG PHÍA TRƯỚC (70 - 93s)
  {
    type: 'act-title',
    start: 70.0,
    end: 72.8,
    actNum: 'HỒI III',
    title: 'Khát Vọng Chặng Đường Phía Trước',
    sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới',
  },
  { type: 'photo', start: 72.8, end: 75.1, src: '/album-real/ch6-01.jpg', fx: 0, caption: 'Và hôm nay, chúng ta vẫn ở đây', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 75.1, end: 77.4, src: '/album-real/ch6-03.jpg', fx: 1, caption: 'Rạng rỡ nụ cười đại gia đình BIC Cửu Long', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 77.4, end: 79.7, src: '/album-real/ch6-05.jpg', fx: 2, caption: 'Sẵn sàng chinh phục những đỉnh cao mới', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 79.7, end: 82.0, src: '/album-real/ch6-06.jpg', fx: 3, caption: 'Tiên phong chuyển đổi số — Nâng tầm chất lượng', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 82.0, end: 84.3, src: '/album-real/ch6-07.jpg', fx: 0, caption: 'Đoàn kết một lòng — Tỏa sáng vươn xa', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 84.3, end: 86.5, src: '/album-real/ch6-08.jpg', fx: 1, caption: 'Cùng nhau viết tiếp hành trình tự hào', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 86.5, end: 88.7, src: '/album-real/ch6-09.jpg', fx: 2, caption: 'Bứt phá 2027 — Vươn tầm cao mới', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 88.7, end: 90.9, src: '/album-real/ch6-10.jpg', fx: 3, caption: 'Cùng nhau viết tiếp chặng đường rực rỡ', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },
  { type: 'photo', start: 90.9, end: 93.0, src: '/album-real/ch6-11.jpg', fx: 0, caption: 'Chào đón tuổi 12 rực rỡ!', sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới.' },

  // GRAND OUTRO (93 - 105s)
  {
    type: 'outro',
    start: 93.0,
    end: 105.0,
  },
];

const SPARKS = Array.from({ length: 42 }, (_, i) => ({
  x: ((i * 197.3) % 100) / 100,
  y: ((i * 83.7) % 100) / 100,
  r: 1.5 + (i % 4) * 1.1,
  speed: 0.018 + (i % 5) * 0.009,
  phase: i * 1.3,
  gold: i % 3 !== 0,
}));

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - (1 - x) ** 3;
}

function drawCoverImage(ctx, img, w, h, scale = 1, dx = 0, dy = 0) {
  if (!img || !img.naturalWidth) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW;
  let drawH;
  if (imgRatio > boxRatio) {
    drawH = h * scale;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * scale;
    drawH = drawW / imgRatio;
  }
  const x = (w - drawW) / 2 + dx;
  const y = (h - drawH) * 0.36 + dy;
  ctx.drawImage(img, x, y, drawW, drawH);
}

function drawGalaBackdrop(ctx, t, boostGold = 0) {
  const grad = ctx.createRadialGradient(
    CANVAS_W * 0.5,
    CANVAS_H * 0.44,
    80,
    CANVAS_W * 0.5,
    CANVAS_H * 0.5,
    CANVAS_W * 0.72
  );
  grad.addColorStop(0, boostGold ? '#065753' : '#054442');
  grad.addColorStop(0.55, '#022a2c');
  grad.addColorStop(1, '#011517');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle rotating golden sunburst rays
  ctx.save();
  ctx.translate(CANVAS_W / 2, CANVAS_H * 0.45);
  ctx.rotate(t * 0.04);
  for (let i = 0; i < 16; i++) {
    ctx.rotate((Math.PI * 2) / 16);
    const rayGrad = ctx.createLinearGradient(0, 0, 0, -900);
    rayGrad.addColorStop(0, `rgba(245, 200, 107, ${0.07 + boostGold * 0.08})`);
    rayGrad.addColorStop(1, 'rgba(245, 200, 107, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-34, -900);
    ctx.lineTo(34, -900);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Rising golden & teal bokeh sparks
  for (const s of SPARKS) {
    const sy = ((s.y - t * s.speed) % 1 + 1) % 1;
    const sx = s.x + Math.sin(t * 0.7 + s.phase) * 0.012;
    const alpha = (0.35 + 0.5 * Math.sin(t * 2.2 + s.phase)) * (1 - Math.abs(sy - 0.5) * 1.4);
    if (alpha <= 0) continue;
    ctx.beginPath();
    ctx.arc(sx * CANVAS_W, sy * CANVAS_H, s.r * (1 + boostGold * 0.35), 0, Math.PI * 2);
    ctx.fillStyle = s.gold
      ? `rgba(255, 224, 138, ${clamp01(alpha)})`
      : `rgba(126, 249, 236, ${clamp01(alpha * 0.85)})`;
    ctx.fill();
  }
}

function drawGoldFrameAndLogo(ctx, logoImg, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(245, 200, 107, 0.36)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, CANVAS_W - 72, CANVAS_H - 72);

  if (logoImg && logoImg.naturalWidth) {
    const lh = 46;
    const lw = (logoImg.naturalWidth / logoImg.naturalHeight) * lh;
    ctx.drawImage(logoImg, 64, 58, lw, lh);
    ctx.font = '700 22px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = '#fff5d6';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('CỬU LONG', 64 + lw + 12, 58 + lh / 2 + 1);
  }
  ctx.restore();
}

function drawPhotoSlide(ctx, seg, img, t, alpha = 1) {
  const dur = seg.end - seg.start;
  const p = clamp01((t - seg.start) / dur);

  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft ambilight blurred backdrop so any photo aspect ratio looks rich
  if (img && img.naturalWidth) {
    ctx.save();
    ctx.filter = 'blur(26px) brightness(0.45)';
    drawCoverImage(ctx, img, CANVAS_W, CANVAS_H, 1.12, 0, 0);
    ctx.restore();

    // Main crisp photo with gentle Ken Burns motion (4 styles)
    const zoom = seg.fx === 2 ? 1.09 - p * 0.07 : 1.02 + p * 0.07;
    const panX = seg.fx === 1 ? (0.5 - p) * 46 : seg.fx === 3 ? (p - 0.5) * 46 : 0;
    const panY = (0.5 - p) * 16;
    drawCoverImage(ctx, img, CANVAS_W, CANVAS_H, zoom, panX, panY);
  }

  // Soft bottom cinema vignette for readable Vietnamese typography
  const scrim = ctx.createLinearGradient(0, CANVAS_H * 0.48, 0, CANVAS_H);
  scrim.addColorStop(0, 'rgba(1, 18, 20, 0)');
  scrim.addColorStop(0.55, 'rgba(1, 18, 20, 0.52)');
  scrim.addColorStop(1, 'rgba(1, 15, 17, 0.88)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, CANVAS_H * 0.48, CANVAS_W, CANVAS_H * 0.52);

  // Subtle golden light sweep on slide entry
  if (p < 0.28) {
    const sp = p / 0.28;
    const sweepX = -400 + sp * (CANVAS_W + 800);
    const sGrad = ctx.createLinearGradient(sweepX - 240, 0, sweepX + 240, 0);
    sGrad.addColorStop(0, 'rgba(255, 232, 165, 0)');
    sGrad.addColorStop(0.5, `rgba(255, 236, 178, ${(1 - sp) * 0.24})`);
    sGrad.addColorStop(1, 'rgba(255, 232, 165, 0)');
    ctx.fillStyle = sGrad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }

  // Editorial bottom-left caption & emotional subtitle
  const textFade = easeOutCubic(Math.min(1, p * 4.5));
  const slideUp = (1 - textFade) * 18;
  ctx.save();
  ctx.globalAlpha = alpha * textFade;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#fce5a2';
  ctx.font = 'italic 700 50px "Playfair Display", Georgia, serif';
  ctx.fillText(seg.caption, 86, CANVAS_H - 132 + slideUp);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.font = '500 28px "Be Vietnam Pro", sans-serif';
  ctx.fillText(seg.sub, 86, CANVAS_H - 82 + slideUp);
  ctx.restore();

  ctx.restore();
}

export default function BicVideoPage() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const imgsRef = useRef(new Map());
  const logoRef = useRef(null);
  const audio1Ref = useRef(null);
  const audio2Ref = useRef(null);

  const [readyCount, setReadyCount] = useState(0);
  const totalImages = TIMELINE.filter((s) => s.type === 'photo').length;
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const timeRef = useRef(0);
  const playingRef = useRef(false);
  const mutedRef = useRef(false);

  useEffect(() => {
    document.title = 'Video Kỷ Niệm 12 Năm — BIC Cửu Long (1p45)';

    // Load white BIC logo
    const lImg = new Image();
    lImg.src = logoMarkLight;
    lImg.onload = () => {
      logoRef.current = lImg;
    };

    // Preload all 28 curated photos
    let loaded = 0;
    TIMELINE.filter((s) => s.type === 'photo').forEach((seg) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = seg.src;
      img.onload = () => {
        imgsRef.current.set(seg.src, img);
        loaded += 1;
        setReadyCount(loaded);
      };
      img.onerror = () => {
        loaded += 1;
        setReadyCount(loaded);
      };
    });
  }, []);

  const syncAudio = useCallback((t, playNow) => {
    const a1 = audio1Ref.current;
    const a2 = audio2Ref.current;
    if (!a1 || !a2) return;

    const isMuted = mutedRef.current;
    if (!playNow) {
      a1.pause();
      a2.pause();
      return;
    }

    // Track 1: 0 -> 71.5s (smooth fade out 69 -> 71.5s)
    // Track 2: 69 -> 105s (smooth fade in 69 -> 71.5s, fade out 102 -> 105s)
    if (t < 71.5) {
      const vol1 = t > 69 ? clamp01((71.5 - t) / 2.5) : 1;
      a1.volume = isMuted ? 0 : vol1 * 0.85;
      if (Math.abs(a1.currentTime - (t % (a1.duration || 120))) > 0.8) {
        try {
          a1.currentTime = t % (a1.duration || 120);
        } catch {
          // ignore
        }
      }
      if (a1.paused) a1.play().catch(() => {});
    } else {
      a1.pause();
    }

    if (t >= 69) {
      const t2 = t - 69;
      const fadeIn = clamp01(t2 / 2.5);
      const fadeOut = t > 102 ? clamp01((105 - t) / 3) : 1;
      a2.volume = isMuted ? 0 : fadeIn * fadeOut * 0.9;
      if (Math.abs(a2.currentTime - (t2 % (a2.duration || 180))) > 0.8) {
        try {
          a2.currentTime = t2 % (a2.duration || 180);
        } catch {
          // ignore
        }
      }
      if (a2.paused) a2.play().catch(() => {});
    } else {
      a2.pause();
    }
  }, []);

  const renderFrame = useCallback((t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const activeIdx = TIMELINE.findIndex((s) => t >= s.start && t < s.end);
    const seg = activeIdx >= 0 ? TIMELINE[activeIdx] : TIMELINE[TIMELINE.length - 1];
    const prevSeg = activeIdx > 0 ? TIMELINE[activeIdx - 1] : null;
    const localT = t - seg.start;
    const dur = seg.end - seg.start;
    const p = clamp01(localT / dur);

    if (seg.type === 'intro') {
      drawGalaBackdrop(ctx, t, 0.25);
      drawGoldFrameAndLogo(ctx, logoRef.current, easeOutCubic(p * 3));

      // Rewinding year counter 2027 -> 2015 during first 2.6s
      const rewindP = easeOutCubic(clamp01(localT / 2.6));
      const displayYear = Math.round(2027 - rewindP * 12);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const fadeOut = p > 0.82 ? clamp01((1 - p) / 0.18) : 1;
      ctx.globalAlpha = easeOutCubic(p * 3) * fadeOut;

      ctx.font = 'italic 700 132px "Playfair Display", Georgia, serif';
      const yGrad = ctx.createLinearGradient(0, 340, 0, 480);
      yGrad.addColorStop(0, '#fff7d6');
      yGrad.addColorStop(0.5, '#f5c86b');
      yGrad.addColorStop(1, '#d49a2a');
      ctx.fillStyle = yGrad;
      ctx.shadowColor = 'rgba(245, 200, 107, 0.5)';
      ctx.shadowBlur = 32;
      ctx.fillText(displayYear === 2015 ? '01.01.2015' : String(displayYear), CANVAS_W / 2, 430);

      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.font = 'italic 600 44px "Playfair Display", Georgia, serif';
      ctx.fillText(seg.sub, CANVAS_W / 2, 560);

      ctx.fillStyle = '#8ef0e4';
      ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText('KỶ NIỆM 12 NĂM THÀNH LẬP BIC CỬU LONG  ✦  2015 – 2027', CANVAS_W / 2, 636);
      ctx.restore();
      return;
    }

    if (seg.type === 'act-title') {
      drawGalaBackdrop(ctx, t, 0.4);
      drawGoldFrameAndLogo(ctx, logoRef.current, 1);

      const fadeIn = easeOutCubic(clamp01(localT / 0.6));
      const fadeOut = p > 0.78 ? clamp01((1 - p) / 0.22) : 1;
      const alpha = fadeIn * fadeOut;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = '#7ef9ec';
      ctx.font = '700 26px "Be Vietnam Pro", sans-serif';
      ctx.fillText(`✦  ${seg.actNum}  ✦`, CANVAS_W / 2, 420);

      ctx.font = 'italic 700 84px "Playfair Display", Georgia, serif';
      ctx.fillStyle = '#fce5a2';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 24;
      ctx.fillText(seg.title, CANVAS_W / 2, 520);

      ctx.shadowBlur = 10;
      ctx.fillStyle = 'rgba(240, 250, 248, 0.92)';
      ctx.font = '500 30px "Be Vietnam Pro", sans-serif';
      ctx.fillText(seg.sub, CANVAS_W / 2, 608);
      ctx.restore();
      return;
    }

    if (seg.type === 'photo') {
      const fadeDur = 0.62;
      if (localT < fadeDur && prevSeg && prevSeg.type === 'photo') {
        const prevImg = imgsRef.current.get(prevSeg.src);
        drawPhotoSlide(ctx, prevSeg, prevImg, t, 1);
        const curImg = imgsRef.current.get(seg.src);
        drawPhotoSlide(ctx, seg, curImg, t, easeOutCubic(localT / fadeDur));
      } else {
        const curImg = imgsRef.current.get(seg.src);
        drawPhotoSlide(ctx, seg, curImg, t, 1);
      }
      drawGoldFrameAndLogo(ctx, logoRef.current, 0.95);
      return;
    }

    if (seg.type === 'outro') {
      drawGalaBackdrop(ctx, t, 1);
      drawGoldFrameAndLogo(ctx, logoRef.current, 1);

      const enter = easeOutCubic(clamp01(localT / 1.1));
      ctx.save();
      ctx.globalAlpha = enter;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Monumental Metallic-Gold "12"
      const pulse = 1 + Math.sin(t * 2.6) * 0.02;
      ctx.save();
      ctx.translate(CANVAS_W / 2, 330);
      ctx.scale(pulse, pulse);
      const g12 = ctx.createLinearGradient(0, -130, 0, 130);
      g12.addColorStop(0, '#fff9de');
      g12.addColorStop(0.42, '#f9d470');
      g12.addColorStop(0.75, '#f5a623');
      g12.addColorStop(1, '#ffe494');
      ctx.fillStyle = g12;
      ctx.shadowColor = 'rgba(245, 196, 80, 0.65)';
      ctx.shadowBlur = 46;
      ctx.font = 'italic 800 240px "Playfair Display", Georgia, serif';
      ctx.fillText('12', 0, 0);
      ctx.restore();

      ctx.fillStyle = '#8ef0e4';
      ctx.font = '700 26px "Be Vietnam Pro", sans-serif';
      ctx.fillText('NĂM VỮNG BƯỚC — TỎA SÁNG VƯƠN XA', CANVAS_W / 2, 488);

      ctx.fillStyle = '#fce5a2';
      ctx.font = 'italic 700 58px "Playfair Display", Georgia, serif';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
      ctx.shadowBlur = 18;
      ctx.fillText('Chúc Mừng Sinh Nhật 12 Năm BIC Cửu Long!', CANVAS_W / 2, 595);

      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff';
      ctx.font = '500 30px "Be Vietnam Pro", sans-serif';
      ctx.fillText(
        'Vững Vàng Bản Lĩnh  •  Bứt Phá Giới Hạn  •  Tiên Phong Đổi Mới',
        CANVAS_W / 2,
        675
      );

      ctx.fillStyle = '#ffe28a';
      ctx.font = 'italic 600 36px "Playfair Display", Georgia, serif';
      ctx.fillText(
        '“Cảm ơn vì giữa muôn vàn hành trình, chúng ta đã chọn đồng hành cùng nhau.”',
        CANVAS_W / 2,
        765
      );

      ctx.fillStyle = 'rgba(184, 240, 232, 0.88)';
      ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText('01.01.2015  ✦  01.01.2027', CANVAS_W / 2, 856);
      ctx.restore();
    }
  }, []);

  // Main 60fps animation loop
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (playingRef.current) {
        timeRef.current += dt;
        if (timeRef.current >= TOTAL_DURATION) {
          timeRef.current = TOTAL_DURATION;
          playingRef.current = false;
          setIsPlaying(false);
          syncAudio(TOTAL_DURATION, false);
        } else {
          syncAudio(timeRef.current, true);
        }
        setCurrentTime(timeRef.current);
      }

      renderFrame(timeRef.current);
      rafId = window.requestAnimationFrame(loop);
    };

    renderFrame(0);
    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [renderFrame, syncAudio]);

  const togglePlay = () => {
    if (timeRef.current >= TOTAL_DURATION - 0.1) {
      timeRef.current = 0;
      setCurrentTime(0);
    }
    const next = !playingRef.current;
    playingRef.current = next;
    setIsPlaying(next);
    syncAudio(timeRef.current, next);
  };

  const handleRestart = () => {
    timeRef.current = 0;
    setCurrentTime(0);
    playingRef.current = true;
    setIsPlaying(true);
    syncAudio(0, true);
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    timeRef.current = val;
    setCurrentTime(val);
    renderFrame(val);
    syncAudio(val, playingRef.current);
  };

  const toggleMute = () => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    syncAudio(timeRef.current, playingRef.current);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await (wrapRef.current || document.documentElement).requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // ignore
    }
  };

  // Real-time 1080p HD Video Export (with audio!) using browser MediaRecorder
  const handleExportVideo = async () => {
    if (exporting || !canvasRef.current) return;
    setExporting(true);
    setExportProgress(0);

    try {
      const canvas = canvasRef.current;
      const videoStream = canvas.captureStream(30);

      // Capture audio streams into MediaStreamDestination if supported
      let combinedStream = videoStream;
      let audioCtx = null;
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const dest = audioCtx.createMediaStreamDestination();
        if (audio1Ref.current) {
          const src1 = audioCtx.createMediaElementSource(audio1Ref.current);
          src1.connect(dest);
          src1.connect(audioCtx.destination);
        }
        if (audio2Ref.current) {
          const src2 = audioCtx.createMediaElementSource(audio2Ref.current);
          src2.connect(dest);
          src2.connect(audioCtx.destination);
        }
        combinedStream = new MediaStream([
          ...videoStream.getVideoTracks(),
          ...dest.stream.getAudioTracks(),
        ]);
      } catch {
        // Fallback to video-only capture if AudioContext already wired
        combinedStream = videoStream;
      }

      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : 'video/webm';
      const recorder = new MediaRecorder(combinedStream, {
        mimeType: mime,
        videoBitsPerSecond: 6_500_000,
      });

      const chunks = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'BIC-Cuu-Long-12-Nam-Video-Ky-Niem.webm';
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
        setExporting(false);
        setExportProgress(100);
      };

      // Start playback from 0:00 and record until 1:45
      timeRef.current = 0;
      setCurrentTime(0);
      playingRef.current = true;
      setIsPlaying(true);
      syncAudio(0, true);
      recorder.start(500);

      const monitor = window.setInterval(() => {
        const pct = Math.min(100, Math.round((timeRef.current / TOTAL_DURATION) * 100));
        setExportProgress(pct);
        if (timeRef.current >= TOTAL_DURATION || !playingRef.current) {
          window.clearInterval(monitor);
          if (recorder.state !== 'inactive') recorder.stop();
        }
      }, 300);
    } catch {
      setExporting(false);
    }
  };

  const fmtTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div ref={wrapRef} className="bic-video-page">
      <audio ref={audio1Ref} src="/BIC-Cuu-Long-Nhac-Mo-Dau.mp3" preload="auto" crossOrigin="anonymous" />
      <audio ref={audio2Ref} src="/bic-birthday.mp3" preload="auto" crossOrigin="anonymous" />

      <div className="bic-video-stage" onClick={togglePlay}>
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="bic-video-canvas"
        />

        {!isPlaying && !exporting && (
          <button
            type="button"
            className="bic-video-big-play"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label="Phát video kỷ niệm 12 năm BIC Cửu Long"
          >
            <Play size={44} fill="currentColor" />
            <span>
              {readyCount < totalImages
                ? `Đang tải ảnh (${readyCount}/${totalImages})...`
                : currentTime > 0
                  ? 'Tiếp tục phát Video (1:45)'
                  : 'Phát Video Kỷ Niệm 12 Năm (1:45)'}
            </span>
          </button>
        )}

        {exporting && (
          <div className="bic-video-export-badge">
            🎬 Đang ghi xuất Video Full HD... {exportProgress}% (giữ mở tab này đến 100%)
          </div>
        )}
      </div>

      <div className="bic-video-controls">
        <button type="button" className="vid-btn" onClick={togglePlay} title={isPlaying ? 'Tạm dừng' : 'Phát'}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <button type="button" className="vid-btn" onClick={handleRestart} title="Xem lại từ đầu">
          <RotateCcw size={17} />
        </button>

        <span className="vid-time">
          {fmtTime(currentTime)} / {fmtTime(TOTAL_DURATION)}
        </span>

        <input
          type="range"
          min={0}
          max={TOTAL_DURATION}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          className="vid-scrubber"
          aria-label="Tua thời gian video"
        />

        <button type="button" className="vid-btn" onClick={toggleMute} title={muted ? 'Bật tiếng' : 'Tắt tiếng'}>
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <button
          type="button"
          className="vid-btn vid-export-btn"
          onClick={handleExportVideo}
          disabled={exporting}
          title="Xuất & tải file Video Full HD"
        >
          <Download size={16} />
          <span>{exporting ? `${exportProgress}%` : 'Tải Video'}</span>
        </button>

        <button type="button" className="vid-btn" onClick={toggleFullscreen} title="Toàn màn hình hội trường">
          {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>
      </div>
    </div>
  );
}
