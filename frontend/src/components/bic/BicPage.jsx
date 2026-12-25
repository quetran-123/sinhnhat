import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Hourglass,
  Lock,
  LockOpen,
  Pencil,
  RotateCcw,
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
import { pickRandomPieceMessage } from '../../utils/bicPieceMessages';
import GalaCanvas from './GalaCanvas';
import SilkWavesBg from './SilkWavesBg';
import MosaicTwelve from './MosaicTwelve';
import MemoryFilmAlbum from './MemoryFilmAlbum';
import LeaderLetterScene from './LeaderLetterScene';
import OpeningEmblem12 from './OpeningEmblem12';
import SurpriseEnvelopesModal from './SurpriseEnvelopesModal';
import logoMarkLight from '../../assets/bic-mark-light.png';

const BIC_AUDIO_SRC = '/bic-birthday.mp3';
const BIC_COLORS = ['#006B68', '#00A896', '#F5A623', '#FFC20E', '#FFF3C4', '#FFFFFF'];
const TOTAL_PIECES = 41;
const JOIN_YEARS = Array.from({ length: 13 }, (_, i) => 2015 + i);

function compressAvatarFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('Không thể đọc file ảnh này!'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Không thể tải ảnh lên!'));
    reader.readAsDataURL(file);
  });
}

function getTenureLabel(joinYear) {
  if (!joinYear) return '';
  const years = Math.max(1, 2027 - Number(joinYear));
  return `Gia nhập ${joinYear} • ${years} năm đồng hành`;
}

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
    tagline: 'Sát cánh cùng đối tác, cộng đồng và đại gia đình BIC\u00A0Cửu\u00A0Long',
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

const TARGET_TIME_MS = new Date('2027-01-01T00:00:00+07:00').getTime();

function getCountdownParts() {
  const diff = TARGET_TIME_MS - Date.now();
  if (diff <= 0) {
    return { finished: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export default function BicPage({ wishesOnly = false }) {
  const [scene, setScene] = useState(wishesOnly ? 4 : 0);
  const [portalFlash, setPortalFlash] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [activePillarIdx, setActivePillarIdx] = useState(0);

  // Countdown (displayed on Scene 0 + triggers Midnight Surprise when reaching 0!)
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [midnightSurpriseOpen, setMidnightSurpriseOpen] = useState(false);
  const midnightTriggeredRef = useRef(false);

  // Scene 4: 41-Piece Mosaic "12" + Modals
  const [wishes, setWishes] = useState([]);
  const [envelopesOpen, setEnvelopesOpen] = useState(false);
  const [pieceMessageModal, setPieceMessageModal] = useState(null); // { pieceIndex, msg }
  const [activePieceIndex, setActivePieceIndex] = useState(null);
  const [wishModalOpen, setWishModalOpen] = useState(false);
  const [editingWish, setEditingWish] = useState(null);
  const [selectedWish, setSelectedWish] = useState(null);
  const [capsuleRevealed, setCapsuleRevealed] = useState(false);

  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [joinYear, setJoinYear] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [wishText, setWishText] = useState('');
  const [futureNote, setFutureNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [modalError, setModalError] = useState('');
  const grandFinaleFiredRef = useRef(false);

  // Map wishes onto the 41 mosaic pieces (1..41)
  const wishByPiece = useMemo(() => {
    const map = new Map();
    const unassigned = [];
    for (const w of wishes) {
      if (
        typeof w.pieceIndex === 'number' &&
        w.pieceIndex >= 1 &&
        w.pieceIndex <= TOTAL_PIECES &&
        !map.has(w.pieceIndex)
      ) {
        map.set(w.pieceIndex, w);
      } else {
        unassigned.push(w);
      }
    }
    let nextSlot = 1;
    for (const w of unassigned) {
      while (nextSlot <= TOTAL_PIECES && map.has(nextSlot)) {
        nextSlot += 1;
      }
      if (nextSlot <= TOTAL_PIECES) {
        map.set(nextSlot, w);
        nextSlot += 1;
      }
    }
    return map;
  }, [wishes]);

  const isAllCompleted = wishByPiece.size >= TOTAL_PIECES;

  // Trigger Grand Fireworks Finale whenever the full "12" mosaic becomes 100% lit!
  useEffect(() => {
    if (isAllCompleted && !grandFinaleFiredRef.current) {
      grandFinaleFiredRef.current = true;
      fireGrandVolley();
      setTimeout(() => fireGrandVolley(), 550);
      setTimeout(() => fireGrandVolley(), 1150);
      setTimeout(() => fireGrandVolley(), 1750);
    } else if (!isAllCompleted) {
      grandFinaleFiredRef.current = false;
    }
  }, [isAllCompleted]);

  const findNextEmptyPiece = () => {
    for (let i = 1; i <= TOTAL_PIECES; i++) {
      if (!wishByPiece.has(i)) return i;
    }
    return 1;
  };

  useEffect(() => {
    const checkTick = () => {
      const next = getCountdownParts();
      setCountdown(next);
      if (next.finished && !midnightTriggeredRef.current) {
        midnightTriggeredRef.current = true;
        setMidnightSurpriseOpen(true);
        fireGrandVolley();
        setTimeout(() => fireGrandVolley(), 650);
        setTimeout(() => fireGrandVolley(), 1300);
      }
    };
    checkTick();
    const t = window.setInterval(checkTick, 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    document.title = 'Chúc Mừng Sinh Nhật 12 Năm — BIC Cửu Long (01/01)';
    fetchBicWishes().then((loaded) => setWishes(loaded));

    const unsubscribeStream = subscribeBicWishes((evt) => {
      if (evt.action === 'create' && evt.wish) {
        setWishes((prev) => {
          if (prev.some((w) => w.id === evt.wish.id)) return prev;
          return [evt.wish, ...prev];
        });
        fireSkySparkle(Math.floor(Math.random() * 2));
      } else if (evt.action === 'update' && evt.wish) {
        setWishes((prev) => prev.map((w) => (w.id === evt.wish.id ? evt.wish : w)));
        setSelectedWish((curr) => (curr && curr.id === evt.wish.id ? evt.wish : curr));
      } else if (evt.action === 'delete' && evt.id) {
        setWishes((prev) => prev.filter((w) => w.id !== evt.id));
        setSelectedWish((curr) => (curr && curr.id === evt.id ? null : curr));
      }
    });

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

    fireGrandVolley();
    let tick = 0;
    const fireworkTimer = window.setInterval(() => {
      tick += 1;
      fireSkySparkle(tick);
      if (tick % 4 === 0) {
        setTimeout(() => fireSkySparkle(tick + 1), 350);
      }
    }, 2400);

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
    const clamped = Math.max(0, Math.min(4, nextIdx));
    if (clamped === 4) {
      fireGrandVolley();
    }
    triggerPortalTransition(clamped);
  };

  // Clicking a piece on the 41-piece Mosaic "12"
  const handleSelectPiece = (pieceIndex, existingWish) => {
    if (existingWish) {
      setCapsuleRevealed(false);
      setSelectedWish(existingWish);
      return;
    }
    // Every time user opens an empty piece (even after closing X), pick a fresh random inspiring message!
    setActivePieceIndex(pieceIndex);
    setPieceMessageModal({ pieceIndex, msg: pickRandomPieceMessage() });
  };

  const handleOpenWishFormForPiece = (pieceNum) => {
    setEnvelopesOpen(false);
    setPieceMessageModal(null);
    setEditingWish(null);
    setModalError('');
    setWishText('');
    setFutureNote('');
    setKeyword('');
    setJoinYear('');
    setAvatarUrl('');
    const targetPiece = pieceNum || activePieceIndex;
    if (!targetPiece || wishByPiece.has(targetPiece)) {
      setActivePieceIndex(findNextEmptyPiece());
    } else {
      setActivePieceIndex(targetPiece);
    }
    setWishModalOpen(true);
  };

  const openEditModal = (item) => {
    setSelectedWish(null);
    setEditingWish(item);
    setModalError('');
    setActivePieceIndex(item.pieceIndex || null);
    setAuthor(item.author || '');
    setRole(item.role === 'BIC Cửu Long' ? '' : item.role || '');
    setJoinYear(item.joinYear ? String(item.joinYear) : '');
    setAvatarUrl(item.avatarUrl || '');
    setKeyword(item.keyword || '');
    setWishText(item.text || '');
    setFutureNote(item.futureNote || '');
    setWishModalOpen(true);
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressAvatarFile(file);
      setAvatarUrl(compressed);
    } catch (err) {
      setModalError(err.message || 'Không thể xử lý ảnh!');
    }
  };

  const handleDeleteWish = async (item) => {
    if (!item || submitting) return;
    setSubmitting(true);
    setFeedback('');
    try {
      const { all } = await deleteBicWish(item.id);
      setWishes(all);
      setSelectedWish(null);
      setFeedback('Đã xóa điều ước của bạn!');
    } catch (err) {
      setFeedback(err.message || 'Không thể xóa điều ước!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitWish = async (e) => {
    e.preventDefault();
    if (!wishText.trim() || submitting) return;

    setSubmitting(true);
    setFeedback('');
    setModalError('');
    try {
      if (editingWish) {
        const { all } = await updateBicWish(editingWish.id, {
          author,
          role,
          joinYear: joinYear ? Number(joinYear) : null,
          avatarUrl,
          keyword,
          text: wishText,
          futureNote,
        });
        setWishes(all);
        setEditingWish(null);
        setWishText('');
        setFutureNote('');
        setAvatarUrl('');
        setJoinYear('');
        setWishModalOpen(false);
        setFeedback('Đã cập nhật mảnh ghép & điều ước thành công! ✨');
      } else {
        const pieceToFill = activePieceIndex || findNextEmptyPiece();
        if (wishByPiece.has(pieceToFill)) {
          setModalError(
            `Mảnh ghép #${pieceToFill} vừa có đồng đội chọn trước rồi! Bấm nút bên dưới để chuyển sang mảnh trống khác mà không mất chữ bạn đã gõ nha.`
          );
          return;
        }
        const { all } = await submitBicWish({
          author,
          role,
          joinYear: joinYear ? Number(joinYear) : null,
          avatarUrl,
          keyword,
          text: wishText,
          futureNote,
          pieceIndex: pieceToFill,
        });
        setWishes(all);
        setWishText('');
        setFutureNote('');
        setAvatarUrl('');
        setJoinYear('');
        setWishModalOpen(false);
        setActivePieceIndex(null);
        setFeedback(
          futureNote.trim()
            ? `Mảnh ghép #${pieceToFill} đã tỏa sáng & niêm phong Cam kết 2027! ⏳✨`
            : `Mảnh ghép #${pieceToFill} của số 12 đã tỏa sáng rực rỡ! ✨`
        );
        fireGrandVolley();
      }
    } catch (err) {
      if (err.code === 'PIECE_TAKEN' || err.code === 'ALL_TAKEN') {
        setModalError(err.message);
        fetchBicWishes().then((loaded) => setWishes(loaded));
      } else {
        setModalError(err.message || 'Vui lòng thử gửi lại!');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const activePillar = MISSION_PILLARS[activePillarIdx];
  const ActivePillarIcon = activePillar.icon;

  const marqueeText =
    'Vững Vàng Bản Lĩnh – Bứt Phá Doanh Thu – Dẫn Đầu Chất Lượng – Tỏa Sáng Vươn Xa ✦ Chúc mừng BIC Cửu Long tròn 12 tuổi! ✦ Mỗi người một dấu ấn, cùng viết tiếp hành trình tự hào ✦ ';

  return (
    <div className="bic-viewport">
      {/* Native HTML5 Looping MP3 Player */}
      <audio
        ref={audioRef}
        src={BIC_AUDIO_SRC}
        loop
        preload="auto"
        playsInline
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />

      {/* Shared Reference Background across ALL 4 Scenes: Silk Light Waves + 60fps Fireworks */}
      <SilkWavesBg />
      <GalaCanvas />

      {/* Cinematic Golden Portal Transition Overlay */}
      {portalFlash && <div className="bic-portal-flash" aria-hidden="true" />}

      {/* Persistent Top-Left White BIC Cửu Long Brand Lockup (Scenes 2 -> Final) */}
      {scene >= 1 && (
        <div className="bic-corner-brand" aria-label="BIC Cửu Long">
          <img src={logoMarkLight} alt="BIC" className="bic-corner-mark" />
          <span className="bic-corner-branch">CỬU LONG</span>
        </div>
      )}

      {/* Main Single-Viewport Stage (Full Screen, Hidden Auto-Looping Music) */}
      <main className="bic-stage-center">
        {/* ================= SCENE 0: KHAI LỄ 12 NĂM ================= */}
        {scene === 0 && (
          <section className="bic-scene bic-scene-opening" key="scene-0">
            <OpeningEmblem12 />

            <h1 className="bic-grand-slogan">
              <span className="bic-gold-shimmer">Vững Niềm Tin — Trọn An Tâm</span>
              <br />
              Sáng Tương Lai
            </h1>

            {/* Live Countdown to 01.01.2027 (Automatically hidden once 01/01 arrives!) */}
            {!countdown.finished && (
              <div
                className="opening-countdown-bar"
                aria-label="Đếm ngược sinh nhật 12 năm BIC Cửu Long"
              >
                <div className="cd-unit">
                  <span className="cd-val">{pad2(countdown.days)}</span>
                  <span className="cd-lbl">Ngày</span>
                </div>
                <span className="cd-sep">:</span>
                <div className="cd-unit">
                  <span className="cd-val">{pad2(countdown.hours)}</span>
                  <span className="cd-lbl">Giờ</span>
                </div>
                <span className="cd-sep">:</span>
                <div className="cd-unit">
                  <span className="cd-val">{pad2(countdown.mins)}</span>
                  <span className="cd-lbl">Phút</span>
                </div>
                <span className="cd-sep">:</span>
                <div className="cd-unit">
                  <span className="cd-val">{pad2(countdown.secs)}</span>
                  <span className="cd-lbl">Giây</span>
                </div>
              </div>
            )}

            <button type="button" className="bic-btn-ceremony" onClick={handleStartCeremony}>
              <Sparkles size={17} />
              <span>Chạm nhẹ thôi, bất ngờ đang đến…</span>
            </button>
          </section>
        )}

        {/* ================= SCENE 1: 4 CÁNH HOA SỨ MỆNH ================= */}
        {scene === 1 && (
          <section className="bic-scene bic-scene-mission" key="scene-1">
            <div className="bic-scene-header">
              <h2>Chặng Đường Vững Bước — Dấu Ấn Tự Hào</h2>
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
                      onClick={() => setActivePillarIdx(idx)}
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
                    <span>Album Ký Ức</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= SCENE 2 (CẢNH 3): ALBUM KÝ ỨC CUỘN PHIM ================= */}
        {scene === 2 && (
          <MemoryFilmAlbum onBack={() => goToScene(1)} onNext={() => goToScene(3)} />
        )}

        {/* ================= SCENE 3 (CẢNH 4): LỜI NHẮN TỪ CHỊ (THƯ SÁP NIÊM PHONG) ================= */}
        {scene === 3 && (
          <LeaderLetterScene onBack={() => goToScene(2)} onNext={() => goToScene(4)} />
        )}

        {/* ================= SCENE 4 (CẢNH 5): MẢNH GHÉP SỐ 12 + CHỮ CHẠY + PHONG BÌ ================= */}
        {scene === 4 && (
          <section className="bic-scene bic-scene-mosaic" key="scene-4">
            <h2 className="mosaic-top-heading">Kỷ niệm thành lập BIC Cửu Long</h2>

            <MosaicTwelve
              wishByPiece={wishByPiece}
              onSelectPiece={handleSelectPiece}
              isAllCompleted={isAllCompleted}
            />

            {isAllCompleted && (
              <div className="mosaic-grand-complete-banner" role="status">
                🎆 Toàn thể đại gia đình BIC Cửu Long đã thắp sáng trọn vẹn số 12 rực rỡ! 🎆
              </div>
            )}

            <div className="mosaic-dates">
              <span>01.01.2015</span>
              <span className="mosaic-star">✦</span>
              <span>01.01.2027</span>
            </div>

            <div className="mosaic-slogan">
              <span className="gold-italic">12 năm</span> – Cùng nhau viết nên hành trình
            </div>

            {/* Smooth Scrolling Marquee Ribbon with Slogan */}
            <div className="mosaic-marquee-wrap" aria-label="Thông điệp kỷ niệm 12 năm BIC Cửu Long">
              <div className="mosaic-marquee-track">
                <span>{marqueeText}</span>
                <span>{marqueeText}</span>
              </div>
            </div>

            {feedback && (
              <div className="constellation-toast" role="status">
                {feedback}
              </div>
            )}

            <div className="mosaic-bottom-actions">
              {!wishesOnly && (
                <button type="button" className="bic-btn-ghost-dark" onClick={() => goToScene(3)}>
                  <ChevronLeft size={16} />
                  <span>Lời nhắn từ Giám đốc</span>
                </button>
              )}

              <button
                type="button"
                className="btn-surprise-pill"
                onClick={() => {
                  setActivePieceIndex(findNextEmptyPiece());
                  setEnvelopesOpen(true);
                }}
              >
                <span>Điều bất ngờ ở đây nè ❤️</span>
              </button>

              {!wishesOnly && (
                <button type="button" className="bic-btn-ghost-dark" onClick={() => goToScene(0)}>
                  <RotateCcw size={15} />
                  <span>Khai Lễ</span>
                </button>
              )}
            </div>

            {/* Modal 0: Fresh Random Inspiring Message Each Open + Button to Send Wish */}
            {pieceMessageModal && (
              <div
                className="bic-modal-backdrop"
                role="dialog"
                aria-modal="true"
                onClick={() => setPieceMessageModal(null)}
              >
                <div className="envelope-modal-box piece-msg-box" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="envelope-modal-close"
                    onClick={() => setPieceMessageModal(null)}
                    aria-label="Đóng"
                  >
                    <X size={18} />
                  </button>

                  <div className="piece-num-badge">
                    <span>✦</span>
                    <span>MẢNH GHÉP #{pieceMessageModal.pieceIndex}</span>
                    <span>✦</span>
                  </div>

                  <h3 className="env-modal-title">{pieceMessageModal.msg.title}</h3>
                  <p className="piece-msg-text">“{pieceMessageModal.msg.text}”</p>

                  <div className="env-modal-footer">
                    <button
                      type="button"
                      className="env-send-wish-btn"
                      onClick={() => handleOpenWishFormForPiece(pieceMessageModal.pieceIndex)}
                    >
                      <Sparkles size={16} />
                      <span>Gửi điều ước thắp sáng mảnh ghép #{pieceMessageModal.pieceIndex}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Modal 1 (Image 2): 3 Envelopes */}
            {envelopesOpen && <SurpriseEnvelopesModal onClose={() => setEnvelopesOpen(false)} />}

            {/* Modal 2 (Image 3): Cream-Gold Luxury Wish Form */}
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
                <div className="cream-wish-modal" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="cream-modal-close"
                    onClick={() => {
                      setWishModalOpen(false);
                      setEditingWish(null);
                    }}
                    aria-label="Đóng"
                  >
                    <X size={17} />
                  </button>

                  <div className="cream-top-crest">
                    <span className="crest-petal">✦</span>
                    <span className="crest-12">12</span>
                    <span className="crest-petal">✦</span>
                  </div>

                  <h3 className="cream-title">
                    {editingWish ? 'Cập nhật điều ước' : 'Điều ước tuổi mới'}
                  </h3>
                  <p className="cream-subtitle">
                    {activePieceIndex
                      ? `Mảnh ghép số #${activePieceIndex} — gửi xong mảnh ghép sẽ tỏa sáng ngay!`
                      : 'Gửi gắm điều ước của bạn để thắp sáng số 12 BIC Cửu Long!'}
                  </p>

                  {!editingWish && (modalError || (activePieceIndex && wishByPiece.has(activePieceIndex))) && (
                    <div className="cream-conflict-alert" role="alert">
                      <p>
                        {modalError ||
                          `Mảnh ghép #${activePieceIndex} vừa có đồng đội khác chọn trước rồi!`}
                      </p>
                      {wishByPiece.size < TOTAL_PIECES && (
                        <button
                          type="button"
                          className="cream-switch-piece-btn"
                          onClick={() => {
                            const nextFree = findNextEmptyPiece();
                            setActivePieceIndex(nextFree);
                            setModalError('');
                          }}
                        >
                          Chuyển sang mảnh trống #{findNextEmptyPiece()}
                        </button>
                      )}
                    </div>
                  )}

                  <form className="cream-form" onSubmit={handleSubmitWish}>
                    <div className="cream-avatar-row">
                      <label className="cream-avatar-picker">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          hidden
                        />
                        {avatarUrl ? (
                          <img src={avatarUrl} alt="Ảnh của bạn" className="cream-avatar-preview" />
                        ) : (
                          <span className="cream-avatar-placeholder">
                            <Camera size={18} />
                          </span>
                        )}
                        <span className="cream-avatar-copy">
                          <strong>{avatarUrl ? 'Đổi ảnh đại diện' : 'Thêm ảnh của bạn (Tùy chọn)'}</strong>
                          <small>Ảnh sẽ lồng vào mảnh ghép trên số 12 ✨</small>
                        </span>
                      </label>
                      {avatarUrl && (
                        <button
                          type="button"
                          className="cream-avatar-clear"
                          onClick={() => setAvatarUrl('')}
                          aria-label="Xóa ảnh"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>

                    <label className="cream-field">
                      <span>Họ và tên</span>
                      <input
                        type="text"
                        placeholder="Tên của bạn"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        maxLength={60}
                      />
                    </label>

                    <div className="cream-two-col">
                      <label className="cream-field">
                        <span>Phòng công tác</span>
                        <input
                          type="text"
                          placeholder="Tên phòng / tổ"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          maxLength={50}
                        />
                      </label>

                      <label className="cream-field">
                        <span>Năm gia nhập BIC</span>
                        <select
                          value={joinYear}
                          onChange={(e) => setJoinYear(e.target.value)}
                        >
                          <option value="">Chọn năm</option>
                          {JOIN_YEARS.map((y) => (
                            <option key={y} value={y}>
                              Năm {y}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="cream-field">
                      <span>Một từ dành cho BIC Cửu Long</span>
                      <input
                        type="text"
                        placeholder="Gắn kết"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        maxLength={35}
                      />
                    </label>

                    <label className="cream-field">
                      <span>Lời chúc gửi BIC Cửu Long tuổi 12</span>
                      <textarea
                        rows={2}
                        maxLength={300}
                        placeholder="Mong rằng ở tuổi 12, BIC Cửu Long..."
                        value={wishText}
                        onChange={(e) => setWishText(e.target.value)}
                        autoFocus
                      />
                      <span className="cream-char-count">{wishText.length} / 300</span>
                    </label>

                    <div className="cream-capsule-box">
                      <div className="cream-capsule-head">
                        <Hourglass size={14} />
                        <span>Cam kết &amp; Hộp thời gian cho năm 2027</span>
                        <em>(Tùy chọn)</em>
                      </div>
                      <textarea
                        rows={2}
                        maxLength={250}
                        placeholder="Lời cam kết bứt phá hoặc lời nhắn gửi chính mình của năm 2027..."
                        value={futureNote}
                        onChange={(e) => setFutureNote(e.target.value)}
                      />
                      <span className="cream-char-count">
                        ⏳ Niêm phong cùng mảnh ghép • {futureNote.length} / 250
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="cream-submit-btn"
                      disabled={submitting || !wishText.trim()}
                    >
                      <span>✦</span>
                      <span>
                        {submitting
                          ? 'Đang gửi...'
                          : editingWish
                            ? 'Lưu thay đổi'
                            : 'Gửi lời chúc'}
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Modal 3: Read a Lit Piece's Wish (+ Edit / Delete for Owner) */}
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
                      {selectedWish.avatarUrl ? (
                        <img
                          src={selectedWish.avatarUrl}
                          alt={selectedWish.author}
                          className="selected-wish-avatar"
                        />
                      ) : (
                        <Star size={18} />
                      )}
                      <div className="selected-author-meta">
                        <strong>{selectedWish.author}</strong>
                        {selectedWish.role && (
                          <span className="bic-author-role">{selectedWish.role}</span>
                        )}
                      </div>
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

                  <div className="selected-badges-row">
                    {selectedWish.joinYear && (
                      <div className="selected-tenure-pill">
                        <Calendar size={13} />
                        <span>{getTenureLabel(selectedWish.joinYear)}</span>
                      </div>
                    )}
                    {selectedWish.keyword && (
                      <div className="selected-keyword-pill">
                        ✦ Một từ cho BIC: <strong>{selectedWish.keyword}</strong>
                      </div>
                    )}
                  </div>

                  <p className="bic-selected-wish-full">“{selectedWish.text}”</p>

                  {selectedWish.futureNote && (
                    <div className="selected-capsule-card">
                      <div className="selected-capsule-header">
                        <Hourglass size={15} />
                        <span>Cam Kết &amp; Hộp Thời Gian Cho Năm 2027</span>
                      </div>
                      {countdown.finished || capsuleRevealed ? (
                        <p className="selected-capsule-text">“{selectedWish.futureNote}”</p>
                      ) : (
                        <div className="selected-capsule-sealed">
                          <span className="capsule-lock-msg">
                            <Lock size={14} />
                            <span>Đang niêm phong đến cột mốc 01.01.2027</span>
                          </span>
                          <button
                            type="button"
                            className="capsule-peek-btn"
                            onClick={() => setCapsuleRevealed(true)}
                          >
                            <LockOpen size={13} />
                            <span>Mở hé xem</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {isMyWish(selectedWish) && (
                    <div className="bic-owner-actions modal-owner-bar">
                      <button
                        type="button"
                        className="bic-owner-btn"
                        onClick={() => openEditModal(selectedWish)}
                      >
                        <Pencil size={14} />
                        <span>Chỉnh sửa</span>
                      </button>
                      <button
                        type="button"
                        className="bic-owner-btn danger"
                        onClick={() => handleDeleteWish(selectedWish)}
                      >
                        <Trash2 size={14} />
                        <span>Xóa điều ước</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      {/* Midnight 01.01.2027 Grand Surprise Celebration Modal (Auto-opens when countdown hits 0!) */}
      {midnightSurpriseOpen && (
        <div
          className="bic-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setMidnightSurpriseOpen(false)}
        >
          <div className="envelope-modal-box midnight-surprise-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="envelope-modal-close"
              onClick={() => setMidnightSurpriseOpen(false)}
              aria-label="Đóng"
            >
              <X size={18} />
            </button>

            <div className="piece-num-badge">
              <span>🎆</span>
              <span>THỜI KHẮC THIÊNG LIÊNG • 01.01.2027</span>
              <span>🎆</span>
            </div>

            <h2 className="env-modal-title midnight-title">
              Chúc Mừng Sinh Nhật 12 Năm BIC Cửu Long!
            </h2>
            <p className="piece-msg-text">
              “Mười hai năm vững bước đồng hành — chúc Công ty Bảo hiểm BIDV Cửu Long bước sang năm mới
              2027 <strong>Vững Vàng Bản Lĩnh – Bứt Phá Doanh Thu – Dẫn Đầu Chất Lượng – Tỏa Sáng Vươn Xa</strong>!
              Chúc toàn thể đại gia đình BIC Cửu Long một năm mới an khang, thịnh vượng và hạnh phúc viên mãn!”
            </p>

            <div className="env-modal-footer">
              <button
                type="button"
                className="env-send-wish-btn"
                onClick={() => {
                  setMidnightSurpriseOpen(false);
                  handleStartCeremony();
                }}
              >
                <Sparkles size={16} />
                <span>Khám phá hành trình 12 năm ngay!</span>
              </button>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
}
