import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  isAudioActuallyRunning,
  isMusicPlaying,
  playSuccessChime,
  startBirthdayMusic,
  stopBirthdayMusic,
  toggleBirthdayMusic,
} from '../../utils/birthdayAudio';
import { fetchBicWishes, submitBicWish } from '../../utils/bicApi';
import logoHorizontal from '../../assets/bic-logo-horizontal.png';
import logoVertical from '../../assets/bic-logo-vertical.png';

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

export default function BicPage() {
  const [scene, setScene] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  // Scene 3: Wishes
  const [wishes, setWishes] = useState([]);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [wishPage, setWishPage] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  const WISHES_PER_PAGE = isMobile ? 1 : 2;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.title = 'Chúc Mừng Sinh Nhật 12 Năm — BIC Cửu Long (01/01)';
    fetchBicWishes().then((loaded) => setWishes(loaded));

    // Try auto-start immediately; on iOS/Zalo, unlock on the very first touchstart/click
    const startedNow = startBirthdayMusic();
    setMusicOn(startedNow);

    const unlockOnGesture = () => {
      if (isAudioActuallyRunning()) {
        cleanupUnlock();
        return;
      }
      if (!isMusicPlaying() && startedNow) return;
      startBirthdayMusic();
      setMusicOn(true);
      setTimeout(() => {
        if (isAudioActuallyRunning()) {
          cleanupUnlock();
        }
      }, 150);
    };

    const cleanupUnlock = () => {
      window.removeEventListener('touchstart', unlockOnGesture);
      window.removeEventListener('touchend', unlockOnGesture);
      window.removeEventListener('click', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('touchstart', unlockOnGesture, { passive: true });
    window.addEventListener('touchend', unlockOnGesture, { passive: true });
    window.addEventListener('click', unlockOnGesture);
    window.addEventListener('keydown', unlockOnGesture);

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
      window.clearInterval(fireworkTimer);
      cleanupUnlock();
      stopBirthdayMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = toggleBirthdayMusic();
    setMusicOn(playing);
  };

  const handleStartCeremony = () => {
    startBirthdayMusic();
    setMusicOn(true);
    fireGrandVolley();
    setTimeout(() => {
      setScene(1);
    }, 480);
  };

  const goToScene = (nextIdx) => {
    const clamped = Math.max(0, Math.min(3, nextIdx));
    setScene(clamped);
    playSuccessChime();
    if (clamped === 2) {
      fireGrandVolley();
    }
  };

  const handleSelectPillar = (idx) => {
    setActivePillarIdx(idx);
    playSuccessChime();
  };

  const handleSubmitWish = async (e) => {
    e.preventDefault();
    if (!wishText.trim() || submitting) return;

    setSubmitting(true);
    setFeedback('');
    try {
      const { all } = await submitBicWish({
        author,
        role,
        text: wishText,
      });
      setWishes(all);
      setWishPage(0);
      setWishText('');
      setFeedback('Đã gửi lời chúc & điều ước lên bầu trời BIC Cửu Long! ✨');
      fireGrandVolley();
      playSuccessChime();
    } catch (err) {
      setFeedback(err.message || 'Vui lòng thử gửi lại!');
    } finally {
      setSubmitting(false);
    }
  };

  const activePillar = MISSION_PILLARS[activePillarIdx];
  const ActivePillarIcon = activePillar.icon;

  const totalWishPages = Math.max(1, Math.ceil(wishes.length / WISHES_PER_PAGE));
  const visibleWishes = wishes.slice(
    wishPage * WISHES_PER_PAGE,
    wishPage * WISHES_PER_PAGE + WISHES_PER_PAGE
  );

  return (
    <div className="bic-viewport">
      {/* Ambient Gala Effects: Stage Spotlights + Rotating Rays + Rising Golden Bokeh */}
      <div className="bic-spotlights" aria-hidden="true">
        <span className="spotlight sp-left" />
        <span className="spotlight sp-right" />
      </div>
      <div className="bic-bg-rays" aria-hidden="true" />
      <div className="bic-bg-particles" aria-hidden="true" />
      <div className="bic-bokeh-layer" aria-hidden="true">
        <span className="bokeh b1" />
        <span className="bokeh b2" />
        <span className="bokeh b3" />
        <span className="bokeh b4" />
        <span className="bokeh b5" />
        <span className="bokeh b6" />
        <span className="bokeh b7" />
        <span className="bokeh b8" />
      </div>

      {/* Top Executive Bar */}
      <header className="bic-topbar">
        <div className="bic-topbar-brand">
          <img src={logoHorizontal} alt="BIC Cửu Long" className="bic-topbar-logo" />
        </div>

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
              <div className="bic-medallion-12-badge">12 NĂM</div>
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

        {/* ================= SCENE 3: LỜI CHÚC & ĐIỀU ƯỚC ================= */}
        {scene === 3 && (
          <section className="bic-scene bic-scene-wishes" key="scene-3">
            <div className="bic-wishes-layout">
              {/* Left: Harmonious Wish Form */}
              <div className="bic-wish-form-panel bic-vip-frame">
                <span className="vip-corner vc-tl" aria-hidden="true" />
                <span className="vip-corner vc-br" aria-hidden="true" />
                <div className="bic-panel-head">
                  <div className="bic-panel-icon">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3 className="bic-panel-title">Gửi Lời Chúc &amp; Điều Ước</h3>
                    <p className="bic-panel-sub">
                      Gửi gắm lời chúc mừng 12 năm BIC Cửu Long và điều ước năm mới 01/01
                    </p>
                  </div>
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
                    placeholder="Viết lời chúc sinh nhật 12 năm BIC Cửu Long hoặc điều ước năm mới của bạn..."
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                  />

                  <div className="bic-form-bottom">
                    <span className="bic-feedback-inline">{feedback}</span>
                    <button
                      type="submit"
                      className="bic-btn-submit"
                      disabled={submitting || !wishText.trim()}
                    >
                      <Send size={15} />
                      <span>{submitting ? 'Đang gửi...' : 'Gửi Lên Bầu Trời BIC'}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Right: Golden Wishes Wall */}
              <div className="bic-wish-wall-panel bic-vip-frame">
                <span className="vip-corner vc-tr" aria-hidden="true" />
                <span className="vip-corner vc-bl" aria-hidden="true" />
                <div className="bic-wall-header">
                  <h3>
                    <Star size={18} />
                    <span>Bầu Trời Lời Chúc &amp; Điều Ước ({wishes.length})</span>
                  </h3>
                  {totalWishPages > 1 && (
                    <div className="bic-wall-pager">
                      <button
                        type="button"
                        onClick={() => setWishPage((p) => Math.max(0, p - 1))}
                        disabled={wishPage === 0}
                        aria-label="Trang trước"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span>
                        {wishPage + 1}/{totalWishPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setWishPage((p) => Math.min(totalWishPages - 1, p + 1))}
                        disabled={wishPage >= totalWishPages - 1}
                        aria-label="Trang sau"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="bic-wall-cards">
                  {visibleWishes.map((item) => (
                    <article key={item.id} className="bic-golden-card">
                      <div className="bic-card-author-head">
                        <span className="bic-author-dot" aria-hidden="true" />
                        <strong>{item.author}</strong>
                        {item.role && <span className="bic-author-role">• {item.role}</span>}
                      </div>
                      <p className="bic-card-text">“{item.text}”</p>
                    </article>
                  ))}
                </div>

                <div className="bic-wall-footer-nav">
                  <button
                    type="button"
                    className="bic-btn-ghost-dark"
                    onClick={() => goToScene(2)}
                  >
                    <ChevronLeft size={16} />
                    <span>Quay lại</span>
                  </button>
                  <button
                    type="button"
                    className="bic-btn-ghost-dark"
                    onClick={() => goToScene(0)}
                  >
                    <RotateCcw size={15} />
                    <span>Xem lại Khai Lễ</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
