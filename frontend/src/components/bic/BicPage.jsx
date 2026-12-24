import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  List,
  Pencil,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  deleteBicWish,
  fetchBicWishes,
  isMyWish,
  submitBicWish,
  subscribeBicWishes,
  updateBicWish,
} from '../../utils/bicApi';
import GalaCanvas from './GalaCanvas';
import logoVertical from '../../assets/bic-logo-vertical.png';

const BIC_AUDIO_SRC = '/bic-birthday.mp3';

const BIC_COLORS = ['#006B68', '#00A896', '#F5A623', '#FFC20E', '#FFF3C4', '#FFFFFF'];

const MISSION_PILLARS = [
  {
    id: 'protect',
    title: 'BẢO VỆ VỮNG BỀN',
    short: 'Bảo Vệ',
    position: 'top',
    icon: ShieldCheck,
    tagline: 'Lá chắn tài chính an tâm cho mọi gia\u00A0đình & doanh\u00A0nghiệp',
    detail:
      'Suốt 12 năm qua, BIC Cửu Long kiên định sứ mệnh bảo vệ tài sản, sức khỏe và tương lai khách hàng bằng các giải pháp bảo hiểm toàn diện, minh bạch và kịp thời.',
  },
  {
    id: 'pioneer',
    title: 'TIÊN PHONG ĐỔI MỚI',
    short: 'Tiên Phong',
    position: 'right',
    icon: TrendingUp,
    tagline: 'Chuyển đổi số mạnh mẽ — nâng chuẩn dịch vụ bảo hiểm hiện đại',
    detail:
      'Không ngừng bứt phá công nghệ và quy trình phục vụ, khẳng định vị thế thương hiệu Bảo hiểm BIDV uy tín hàng đầu khu vực Đồng bằng Sông Cửu Long.',
  },
  {
    id: 'dedication',
    title: 'TẬN TÂM CHUYÊN NGHIỆP',
    short: 'Tận Tâm',
    position: 'bottom',
    icon: Award,
    tagline: 'Đặt quyền lợi và sự hài lòng của khách hàng làm trọng tâm',
    detail:
      'Mỗi hợp đồng là một lời cam kết danh dự. Đội ngũ BIC Cửu Long luôn lắng nghe, thấu hiểu và đồng hành nhanh chóng trong mọi thời điểm.',
  },
  {
    id: 'companion',
    title: 'ĐỒNG HÀNH GẮN KẾT',
    short: 'Đồng Hành',
    position: 'left',
    icon: HeartHandshake,
    tagline: 'Sát cánh cùng đối tác, cộng đồng và đại gia đình CBNV',
    detail:
      'Gắn kết nội bộ bền chặt, sẻ chia giá trị nhân văn cùng cộng đồng địa phương — cùng nhau kiến tạo tương lai thịnh vượng và hạnh phúc.',
  },
];

function fireGrandVolley() {
  confetti({
    particleCount: 85,
    spread: 90,
    origin: { x: 0.5, y: 0.55 },
    colors: BIC_COLORS,
  });
  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 62,
      origin: { x: 0.06, y: 0.65 },
      colors: BIC_COLORS,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 62,
      origin: { x: 0.94, y: 0.65 },
      colors: BIC_COLORS,
    });
  }, 280);
}

function fireSkySparkle(side) {
  const x = side % 2 === 0 ? 0.14 + Math.random() * 0.22 : 0.64 + Math.random() * 0.22;
  const y = 0.18 + Math.random() * 0.32;
  confetti({
    particleCount: 38,
    spread: 360,
    startVelocity: 24,
    ticks: 75,
    gravity: 0.65,
    scalar: 0.95,
    origin: { x, y },
    colors: BIC_COLORS,
  });
}

const SLOTS_PER_WAVE = 8;

export default function BicPage({ wishesOnly = false }) {
  const [scene, setScene] = useState(wishesOnly ? 3 : 0);
  const [portalFlash, setPortalFlash] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  // Scene 3: Orbiting Constellation of Wishes around "12"
  const [wishes, setWishes] = useState([]);
  const [waveIndex, setWaveIndex] = useState(0);
  const [orbitDeg, setOrbitDeg] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [wishModalOpen, setWishModalOpen] = useState(false);
  const [editingWish, setEditingWish] = useState(null);
  const [allListOpen, setAllListOpen] = useState(false);
  const [selectedWish, setSelectedWish] = useState(null);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileView(window.innerWidth <= 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const slotsThisDevice = isMobileView ? 6 : SLOTS_PER_WAVE;
  const totalWaves = Math.max(1, Math.ceil(wishes.length / slotsThisDevice));
  const safeWave = waveIndex % totalWaves;
  const visibleOrbitWishes = wishes.slice(
    safeWave * slotsThisDevice,
    safeWave * slotsThisDevice + slotsThisDevice
  );

  // Smooth continuous orbital rotation around the "12" centerpiece (pauses on hover/modal)
  useEffect(() => {
    if (scene !== 3 || hoverPaused || wishModalOpen || allListOpen || selectedWish) {
      return undefined;
    }
    let rafId = 0;
    let lastTime = performance.now();
    const animateOrbit = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setOrbitDeg((prev) => (prev + dt * 9.5) % 360);
      rafId = requestAnimationFrame(animateOrbit);
    };
    rafId = requestAnimationFrame(animateOrbit);
    return () => cancelAnimationFrame(rafId);
  }, [scene, hoverPaused, wishModalOpen, allListOpen, selectedWish]);

  // Auto-cycle waves every 9 seconds when there are > 8 wishes (handles 40–100+ wishes cleanly)
  useEffect(() => {
    if (scene !== 3 || totalWaves <= 1 || hoverPaused || wishModalOpen || allListOpen || selectedWish) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setWaveIndex((w) => (w + 1) % totalWaves);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [scene, totalWaves, hoverPaused, wishModalOpen, allListOpen, selectedWish]);

  useEffect(() => {
    document.title = 'Chúc Mừng Sinh Nhật 12 Năm — BIC Cửu Long (01/01)';
    fetchBicWishes().then((loaded) => setWishes(loaded));

    // Real-time SSE stream: instantly handles create, update, and delete from any phone/laptop
    const unsubscribeStream = subscribeBicWishes((evt) => {
      if (evt.action === 'create' && evt.wish) {
        setWishes((prev) => {
          if (prev.some((w) => w.id === evt.wish.id)) return prev;
          return [evt.wish, ...prev];
        });
        setWaveIndex(0);
        fireSkySparkle(Math.floor(Math.random() * 2));
      } else if (evt.action === 'update' && evt.wish) {
        setWishes((prev) => prev.map((w) => (w.id === evt.wish.id ? evt.wish : w)));
        setSelectedWish((curr) => (curr && curr.id === evt.wish.id ? evt.wish : curr));
      } else if (evt.action === 'delete' && evt.id) {
        setWishes((prev) => prev.filter((w) => w.id !== evt.id));
        setSelectedWish((curr) => (curr && curr.id === evt.id ? null : curr));
      }
    });

    // Safety-net sync every 8 seconds across all devices
    const wishRefreshTimer = window.setInterval(() => {
      fetchBicWishes().then((loaded) => setWishes(loaded));
    }, 8000);

    const tryPlayAudio = () => {
      const el = audioRef.current;
      if (!el || userPausedRef.current) return;
      el.volume = 0.9;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setMusicOn(true)).catch(() => {});
      }
    };

    // Attempt autoplay on mount; unlock cleanly on first touch/click on iOS/Zalo/Chrome
    tryPlayAudio();

    const unlockAudio = () => {
      if (userPausedRef.current) return;
      const el = audioRef.current;
      if (el && el.paused) {
        tryPlayAudio();
      }
    };

    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    // Auto-start continuous fireworks immediately on load
    fireGrandVolley();
    let tick = 0;
    const fireworkTimer = window.setInterval(() => {
      tick += 1;
      fireSkySparkle(tick);
      if (tick % 4 === 0) {
        setTimeout(() => fireSkySparkle(tick + 1), 350);
      }
    }, 2200);

    return () => {
      unsubscribeStream();
      window.clearInterval(wishRefreshTimer);
      window.clearInterval(fireworkTimer);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleToggleMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    if (!el.paused) {
      userPausedRef.current = true;
      el.pause();
      setMusicOn(false);
    } else {
      userPausedRef.current = false;
      el.volume = 0.9;
      el.play().then(() => setMusicOn(true)).catch(() => {});
    }
  };

  const triggerPortalTransition = (nextSceneIdx) => {
    setPortalFlash(true);
    setTimeout(() => {
      setScene(nextSceneIdx);
    }, 180);
    setTimeout(() => {
      setPortalFlash(false);
    }, 620);
  };

  const handleStartCeremony = () => {
    userPausedRef.current = false;
    const el = audioRef.current;
    if (el && el.paused) {
      el.volume = 0.9;
      el.play().then(() => setMusicOn(true)).catch(() => {});
    }
    fireGrandVolley();
    triggerPortalTransition(1);
  };

  const goToScene = (nextIdx) => {
    const clamped = Math.max(0, Math.min(3, nextIdx));
    if (clamped === 2) {
      fireGrandVolley();
    }
    triggerPortalTransition(clamped);
  };

  const handleSelectPillar = (idx) => {
    setActivePillarIdx(idx);
  };

  const openCreateModal = () => {
    setEditingWish(null);
    setWishText('');
    setWishModalOpen(true);
  };

  const openEditModal = (item) => {
    setSelectedWish(null);
    setAllListOpen(false);
    setEditingWish(item);
    setAuthor(item.author || '');
    setRole(item.role === 'BIC Cửu Long' ? '' : item.role || '');
    setWishText(item.text || '');
    setWishModalOpen(true);
  };

  const handleDeleteWish = async (item) => {
    if (!item || submitting) return;
    setSubmitting(true);
    setFeedback('');
    try {
      const { all } = await deleteBicWish(item.id);
      setWishes(all);
      setSelectedWish((curr) => (curr && curr.id === item.id ? null : curr));
      setFeedback('Đã xóa lời chúc của bạn!');
    } catch (err) {
      setFeedback(err.message || 'Không thể xóa lời chúc!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitWish = async (e) => {
    e.preventDefault();
    if (!wishText.trim() || submitting) return;

    setSubmitting(true);
    setFeedback('');
    try {
      if (editingWish) {
        const { all } = await updateBicWish(editingWish.id, {
          author,
          role,
          text: wishText,
        });
        setWishes(all);
        setEditingWish(null);
        setWishText('');
        setWishModalOpen(false);
        setFeedback('Đã cập nhật lời chúc của bạn thành công! ✨');
      } else {
        const { all } = await submitBicWish({
          author,
          role,
          text: wishText,
        });
        setWishes(all);
        setWaveIndex(0);
        setWishText('');
        setWishModalOpen(false);
        setFeedback('Đã gửi lời chúc & điều ước thành công! ✨');
        fireGrandVolley();
      }
    } catch (err) {
      setFeedback(err.message || 'Vui lòng thử gửi lại!');
    } finally {
      setSubmitting(false);
    }
  };

  const activePillar = MISSION_PILLARS[activePillarIdx];
  const ActivePillarIcon = activePillar.icon;

  return (
    <div className="bic-viewport">
      {/* Native HTML5 Looping MP3 Player (Works smoothly on iPhone/Zalo/Android/Desktop without fullscreen jump!) */}
      <audio
        ref={audioRef}
        src={BIC_AUDIO_SRC}
        loop
        preload="auto"
        playsInline
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />

      {/* 60fps Live Gala Fireworks & Interactive Golden Stardust Canvas */}
      <GalaCanvas />

      {/* Cinematic Golden Portal Transition Overlay */}
      {portalFlash && <div className="bic-portal-flash" aria-hidden="true" />}

      {/* Ambient Gala Effects: Stage Spotlights + Rotating Rays + Stage Floor */}
      <div className="bic-spotlights" aria-hidden="true">
        <span className="spotlight sp-left" />
        <span className="spotlight sp-right" />
      </div>
      <div className="bic-stage-horizon" aria-hidden="true" />
      <div className="bic-bg-rays" aria-hidden="true" />

      {/* Minimal Top Bar (Music Control Only) */}
      <header className="bic-topbar bic-topbar-minimal">
        <div className="bic-topbar-actions">
          <button
            type="button"
            className={`bic-top-btn ${musicOn ? 'active' : ''}`}
            onClick={handleToggleMusic}
          >
            {musicOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{musicOn ? 'Nhạc đang phát' : 'Bật nhạc'}</span>
          </button>
        </div>
      </header>

      {/* Main Single-Viewport Stage (Zero Scroll, No Bottom Pill Bar) */}
      <main className="bic-stage-center">
        {/* ================= SCENE 0: KHAI LỄ 12 NĂM ================= */}
        {scene === 0 && (
          <section className="bic-scene bic-scene-opening" key="scene-0">
            <div className="bic-watermark-12" aria-hidden="true">
              12
            </div>
            <div className="bic-ceremony-medallion">
              <span className="gala-3d-ring ring-a" aria-hidden="true" />
              <span className="gala-3d-ring ring-b" aria-hidden="true" />
              <span className="medallion-pulse pulse-1" aria-hidden="true" />
              <span className="medallion-pulse pulse-2" aria-hidden="true" />
              <div className="bic-petal-orbit" aria-hidden="true">
                <span className="orbit-petal p-teal-1" />
                <span className="orbit-petal p-gold-1" />
                <span className="orbit-petal p-teal-2" />
                <span className="orbit-petal p-gold-2" />
              </div>
              <div className="bic-logo-circle">
                <img src={logoVertical} alt="Logo BIC Cửu Long" className="bic-center-logo" />
              </div>
              <div className="bic-medallion-12-badge">
                <span className="m12-star">✦</span>
                <span className="m12-num">12</span>
                <span className="m12-word">Năm</span>
                <span className="m12-star">✦</span>
              </div>
            </div>

            <div className="bic-date-ribbon">
              <span>01 / 01</span>
              <span className="ribbon-dot">•</span>
              <span>KỶ NIỆM 12 NĂM THÀNH LẬP</span>
            </div>

            <h1 className="bic-opening-title">
              Chúc Mừng Sinh Nhật <span className="bic-gold-shimmer bic-12-hero">12 Năm</span>
              <br />
              BIC Cửu Long
            </h1>

            <p className="bic-opening-subtitle">
              <strong className="bic-12-highlight">12 năm</strong> Vững Niềm Tin — Trọn An Tâm — Khởi Đầu Năm Mới Rực Rỡ
            </p>

            <button type="button" className="bic-btn-ceremony" onClick={handleStartCeremony}>
              <Sparkles size={20} />
              <span>CHẠM ĐỂ KHAI LỄ SINH NHẬT 12 NĂM</span>
            </button>
          </section>
        )}

        {/* ================= SCENE 1: 4 CÁNH HOA SỨ MỆNH ================= */}
        {scene === 1 && (
          <section className="bic-scene bic-scene-mission" key="scene-1">
            <div className="bic-scene-header">
              <span className="bic-kicker">BIỂU TƯỢNG 4 CÁNH HOA BIC • 12 NĂM TỰ HÀO</span>
              <h2>Sứ Mệnh &amp; Giá Trị Cốt Lõi BIC Cửu Long</h2>
            </div>

            <div className="bic-mission-grid">
              <div className="bic-emblem-interactive">
                <div className="bic-emblem-core">
                  <span className="core-num">12</span>
                  <span className="core-sub">NĂM</span>
                </div>

                {MISSION_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isActive = idx === activePillarIdx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      className={`bic-petal-node pos-${pillar.position} ${isActive ? 'active' : ''}`}
                      onClick={() => handleSelectPillar(idx)}
                    >
                      <Icon size={20} />
                      <span>{pillar.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bic-mission-card bic-vip-frame" key={activePillar.id}>
                <span className="vip-corner vc-tl" aria-hidden="true" />
                <span className="vip-corner vc-tr" aria-hidden="true" />
                <span className="vip-corner vc-bl" aria-hidden="true" />
                <span className="vip-corner vc-br" aria-hidden="true" />
                <div className="bic-mission-badge">
                  <ActivePillarIcon size={18} />
                  <span>{activePillar.title}</span>
                </div>
                <h3 className="bic-mission-tagline">{activePillar.tagline}</h3>
                <p className="bic-mission-desc">{activePillar.detail}</p>
                <div className="bic-mission-motto">
                  “Vững Niềm Tin — Trọn An Tâm — Sáng Tương Lai”
                </div>

                <div className="bic-inline-nav">
                  <button
                    type="button"
                    className="bic-btn-ghost-dark"
                    onClick={() => goToScene(0)}
                  >
                    <ChevronLeft size={16} />
                    <span>Quay lại</span>
                  </button>
                  <button type="button" className="bic-btn-gold" onClick={() => goToScene(2)}>
                    <span>Vinh Danh 12 Năm 01/01</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 2: VINH DANH 12 NĂM 01/01 ================= */}
        {scene === 2 && (
          <section className="bic-scene bic-scene-celebrate" key="scene-2">
            <div className="bic-celebrate-card bic-vip-frame">
              <span className="vip-corner vc-tl" aria-hidden="true" />
              <span className="vip-corner vc-tr" aria-hidden="true" />
              <span className="vip-corner vc-bl" aria-hidden="true" />
              <span className="vip-corner vc-br" aria-hidden="true" />
              <div className="bic-celebrate-top">
                <div className="bic-giant-12">
                  <span>12</span>
                  <small>NĂM</small>
                </div>
                <div className="bic-celebrate-heading">
                  <span className="bic-kicker-dark">NGÀY THÀNH LẬP 01/01 • KHAI XUÂN RỰC RỠ</span>
                  <h2>Chúc Mừng Sinh Nhật Công Ty Bảo Hiểm BIDV Cửu Long!</h2>
                </div>
              </div>

              <div className="bic-celebrate-message">
                <p>
                  Trải qua hành trình <strong>12 năm xây dựng và phát triển</strong>,{' '}
                  <strong>BIC Cửu Long</strong> tự hào là điểm tựa bảo vệ tin cậy của hàng ngàn
                  khách hàng, đối tác và doanh nghiệp.
                </p>
                <p>
                  Nhân dịp sinh nhật ngày đầu năm mới <strong>01/01</strong>, kính chúc{' '}
                  <strong>BIC Cửu Long</strong> bước sang tuổi mới{' '}
                  <strong>
                    Vững Vàng Bản Lĩnh — Bứt Phá Doanh Thu — Dẫn Đầu Chất Lượng — Tỏa Sáng Vươn Xa
                  </strong>
                  , chúc toàn thể đại gia đình CBNV luôn đoàn kết, hạnh phúc và thành công viên mãn!
                </p>
              </div>

              <div className="bic-celebrate-actions">
                <button
                  type="button"
                  className="bic-btn-ghost-dark"
                  onClick={() => goToScene(1)}
                >
                  <ChevronLeft size={16} />
                  <span>Xem Sứ Mệnh</span>
                </button>
                <button type="button" className="bic-btn-gold" onClick={() => goToScene(3)}>
                  <span>Gửi Lời Chúc &amp; Điều Ước</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 3: LỜI CHÚC GOM QUANH SỐ 12 ================= */}
        {scene === 3 && (
          <section className="bic-scene bic-scene-constellation" key="scene-3">
            <div className="bic-constellation-stage">
              {/* Glowing Orbit Rings */}
              <div className="constellation-ring cr-outer" aria-hidden="true" />
              <div className="constellation-ring cr-inner" aria-hidden="true" />

              {/* Radiant Centerpiece "12 NĂM" */}
              <div className="constellation-center-12">
                <span className="c12-kicker">BIC CỬU LONG</span>
                <span className="c12-number">12</span>
                <span className="c12-label">NĂM • 01/01</span>
              </div>

              {/* Up to 8 Non-Overlapping Wishes Smoothly Orbiting Around the Number 12 */}
              <div
                className="constellation-wishes-layer"
                onMouseEnter={() => setHoverPaused(true)}
                onMouseLeave={() => setHoverPaused(false)}
              >
                {visibleOrbitWishes.map((item, idx) => {
                  const count = Math.max(visibleOrbitWishes.length, 1);
                  const baseAngle = (360 / count) * idx;
                  const rad = ((baseAngle + orbitDeg) * Math.PI) / 180;
                  const rx = isMobileView ? 31 : count <= 3 ? 33 : 36;
                  const ry = isMobileView ? 35 : count <= 3 ? 32 : 36;
                  const leftPct = 50 + Math.cos(rad) * rx;
                  const topPct = 50 + Math.sin(rad) * ry;

                  return (
                    <button
                      key={`${safeWave}-${item.id}`}
                      type="button"
                      className={`orbit-wish-card ${isMyWish(item) ? 'is-mine' : ''}`}
                      style={{
                        '--left-pos': `${leftPct}%`,
                        '--top-pos': `${topPct}%`,
                      }}
                      onClick={() => {
                        setSelectedWish(item);
                      }}
                    >
                      <div className="orbit-wish-head">
                        <span className="bic-author-dot" aria-hidden="true" />
                        <span className="orbit-wish-author">{item.author}</span>
                        {isMyWish(item) && <span className="mine-pill">Của bạn</span>}
                      </div>
                      <p className="orbit-wish-preview">“{item.text}”</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {feedback && (
              <div className="constellation-toast" role="status">
                {feedback}
              </div>
            )}

            {/* Floating Action Bar at Bottom */}
            <div className="constellation-actions">
              {!wishesOnly && (
                <button type="button" className="bic-btn-ghost-dark" onClick={() => goToScene(2)}>
                  <ChevronLeft size={16} />
                  <span>Quay lại</span>
                </button>
              )}

              {totalWaves > 1 && (
                <div className="constellation-wave-pager">
                  <button
                    type="button"
                    className="bic-btn-ghost-dark bic-icon-only"
                    onClick={() => setWaveIndex((w) => (w - 1 + totalWaves) % totalWaves)}
                    aria-label="Đợt lời chúc trước"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="wave-indicator">
                    Đợt {safeWave + 1}/{totalWaves}
                  </span>
                  <button
                    type="button"
                    className="bic-btn-ghost-dark bic-icon-only"
                    onClick={() => setWaveIndex((w) => (w + 1) % totalWaves)}
                    aria-label="Đợt lời chúc tiếp"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              <button
                type="button"
                className="bic-btn-ceremony bic-btn-add-wish"
                onClick={openCreateModal}
              >
                <Plus size={18} />
                <span>Gửi Lời Chúc &amp; Điều Ước</span>
              </button>

              <button
                type="button"
                className="bic-btn-ghost-dark"
                onClick={() => setAllListOpen(true)}
              >
                <List size={15} />
                <span>Xem tất cả ({wishes.length})</span>
              </button>

              {!wishesOnly && (
                <button type="button" className="bic-btn-ghost-dark" onClick={() => goToScene(0)}>
                  <RotateCcw size={15} />
                  <span>Xem lại Khai Lễ</span>
                </button>
              )}
            </div>

            {/* Modal: Browse All Wishes (40–100+ wishes cleanly readable) */}
            {allListOpen && (
              <div
                className="bic-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => setAllListOpen(false)}
              >
                <div
                  className="bic-modal-card bic-modal-wide bic-vip-frame"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="vip-corner vc-tl" aria-hidden="true" />
                  <span className="vip-corner vc-tr" aria-hidden="true" />
                  <span className="vip-corner vc-bl" aria-hidden="true" />
                  <span className="vip-corner vc-br" aria-hidden="true" />

                  <div className="bic-modal-head">
                    <div className="bic-panel-head" style={{ marginBottom: 0 }}>
                      <div className="bic-panel-icon">
                        <Star size={18} />
                      </div>
                      <div>
                        <h3 className="bic-panel-title">
                          Toàn Bộ Lời Chúc &amp; Điều Ước ({wishes.length})
                        </h3>
                        <p className="bic-panel-sub">
                          Kỷ niệm 12 năm thành lập Công ty Bảo hiểm BIDV Cửu Long • 01/01
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="bic-modal-close"
                      onClick={() => setAllListOpen(false)}
                      aria-label="Đóng"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="bic-all-list-grid bic-wall-scroll">
                    {wishes.map((item) => (
                      <article key={item.id} className="bic-golden-card">
                        <div className="bic-card-author-head">
                          <span className="bic-author-dot" aria-hidden="true" />
                          <strong>{item.author}</strong>
                          {item.role && <span className="bic-author-role">• {item.role}</span>}
                        </div>
                        <p className="bic-card-text">“{item.text}”</p>
                        {isMyWish(item) && (
                          <div className="bic-owner-actions">
                            <button
                              type="button"
                              className="bic-owner-btn"
                              onClick={() => openEditModal(item)}
                            >
                              <Pencil size={13} />
                              <span>Sửa</span>
                            </button>
                            <button
                              type="button"
                              className="bic-owner-btn danger"
                              onClick={() => handleDeleteWish(item)}
                            >
                              <Trash2 size={13} />
                              <span>Xóa</span>
                            </button>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Modal: Add or Edit Wish */}
            {wishModalOpen && (
              <div
                className="bic-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => {
                  setWishModalOpen(false);
                  setEditingWish(null);
                }}
              >
                <div
                  className="bic-modal-card bic-vip-frame"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="vip-corner vc-tl" aria-hidden="true" />
                  <span className="vip-corner vc-tr" aria-hidden="true" />
                  <span className="vip-corner vc-bl" aria-hidden="true" />
                  <span className="vip-corner vc-br" aria-hidden="true" />

                  <div className="bic-modal-head">
                    <div className="bic-panel-head" style={{ marginBottom: 0 }}>
                      <div className="bic-panel-icon">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <h3 className="bic-panel-title">
                          {editingWish ? 'Cập Nhật Lời Chúc & Điều Ước' : 'Gửi Lời Chúc & Điều Ước'}
                        </h3>
                        <p className="bic-panel-sub">
                          Gửi gắm lời chúc mừng 12 năm BIC Cửu Long &amp; điều ước năm mới 01/01
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="bic-modal-close"
                      onClick={() => {
                        setWishModalOpen(false);
                        setEditingWish(null);
                      }}
                      aria-label="Đóng"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <form className="bic-form" onSubmit={handleSubmitWish}>
                    <div className="bic-form-row">
                      <input
                        type="text"
                        className="bic-input"
                        placeholder="Họ tên của bạn..."
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        maxLength={60}
                      />
                      <input
                        type="text"
                        className="bic-input"
                        placeholder="Phòng ban (tùy chọn)"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        maxLength={50}
                      />
                    </div>

                    <textarea
                      className="bic-textarea"
                      rows={4}
                      maxLength={500}
                      placeholder="Viết lời chúc mừng 12 năm BIC Cửu Long hoặc điều ước năm mới 01/01..."
                      value={wishText}
                      onChange={(e) => setWishText(e.target.value)}
                      autoFocus
                    />

                    <div className="bic-form-bottom">
                      <span className="bic-feedback-inline" />
                      <button
                        type="submit"
                        className="bic-btn-submit"
                        disabled={submitting || !wishText.trim()}
                      >
                        <Send size={15} />
                        <span>
                          {submitting
                            ? 'Đang lưu...'
                            : editingWish
                              ? 'Lưu Thay Đổi ✨'
                              : 'Gửi Lời Chúc ✨'}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Modal: Read Full Wish (+ Edit / Delete for Owner) */}
            {selectedWish && (
              <div
                className="bic-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => setSelectedWish(null)}
              >
                <div
                  className="bic-modal-card bic-vip-frame"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="vip-corner vc-tl" aria-hidden="true" />
                  <span className="vip-corner vc-tr" aria-hidden="true" />
                  <span className="vip-corner vc-bl" aria-hidden="true" />
                  <span className="vip-corner vc-br" aria-hidden="true" />

                  <div className="bic-modal-head">
                    <div className="bic-card-author-head" style={{ marginBottom: 0 }}>
                      <Star size={18} />
                      <strong>{selectedWish.author}</strong>
                      {selectedWish.role && (
                        <span className="bic-author-role">• {selectedWish.role}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      className="bic-modal-close"
                      onClick={() => setSelectedWish(null)}
                      aria-label="Đóng"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <p className="bic-selected-wish-full">“{selectedWish.text}”</p>

                  {isMyWish(selectedWish) && (
                    <div className="bic-owner-actions modal-owner-bar">
                      <button
                        type="button"
                        className="bic-owner-btn"
                        onClick={() => openEditModal(selectedWish)}
                      >
                        <Pencil size={14} />
                        <span>Chỉnh sửa lời chúc</span>
                      </button>
                      <button
                        type="button"
                        className="bic-owner-btn danger"
                        onClick={() => handleDeleteWish(selectedWish)}
                      >
                        <Trash2 size={14} />
                        <span>Xóa lời chúc</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
