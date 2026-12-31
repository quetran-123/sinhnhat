import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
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
import { STAFF_BY_DEPARTMENT, STAFF_BY_NAME } from '../../utils/bicStaffData';
import GalaCanvas from './GalaCanvas';
import SilkWavesBg from './SilkWavesBg';
import SceneAmbientCanvas from './SceneAmbientCanvas';
import MosaicTwelve from './MosaicTwelve';
import MemoryFilmAlbum from './MemoryFilmAlbum';
import LeaderLetterScene from './LeaderLetterScene';
import GrandFinaleScene from './GrandFinaleScene';
import SurpriseEnvelopesModal from './SurpriseEnvelopesModal';
import logoVertical from '../../assets/bic-logo-vertical.png';
import logoMarkLight from '../../assets/bic-mark-light.png';
import mascotStaffCake from '../../assets/bic-mascot-staff-cake.png';
import mascotStaffParty from '../../assets/bic-mascot-staff-party.png';
import mascotCakeCluster from '../../assets/bic-mascot-cake-cluster.png';
import scene1SilkBg from '../../assets/bic-scene1-silk-bg.jpg';
import scene2MekongBg from '../../assets/bic-scene2-mekong-bg.jpg';
import scene4RiverBg from '../../assets/bic-scene4-river-bg.jpg';
import scene5CosmosBg from '../../assets/bic-scene5-cosmos-bg.jpg';
import scene6FinaleBg from '../../assets/bic-scene6-finale-bg.jpg';

const BIC_OPENING_AUDIO_SRC = '/BIC-Cuu-Long-Nhac-Mo-Dau.mp3';
const BIC_FINALE_AUDIO_SRC = '/bic-birthday.mp3';
const BIC_COLORS = ['#006B68', '#00A896', '#F5A623', '#FFC20E', '#FFF3C4', '#FFFFFF'];
const TOTAL_PIECES = 41;
const JOIN_YEARS = Array.from({ length: 13 }, (_, i) => 2015 + i);

const HOPE_2027_SUGGESTIONS = [
  'Đi làm vui vẻ, về nhà bình an.',
  'Khách hàng hài lòng, đồng nghiệp thấu hiểu.',
  'Doanh thu tăng, công nợ giảm.',
  'Thu nhập tăng, áp lực giảm.',
  'Họp ít hơn, hiệu quả nhiều hơn.',
  'Bớt trách móc, thêm sẻ chia.',
  'Nhiều cơ hội phát triển, nhiều chuyến đi và nhiều kỷ niệm đẹp.',
];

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
    displayTitle: 'Bảo vệ vững bền',
    short: 'Bảo Vệ',
    position: 'top',
    icon: ShieldCheck,
    tagline: 'Lá chắn tài chính an tâm cho mọi gia\u00A0đình & doanh\u00A0nghiệp',
    detail:
      'Giữ trọn lời hứa và uy tín nghề nghiệp trong từng công việc mình đảm nhận. Mỗi cán bộ BIC Cửu Long luôn đặt trọn trách nhiệm vào từng hợp đồng và từng hồ sơ bồi thường, coi đó là danh dự và niềm tự hào của tập thể.',
  },
  {
    id: 'pioneer',
    title: 'TIÊN PHONG ĐỔI MỚI',
    displayTitle: 'Tiên phong đổi mới',
    short: 'Tiên Phong',
    position: 'right',
    icon: TrendingUp,
    tagline: 'Chuyển đổi số mạnh mẽ — nâng chuẩn dịch vụ bảo hiểm hiện đại',
    detail:
      'Chủ động học hỏi, dám bước ra khỏi vùng an toàn để thay đổi và nâng tầm bản thân. Không ngừng tìm tòi cách làm sáng tạo, hiệu quả hơn mỗi ngày để cùng nhau đưa BIC Cửu Long vững bước tiến lên.',
  },
  {
    id: 'dedication',
    title: 'TẬN TÂM CHUYÊN NGHIỆP',
    displayTitle: 'Tận tâm chuyên nghiệp',
    short: 'Tận Tâm',
    position: 'bottom',
    icon: Heart,
    tagline: 'Đặt quyền lợi và sự hài lòng của khách hàng làm trọng tâm',
    detail:
      'Làm hết trách nhiệm với tinh thần chủ động cao nhất, không đùn đẩy và không để đồng nghiệp phải chờ đợi. Mỗi đầu việc dù lớn hay nhỏ đều được hoàn thành chỉn chu bằng sự chuyên nghiệp và trọn vẹn tâm huyết.',
  },
  {
    id: 'companion',
    title: 'ĐỒNG HÀNH GẮN KẾT',
    displayTitle: 'Đồng hành gắn kết',
    short: 'Đồng Hành',
    position: 'left',
    icon: HeartHandshake,
    tagline: 'Sát cánh cùng đối tác, cộng đồng và đại gia đình BIC\u00A0Cửu\u00A0Long',
    detail:
      'Sẵn lòng chia sẻ khó khăn, kề vai hỗ trợ nhau vượt qua mọi áp lực trong công việc. Biết lắng nghe, tôn trọng lẫn nhau và thật lòng chung vui trước từng thành công của đồng đội như một đại gia đình gắn kết.',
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
  const activeAudioSrc = scene >= 4 ? BIC_FINALE_AUDIO_SRC : BIC_OPENING_AUDIO_SRC;
  const loadedAudioSrcRef = useRef(activeAudioSrc);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [pillarPaused, setPillarPaused] = useState(false);
  const [pillarsCompleted, setPillarsCompleted] = useState(false);
  const [goldWaveActive, setGoldWaveActive] = useState(false);

  // Countdown (displayed on Scene 0 + triggers 01/01 Birthday Celebration for everyone all day!)
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [demoBirthdayDay, setDemoBirthdayDay] = useState(false);
  const [midnightSurpriseOpen, setMidnightSurpriseOpen] = useState(false);
  const midnightTriggeredRef = useRef(false);
  const isBirthdayDay = countdown.finished || (import.meta.env.DEV && demoBirthdayDay);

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
  const [hope2027, setHope2027] = useState('');
  const [futureNote, setFutureNote] = useState('');
  const [localClouds, setLocalClouds] = useState([]);
  const [cloudBatchOffset, setCloudBatchOffset] = useState(0);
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

  const triggerGoldenCompletionToFinale = () => {
    setGoldWaveActive(true);
    fireGrandVolley();
    window.setTimeout(() => fireGrandVolley(), 550);
    window.setTimeout(() => fireGrandVolley(), 1150);
    window.setTimeout(() => {
      setGoldWaveActive(false);
      triggerPortalTransition(5);
    }, 2400);
  };

  // Trigger Golden Wave Sweep + Grand Fireworks Finale -> Auto-transition to Scene 6 ONCE when all 41 pieces are lit on Scene 5!
  useEffect(() => {
    if (scene === 4 && isAllCompleted && !grandFinaleFiredRef.current) {
      grandFinaleFiredRef.current = true;
      triggerGoldenCompletionToFinale();
    } else if (!isAllCompleted) {
      grandFinaleFiredRef.current = false;
    }
  }, [scene, isAllCompleted]);

  const litStaffNames = useMemo(() => {
    const set = new Set();
    for (const w of wishes) {
      if (w.author) set.add(w.author.trim());
    }
    return set;
  }, [wishes]);

  // Scene 2 (4 Core Values): Auto-cycle once through all 4 (6s each), then stop & reveal "Chúng ta cùng nhau nhìn lại ->"!
  useEffect(() => {
    if (scene !== 1 || pillarPaused || pillarsCompleted) return undefined;
    const timer = window.setTimeout(() => {
      if (activePillarIdx < MISSION_PILLARS.length - 1) {
        setActivePillarIdx((prev) => prev + 1);
      } else {
        setPillarsCompleted(true);
      }
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [scene, pillarPaused, pillarsCompleted, activePillarIdx]);

  useEffect(() => {
    if (scene === 1) {
      setActivePillarIdx(0);
      setPillarPaused(false);
      setPillarsCompleted(false);
    }
  }, [scene]);

  const findRandomEmptyPiece = () => {
    const empty = [];
    for (let i = 1; i <= TOTAL_PIECES; i++) {
      if (!wishByPiece.has(i)) empty.push(i);
    }
    if (empty.length === 0) return 1;
    return empty[Math.floor(Math.random() * empty.length)];
  };

  const findNextEmptyPiece = () => findRandomEmptyPiece();

  const triggerBirthdayCelebration = () => {};

  useEffect(() => {
    const checkTick = () => {
      const next = getCountdownParts();
      setCountdown(next);
      if (next.finished && !midnightTriggeredRef.current) {
        midnightTriggeredRef.current = true;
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

    return () => {
      unsubscribeStream();
      window.clearInterval(wishRefreshTimer);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Seamlessly switch background music ONLY when crossing between opening scenes (0..3) and finale scene (4)
  useEffect(() => {
    const el = audioRef.current;
    if (!el || loadedAudioSrcRef.current === activeAudioSrc) return;
    loadedAudioSrcRef.current = activeAudioSrc;
    el.pause();
    el.src = activeAudioSrc;
    el.currentTime = 0;
    el.load();
    if (!userPausedRef.current) {
      el.volume = 0.9;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setMusicOn(true)).catch(() => {});
      }
    }
  }, [activeAudioSrc]);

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
    triggerPortalTransition(1);
  };

  const goToScene = (nextIdx) => {
    const clamped = Math.max(0, Math.min(5, nextIdx));
    if (clamped === 5) {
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

  const handleOpenWishFormForStaff = (staffName, preferredPiece = null) => {
    const staff = STAFF_BY_NAME.get(staffName);
    if (!staff) return;
    if (litStaffNames.has(staff.name)) {
      const existing = wishes.find((w) => w.author?.trim() === staff.name);
      if (existing) {
        setEnvelopesOpen(false);
        setPieceMessageModal(null);
        setCapsuleRevealed(false);
        setSelectedWish(existing);
      }
      return;
    }
    setEnvelopesOpen(false);
    setPieceMessageModal(null);
    setEditingWish(null);
    setModalError('');
    setWishText('');
    setHope2027('');
    setFutureNote('');
    setKeyword('');
    setJoinYear('');
    const resolvedPiece =
      preferredPiece && !wishByPiece.has(preferredPiece)
        ? preferredPiece
        : findRandomEmptyPiece();
    setActivePieceIndex(resolvedPiece);
    setAuthor(staff.name);
    setRole(staff.department);
    setAvatarUrl(staff.avatarUrl);
    setWishModalOpen(true);
  };

  const handleSelectStaffInDropdown = (staffName) => {
    if (!staffName) return;
    const staff = STAFF_BY_NAME.get(staffName);
    if (!staff) return;
    setAuthor(staff.name);
    setRole(staff.department);
    setAvatarUrl(staff.avatarUrl);
    setModalError('');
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
    setHope2027(item.hope2027 || '');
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
          hope2027,
          futureNote,
        });
        setWishes(all);
        if (hope2027.trim()) {
          setLocalClouds((prev) => [
            { id: `lc-${Date.now()}`, text: hope2027.trim(), author: author || 'BIC Cửu Long', fresh: true },
            ...prev.filter((c) => c.author !== (author || 'BIC Cửu Long')),
          ]);
        }
        setEditingWish(null);
        setWishText('');
        setHope2027('');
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
        const submittedHope = hope2027.trim();
        const submittedAuthor = author || 'Thành viên BIC Cửu Long';
        const { all } = await submitBicWish({
          author,
          role,
          joinYear: joinYear ? Number(joinYear) : null,
          avatarUrl,
          keyword,
          text: wishText,
          hope2027: submittedHope,
          futureNote,
          pieceIndex: pieceToFill,
        });
        setWishes(all);
        if (submittedHope) {
          setLocalClouds((prev) => [
            { id: `lc-${Date.now()}`, text: submittedHope, author: submittedAuthor, fresh: true },
            ...prev,
          ]);
        }
        setWishText('');
        setHope2027('');
        setFutureNote('');
        setAvatarUrl('');
        setJoinYear('');
        setWishModalOpen(false);
        setActivePieceIndex(null);
        setFeedback(
          submittedHope
            ? `Mảnh ghép #${pieceToFill} đã tỏa sáng & thả đám mây mong chờ 2027 bay lên! ☁️✨`
            : futureNote.trim()
              ? `Mảnh ghép #${pieceToFill} đã tỏa sáng & niêm phong Cam kết 2027! ⏳✨`
              : `Mảnh ghép #${pieceToFill} của số 12 đã tỏa sáng rực rỡ! ✨`
        );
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

  // Combine ALL real-time server 2027 hopes + instant local submitted clouds (supports 50+ clouds cleanly!)
  const allClouds = useMemo(() => {
    const out = [];
    const seen = new Set();
    for (const c of localClouds) {
      const k = `${c.author}::${c.text}`;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(c);
      }
    }
    for (const w of wishes) {
      if (w.hope2027 && w.hope2027.trim()) {
        const k = `${w.author}::${w.hope2027.trim()}`;
        if (!seen.has(k)) {
          seen.add(k);
          out.push({ id: `wc-${w.id}`, text: w.hope2027.trim(), author: w.author, fresh: false });
        }
      }
    }
    return out;
  }, [localClouds, wishes]);

  const [isMobileView, setIsMobileView] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 720
  );

  useEffect(() => {
    const onResize = () => setIsMobileView(window.innerWidth <= 720);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Mobile: rotate 2 non-overlapping clouds every 5s; Desktop/Hall: show ALL up to 41 clouds simultaneously in non-overlapping honeycomb slots!
  useEffect(() => {
    if (scene !== 4 || !isMobileView || allClouds.length <= 2) {
      setCloudBatchOffset(0);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setCloudBatchOffset((prev) => (prev + 2) % allClouds.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [scene, isMobileView, allClouds.length]);

  // Reset mobile rotation to newest cloud immediately whenever a new cloud arrives
  useEffect(() => {
    setCloudBatchOffset(0);
  }, [allClouds.length]);

  const visibleClouds = useMemo(() => {
    if (!isMobileView) return allClouds.slice(0, 41);
    if (allClouds.length <= 2) return allClouds;
    return [
      allClouds[cloudBatchOffset % allClouds.length],
      allClouds[(cloudBatchOffset + 1) % allClouds.length],
    ];
  }, [allClouds, cloudBatchOffset, isMobileView]);

  const activePillar = MISSION_PILLARS[activePillarIdx];
  const ActivePillarIcon = activePillar.icon;

  const marqueeText =
    'Vững Vàng Bản Lĩnh – Bứt Phá Doanh Thu – Dẫn Đầu Chất Lượng – Tỏa Sáng Vươn Xa ✦ Chúc mừng BIC Cửu Long tròn 12 tuổi! ✦ Mỗi người một dấu ấn, cùng viết tiếp hành trình tự hào ✦ ';

  return (
    <div className="bic-viewport">
      {/* Native HTML5 Looping MP3 Player (Opening track for Scenes 1-4, Birthday track for Scene 5) */}
      <audio
        ref={audioRef}
        src={wishesOnly ? BIC_FINALE_AUDIO_SRC : BIC_OPENING_AUDIO_SRC}
        loop
        preload="auto"
        playsInline
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
      />

      {/* Shared Reference Background: Silk Light Waves (Scene 3); Fireworks ONLY on 41/41 Completion or Scene 6 Finale */}
      {scene === 2 && <SilkWavesBg />}
      {(goldWaveActive || isAllCompleted || scene === 5) && <GalaCanvas />}

      {/* Scene 1 (Khai Lễ) Dedicated Ethereal Organza Silk & Water Backdrop + Gentle Embers */}
      {scene === 0 && (
        <div className="opening-gala-fx opening-silk-fx" aria-hidden="true">
          <img src={scene1SilkBg} alt="" className="scene1-silk-bg-img" />

          {/* Rising Champagne-Gold & Mint-Teal Bokeh Embers */}
          <div className="opening-embers">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className={`opening-ember ${i % 3 === 0 ? 'is-teal' : 'is-gold'}`}
                style={{
                  left: `${4 + ((i * 5.4) % 92)}%`,
                  animationDelay: `${(i * 0.55) % 7}s`,
                  animationDuration: `${6.5 + (i % 5) * 1.6}s`,
                  width: `${4 + (i % 4) * 2.5}px`,
                  height: `${4 + (i % 4) * 2.5}px`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Cinematic Golden Portal Transition Overlay */}
      {portalFlash && <div className="bic-portal-flash" aria-hidden="true" />}

      {/* Scene 5 (Mảnh Ghép Số 12) Floating 2027 Hope Clouds (Hidden during pure golden "12" climax) */}
      {scene === 4 && !goldWaveActive && visibleClouds.length > 0 && (
        <div className="wish-clouds-sky" aria-hidden="true">
          {visibleClouds.map((cloud, idx) => {
            // Interleaved 41-slot staggered honeycomb layout: 20 Left (2 cols x 10 rows) + 20 Right (2 cols x 10 rows) + 1 Top Crown
            // Mathematically separated so all 41 clouds NEVER overlap each other or the center "12"!
            let leftPct;
            let topPct;
            let isLeft;
            if (idx === 40) {
              leftPct = 43.7;
              topPct = 1.5;
              isLeft = true;
            } else {
              const side = idx % 2; // 0 = left sky, 1 = right sky
              const sideIdx = Math.floor(idx / 2); // 0..19
              const subCol = sideIdx % 2; // 0 = outer col, 1 = inner col
              const row = Math.floor(sideIdx / 2); // 0..9
              isLeft = side === 0;
              leftPct = isLeft
                ? subCol === 0
                  ? 1.0
                  : 14.3
                : subCol === 0
                  ? 86.2
                  : 72.9;
              topPct = 9.5 + row * 8.4 + (subCol === 1 ? 3.8 : 0);
            }
            const pathIdx = idx % 6;
            const dur = 16 + (idx % 5) * 2;
            return (
              <div
                key={isMobileView ? `${cloud.id}-m${cloudBatchOffset}` : cloud.id}
                className={`wish-cloud-bubble cloud-mini cloud-slot-${idx} cloud-wander-${pathIdx} ${cloud.fresh ? 'is-fresh' : ''} ${isLeft ? 'side-l' : 'side-r'}`}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  animationDuration: `${dur}s`,
                }}
              >
                <span className="cloud-puff p1" />
                <span className="cloud-puff p2" />
                <span className="cloud-puff p3" />
                <div className="wish-cloud-inner">
                  <p className="wish-cloud-text">“{cloud.text}”</p>
                  <span className="wish-cloud-author">☁️ {cloud.author}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Dedicated Scene 2 Full-Viewport Mekong Cửu Long Night Panorama Backdrop */}
      {scene === 1 && (
        <div className="scene2-mekong-bg" aria-hidden="true">
          <img src={scene2MekongBg} alt="" className="scene2-mekong-bg-img" />
        </div>
      )}

      {/* Dedicated Scene 4 Full-Viewport Mekong River Night Backdrop */}
      {scene === 3 && (
        <div className="scene4-river-bg" aria-hidden="true">
          <img src={scene4RiverBg} alt="" className="scene4-river-bg-img" />
          <div className="scene4-river-vignette" />
        </div>
      )}

      {/* Dedicated Scene 5 Full-Viewport Luminous Emerald Constellation Backdrop */}
      {scene === 4 && (
        <div className="scene5-cosmos-bg" aria-hidden="true">
          <img src={scene5CosmosBg} alt="" className="scene5-cosmos-bg-img" />
        </div>
      )}

      {/* Dedicated Scene 6 Full-Viewport Seamless 3D Gold "12" Finale Backdrop */}
      {scene === 5 && (
        <>
          <div className="scene6-finale-bg" aria-hidden="true">
            <img src={scene6FinaleBg} alt="" className="scene6-finale-bg-img" />
          </div>
          <button
            type="button"
            className="bic-btn-ghost-dark finale-back-pill finale-corner-back"
            onClick={() => triggerPortalTransition(4)}
          >
            <ChevronLeft size={16} />
            <span>Xem lại các mảnh ghép</span>
          </button>
        </>
      )}

      {/* Living 60fps Ambient Cinemagraph Effects for Scenes 1, 2, 4, and 5 */}
      {(scene === 0 || scene === 1 || scene === 3 || scene === 4) && (
        <SceneAmbientCanvas scene={scene} />
      )}

      {/* Persistent Top-Left White BIC Cửu Long Brand Lockup (Scenes 2 -> Final) */}
      {scene >= 1 && (
        <div className="bic-corner-brand" aria-label="BIC Cửu Long">
          <div className="bic-corner-row">
            <img src={logoMarkLight} alt="BIC" className="bic-corner-mark" />
            <span className="bic-corner-branch">CỬU LONG</span>
          </div>
          <svg
            className="bic-corner-swoosh"
            viewBox="0 0 220 26"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cornerWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F5D076" stopOpacity="0" />
                <stop offset="22%" stopColor="#F5D076" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#FFF0B8" stopOpacity="0.95" />
                <stop offset="82%" stopColor="#F5D076" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#F5D076" stopOpacity="0" />
              </linearGradient>
              <filter id="cornerStarGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="1.8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Primary graceful golden silk wave */}
            <path
              d="M 4 11 C 48 5, 76 20, 126 17 C 160 15, 182 6, 216 11"
              fill="none"
              stroke="url(#cornerWaveGold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Secondary delicate echo wave */}
            <path
              d="M 14 14 C 54 9, 82 22, 132 19 C 164 17, 186 9, 212 13"
              fill="none"
              stroke="url(#cornerWaveGold)"
              strokeWidth="0.75"
              opacity="0.55"
              strokeLinecap="round"
            />
            {/* Luminous 4-pointed golden star on right crest */}
            <path
              d="M 164 2 Q 165.3 10.7 173 12 Q 165.3 13.3 164 22 Q 162.7 13.3 155 12 Q 162.7 10.7 164 2 Z"
              fill="#FFF4C8"
              filter="url(#cornerStarGlow)"
              className="corner-swoosh-star"
            />
          </svg>
        </div>
      )}

      {/* Main Single-Viewport Stage (Full Screen, Hidden Auto-Looping Music) */}
      <main className="bic-stage-center">
        {/* ================= SCENE 0: KHAI LỄ — CÓ MỘT MÓN QUÀ... ================= */}
        {scene === 0 && (
          <section className="bic-scene bic-scene-opening bic-opening-gift" key="scene-0">
            {/* Luminous 3D Champagne-Pearl BIC Medallion with Living Celestial Gold Orbits */}
            <div className="bic-pearl-medallion">
              <span className="pearl-medallion-halo" aria-hidden="true" />
              <span className="pearl-ripple-wave w1" aria-hidden="true" />
              <span className="pearl-ripple-wave w2" aria-hidden="true" />
              <span className="pearl-filigree-ring" aria-hidden="true" />

              {/* Dual Intersecting Translucent Gold Orbits with Orbiting Light Comets */}
              <div className="pearl-orbit-track track-a" aria-hidden="true">
                <span className="pearl-comet comet-gold" />
              </div>
              <div className="pearl-orbit-track track-b" aria-hidden="true">
                <span className="pearl-comet comet-teal" />
              </div>

              {/* Twinkling Golden Diamond Stars Around Medallion */}
              <span className="pearl-star ps-1" aria-hidden="true">✦</span>
              <span className="pearl-star ps-2" aria-hidden="true">✦</span>
              <span className="pearl-star ps-3" aria-hidden="true">✧</span>
              <span className="pearl-star ps-4" aria-hidden="true">✧</span>

              <div className="bic-pearl-circle bic-emerald-crest">
                <span className="pearl-sheen-sweep" aria-hidden="true" />
                <img src={logoMarkLight} alt="Logo BIC Cửu Long" className="bic-emerald-mark" />
                <span className="bic-crest-org">TỔNG CÔNG TY BẢO HIỂM BIDV</span>
                <span className="bic-crest-branch">Công ty Bảo hiểm BIDV Cửu Long</span>
              </div>
            </div>

            {/* Poetic 3-Tier Editorial Headline */}
            <div className="gift-headline-stack">
              <p className="gift-line-top">Có một món quà...</p>
              <h1 className="gift-line-mid">Được làm nên từ</h1>
              <div className="gift-script-row">
                <svg className="gift-flourish left" viewBox="0 0 110 24" aria-hidden="true">
                  <defs>
                    <linearGradient id="giftFlourishGradL" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#f5d27a" stopOpacity="0.2" />
                      <stop offset="55%" stopColor="#fff3c4" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#d9a541" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 2 18 C 28 2, 58 24, 108 10"
                    fill="none"
                    stroke="url(#giftFlourishGradL)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="gift-line-script">chính chúng ta</span>
                <svg className="gift-flourish right" viewBox="0 0 110 24" aria-hidden="true">
                  <defs>
                    <linearGradient id="giftFlourishGradR" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#d9a541" stopOpacity="0.9" />
                      <stop offset="45%" stopColor="#fff3c4" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#f5d27a" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 2 14 C 44 24, 76 2, 108 12"
                    fill="none"
                    stroke="url(#giftFlourishGradR)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Minimalist Open Vertical-Bar Countdown to 01.01.2027 (Hidden once 01/01 arrives!) */}
            {!isBirthdayDay && (
              <div
                className="gift-countdown-row"
                aria-label="Đếm ngược sinh nhật 12 năm BIC Cửu Long"
              >
                <div className="gift-cd-unit">
                  <span className="gift-cd-val">{pad2(countdown.days)}</span>
                  <span className="gift-cd-lbl">NGÀY</span>
                </div>
                <span className="gift-cd-bar" aria-hidden="true" />
                <div className="gift-cd-unit">
                  <span className="gift-cd-val">{pad2(countdown.hours)}</span>
                  <span className="gift-cd-lbl">GIỜ</span>
                </div>
                <span className="gift-cd-bar" aria-hidden="true" />
                <div className="gift-cd-unit">
                  <span className="gift-cd-val">{pad2(countdown.mins)}</span>
                  <span className="gift-cd-lbl">PHÚT</span>
                </div>
                <span className="gift-cd-bar" aria-hidden="true" />
                <div className="gift-cd-unit">
                  <span className="gift-cd-val">{pad2(countdown.secs)}</span>
                  <span className="gift-cd-lbl">GIÂY</span>
                </div>
              </div>
            )}

            {/* Warm Luminous Champagne-Gold Pill CTA Button */}
            <button type="button" className="gift-cta-pill" onClick={handleStartCeremony}>
              <span className="gift-cta-star" aria-hidden="true">✧</span>
              <span>Chạm nhẹ thôi, bất ngờ đang đến</span>
            </button>

            {/* Local-Only Demo Toggle for 01/01 Midnight Celebration (Never rendered on live Vercel app!) */}
            {import.meta.env.DEV && (
              <button
                type="button"
                className="bic-demo-midnight-btn"
                onClick={() => {
                  if (!demoBirthdayDay) {
                    setDemoBirthdayDay(true);
                    triggerBirthdayCelebration();
                  } else {
                    setDemoBirthdayDay(false);
                    setMidnightSurpriseOpen(false);
                  }
                }}
              >
                <Sparkles size={14} />
                <span>{demoBirthdayDay ? 'Tắt Demo 01/01' : 'Demo Cảnh 1 (01/01 Hết giờ)'}</span>
              </button>
            )}
          </section>
        )}

        {/* ================= SCENE 1: 4 CÁNH HOA SỨ MỆNH (MEKONG CỬU LONG GALA + 5S AUTO-CYCLE) ================= */}
        {scene === 1 && (
          <section className="bic-scene bic-scene-mission mission-mekong-scene" key="scene-1">
            <div className="bic-scene-header mission-mekong-header">
              <h2>
                Chặng Đường Vững Bước
                <span className="mission-title-dash"> — </span>
                <span className="mission-title-gold">Dấu Ấn Tự Hào</span>
              </h2>
            </div>

            <div
              className="bic-mission-grid mission-mekong-grid"
              onMouseEnter={() => setPillarPaused(true)}
              onMouseLeave={() => setPillarPaused(false)}
            >
              {/* Left: Luminous Circular Golden-Emerald Medallion with Sculpted 3D "12 NĂM" + 4 Round Orbs */}
              <div className="mission-mekong-emblem">
                <div className="mekong-orbit-glow" aria-hidden="true" />
                <div className="mekong-orbit-ring" aria-hidden="true" />
                <div className="mekong-orbit-ring-inner" aria-hidden="true" />

                <div className="mekong-center-12" aria-label="12 năm">
                  <span className="mekong-num-12">12</span>
                  <span className="mekong-num-sub">NĂM</span>
                </div>

                {MISSION_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isActive = idx === activePillarIdx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      className={`mekong-orb-node pos-${pillar.position} ${isActive ? 'active' : ''}`}
                      onClick={() => setActivePillarIdx(idx)}
                    >
                      <span className="mekong-orb-circle">
                        <Icon size={26} strokeWidth={1.85} />
                      </span>
                      <span className="mekong-orb-label">{pillar.short}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Sleek Rounded Gold-Bordered Frosted Emerald Card */}
              <div className="mission-mekong-card" key={activePillar.id}>
                <svg
                  className="mekong-card-ribbon"
                  viewBox="0 0 280 90"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="mekongCardRibbonGold" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f5c86b" stopOpacity="0" />
                      <stop offset="55%" stopColor="#ffe599" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#fff3c4" stopOpacity="0.92" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 86 C 110 84, 210 68, 278 6"
                    fill="none"
                    stroke="url(#mekongCardRibbonGold)"
                    strokeWidth="2.2"
                  />
                </svg>

                <div className="mekong-card-head">
                  <span className="mekong-card-icon" aria-hidden="true">
                    <ActivePillarIcon size={34} strokeWidth={1.85} />
                  </span>
                  <h3 className="mekong-card-title">{activePillar.displayTitle}</h3>
                </div>

                <p className="mekong-card-desc">{activePillar.detail}</p>

                {pillarsCompleted && (
                  <div className="mekong-card-actions">
                    <button
                      type="button"
                      className="mekong-next-pill mission-next-reveal"
                      onClick={() => goToScene(2)}
                    >
                      <span>Chúng ta cùng nhau nhìn lại</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                )}

                {/* Silky 5-Second Golden Auto-Advance Progress Line (Hidden once all 4 are finished) */}
                {!pillarsCompleted && (
                  <div className="mission-auto-track" aria-hidden="true">
                    <div
                      key={`prog-${activePillarIdx}-${pillarPaused ? 'p' : 'r'}`}
                      className={`mission-auto-fill ${pillarPaused ? 'is-paused' : ''}`}
                    />
                  </div>
                )}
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
          <section
            className={`bic-scene bic-scene-mosaic ${goldWaveActive ? 'is-pure-12-climax' : ''}`}
            key="scene-4"
          >
            {!goldWaveActive && (
              <h2 className="mosaic-top-heading">Kỷ niệm thành lập BIC Cửu Long</h2>
            )}

            <MosaicTwelve
              wishByPiece={wishByPiece}
              onSelectPiece={handleSelectPiece}
              isAllCompleted={isAllCompleted}
              goldWaveActive={goldWaveActive}
            />

            {!goldWaveActive && isAllCompleted && (
              <div className="mosaic-grand-complete-banner" role="status">
                🎆 Toàn thể đại gia đình BIC Cửu Long đã thắp sáng trọn vẹn số 12 rực rỡ! 🎆
              </div>
            )}

            {!goldWaveActive && (
              <>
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

                <div className="mosaic-bottom-actions">
                  <button
                    type="button"
                    className="btn-surprise-pill"
                    onClick={() => {
                      setActivePieceIndex(findNextEmptyPiece());
                      setEnvelopesOpen(true);
                    }}
                  >
                    <span>Có những lời dành cho bạn 💗</span>
                  </button>

                  {isAllCompleted && (
                    <button
                      type="button"
                      className="bic-demo-finale-btn"
                      onClick={() => triggerPortalTransition(5)}
                    >
                      <Sparkles size={14} />
                      <span>Lời chúc 12 năm</span>
                    </button>
                  )}

                  {/* Local-only Demo Preview button so mẹ can test the 41/41 Golden Wave -> Scene 6 Finale anytime! */}
                  {import.meta.env.DEV && !isAllCompleted && (
                    <button
                      type="button"
                      className="bic-demo-finale-btn"
                      onClick={triggerGoldenCompletionToFinale}
                    >
                      <Sparkles size={14} />
                      <span>Demo Cảnh 5 → 6</span>
                    </button>
                  )}
                </div>
              </>
            )}

            {/* Modal 0: Fresh Random Inspiring Message Each Open + Staff Picker Dropdown */}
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
                    {pieceMessageModal.staffName ? (
                      <button
                        type="button"
                        className="env-send-wish-btn"
                        onClick={() =>
                          handleOpenWishFormForStaff(
                            pieceMessageModal.staffName,
                            pieceMessageModal.pieceIndex
                          )
                        }
                      >
                        <Sparkles size={16} />
                        <span>Thắp sáng mảnh ghép của {pieceMessageModal.staffName}</span>
                      </button>
                    ) : (
                      <div className="mosaic-staff-finder">
                        <select
                          className="mosaic-staff-select"
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              handleOpenWishFormForStaff(
                                e.target.value,
                                pieceMessageModal.pieceIndex
                              );
                            }
                          }}
                          aria-label="Chọn tên cán bộ để thắp sáng mảnh ghép của bạn"
                        >
                          <option value="">✨ Chọn tên bạn để thắp sáng mảnh ghép...</option>
                          {STAFF_BY_DEPARTMENT.map((group) => (
                            <optgroup key={group.department} label={`── ${group.department} ──`}>
                              {group.members.map((staff) => {
                                const lit = litStaffNames.has(staff.name);
                                return (
                                  <option
                                    key={staff.name}
                                    value={staff.name}
                                    disabled={lit}
                                  >
                                    {staff.name}
                                    {lit ? ' ✓ Đã thắp sáng' : ''}
                                  </option>
                                );
                              })}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Modal 1 (Image 2): 3 Envelopes */}
            {envelopesOpen && (
              <SurpriseEnvelopesModal
                litStaffNames={litStaffNames}
                onSelectStaff={(staffName) => {
                  setEnvelopesOpen(false);
                  const randomPiece = findRandomEmptyPiece();
                  setActivePieceIndex(randomPiece);
                  setPieceMessageModal({
                    pieceIndex: randomPiece,
                    msg: pickRandomPieceMessage(),
                    staffName,
                  });
                }}
                onClose={() => setEnvelopesOpen(false)}
              />
            )}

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
                    {/* Auto-Matched Staff Profile Card (Avatar + Name + Department) */}
                    {avatarUrl && (
                      <div className="cream-staff-profile">
                        <img src={avatarUrl} alt={author} className="cream-avatar-preview" />
                        <div className="cream-staff-meta">
                          <strong>{author || 'Chọn tên cán bộ bên dưới'}</strong>
                          <span>
                            {role || 'BIC Cửu Long'}
                            {activePieceIndex ? ` • Mảnh ghép #${activePieceIndex}` : ''}
                          </span>
                        </div>
                      </div>
                    )}

                    <label className="cream-field">
                      <span>Chọn tên cán bộ (Tự động gắn ảnh đại diện &amp; đơn vị)</span>
                      <select
                        value={author || ''}
                        onChange={(e) => handleSelectStaffInDropdown(e.target.value)}
                        disabled={Boolean(editingWish)}
                      >
                        <option value="">-- Chọn tên của bạn --</option>
                        {STAFF_BY_DEPARTMENT.map((group) => (
                          <optgroup key={group.department} label={`── ${group.department} ──`}>
                            {group.members.map((staff) => {
                              const alreadyLit =
                                !editingWish && litStaffNames.has(staff.name);
                              return (
                                <option
                                  key={staff.name}
                                  value={staff.name}
                                  disabled={alreadyLit}
                                >
                                  {staff.name}
                                  {alreadyLit ? ' ✓ Đã thắp sáng' : ''}
                                </option>
                              );
                            })}
                          </optgroup>
                        ))}
                      </select>
                    </label>

                    <div className="cream-two-col">
                      <label className="cream-field">
                        <span>Đơn vị công tác</span>
                        <input
                          type="text"
                          value={role}
                          readOnly
                          className="cream-readonly-input"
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

                    <div className="cream-hope-box">
                      <div className="cream-hope-head">
                        <span>☁️</span>
                        <span>BIC Cửu Long tuổi 12 – Chúng ta cùng mong...</span>
                        <em>(Sẽ hóa đám mây bay lên!)</em>
                      </div>
                      <div className="cream-hope-chips">
                        {HOPE_2027_SUGGESTIONS.map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`cream-hope-chip ${hope2027 === item ? 'active' : ''}`}
                            onClick={() => setHope2027(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        maxLength={200}
                        placeholder="Chọn gợi ý phía trên hoặc tự viết điều nhỏ bạn mong chờ năm 2027..."
                        value={hope2027}
                        onChange={(e) => setHope2027(e.target.value)}
                      />
                    </div>

                    <div className="cream-capsule-box">
                      <div className="cream-capsule-head">
                        <Hourglass size={14} />
                        <span>Cam kết cho năm 2027</span>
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

            {/* Modal 3: Read a Lit Piece's Wish — 2-Column VIP Honor Portrait Card (+ Edit / Delete for Owner) */}
            {selectedWish && (() => {
              const staffFallback = selectedWish.author
                ? STAFF_BY_NAME.get(selectedWish.author)
                : null;
              const portraitSrc = selectedWish.avatarUrl || staffFallback?.avatarUrl || '';
              return (
                <div
                  className="bic-modal-backdrop"
                  role="dialog"
                  aria-modal="true"
                  onClick={() => setSelectedWish(null)}
                >
                  <div
                    className={`bic-modal-card bic-vip-frame ${portraitSrc ? 'vip-wish-two-col' : ''}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="vip-corner vc-tl" aria-hidden="true" />
                    <span className="vip-corner vc-tr" aria-hidden="true" />
                    <span className="vip-corner vc-bl" aria-hidden="true" />
                    <span className="vip-corner vc-br" aria-hidden="true" />

                    <button
                      type="button"
                      className="bic-modal-close vip-wish-close"
                      onClick={() => setSelectedWish(null)}
                      aria-label="Đóng"
                    >
                      <X size={18} />
                    </button>

                    {portraitSrc && (
                      <div className="vip-wish-portrait-col">
                        <div className="vip-portrait-frame">
                          <img
                            src={portraitSrc}
                            alt={selectedWish.author}
                            className="vip-portrait-img"
                          />
                        </div>
                        <div className="vip-portrait-caption">
                          <strong>{selectedWish.author}</strong>
                          {selectedWish.role && <span>{selectedWish.role}</span>}
                        </div>
                      </div>
                    )}

                    <div className="vip-wish-content-col">
                      {!portraitSrc && (
                        <div className="bic-modal-head">
                          <div className="bic-card-author-head" style={{ marginBottom: 0 }}>
                            <Star size={18} />
                            <div className="selected-author-meta">
                              <strong>{selectedWish.author}</strong>
                              {selectedWish.role && (
                                <span className="bic-author-role">{selectedWish.role}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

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
                            <span>Cam Kết Cho Năm 2027</span>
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
                </div>
              );
            })()}
          </section>
        )}

        {/* ================= SCENE 5 (CẢNH 6): ĐỈNH CAO — SỐ 12 VÀNG LẤP LÁNH & LỜI CHÚC VÀNG ================= */}
        {scene === 5 && (
          <GrandFinaleScene
            onBackToMosaic={() => goToScene(4)}
            onRestart={() => goToScene(0)}
          />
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
