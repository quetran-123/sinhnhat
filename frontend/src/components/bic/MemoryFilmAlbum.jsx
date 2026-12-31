import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Flame,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { ALBUM_CHAPTERS, ALBUM_MEMORIES } from '../../utils/bicAlbumData';

function getMotifIcon(motif) {
  switch (motif) {
    case 'sunrise':
      return Sun;
    case 'compass':
      return Compass;
    case 'team':
      return Users;
    case 'heart':
      return Heart;
    case 'flame':
      return Flame;
    case 'trophy':
      return Trophy;
    case 'award':
      return Award;
    case 'travel':
      return Camera;
    case 'sport':
      return Star;
    case 'charity':
      return HeartHandshake;
    case 'chart':
      return TrendingUp;
    case 'shield':
      return ShieldCheck;
    case 'crown':
      return Award;
    default:
      return Sparkles;
  }
}

function getChapterNum(chapterId) {
  switch (chapterId) {
    case 'ch1':
      return '01';
    case 'ch2':
      return '02';
    case 'ch3':
      return '03';
    case 'ch4':
      return '04';
    case 'ch5':
      return '05';
    case 'ch6':
      return '06';
    default:
      return '12';
  }
}

/**
 * Continuous undulating 35mm cinema filmstrip (mẹ's signature wavy filmstrip,
 * sleekly proportioned so the full-bleed Time-Capsule Cinema Screen shines in the center!).
 */
function WavyFilmReel({
  items,
  direction = -1,
  phase = 0,
  speed = 40,
  paused,
  activeId,
  onSelect,
  onSpotlight,
  onHoverChange,
}) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const offsetRef = useRef(0);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const reelItems = useMemo(() => {
    if (!items.length) return [];
    let base = items;
    if (items.length > 18) {
      const step = items.length / 18;
      base = Array.from({ length: 18 }, (_, i) => items[Math.floor(i * step)]);
    }
    const out = [];
    while (out.length < 12) {
      out.push(...base);
    }
    return out;
  }, [items]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reelItems.length === 0) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    const layout = () => {
      const rect = container.getBoundingClientRect();
      const stageW = rect.width || window.innerWidth;
      const isMobile = stageW < 720;
      const cardW = isMobile ? 128 : Math.max(152, Math.min(184, stageW * 0.125));
      const stepW = cardW;
      const totalW = stepW * reelItems.length;
      const amplitude = isMobile ? 8 : 13;
      const waveCycles = isMobile ? 0.75 : 0.9;
      const k = (Math.PI * 2 * waveCycles) / stageW;

      for (let i = 0; i < reelItems.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rawX = (i * stepW + offsetRef.current) % totalW;
        if (rawX < 0) rawX += totalW;
        const x = rawX - stepW;
        const centerX = x + cardW / 2;

        const waveArg = centerX * k + phase;
        const y = Math.sin(waveArg) * amplitude;
        const dyDx = Math.cos(waveArg) * amplitude * k;
        const skewDeg = (Math.atan(dyDx) * 180) / Math.PI;

        el.style.width = `${cardW.toFixed(1)}px`;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) skewY(${skewDeg.toFixed(2)}deg)`;
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current) {
        offsetRef.current += direction * speed * dt;
      }

      layout();
      rafId = window.requestAnimationFrame(tick);
    };

    layout();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [reelItems, direction, phase, speed]);

  return (
    <div
      className="wavy-reel-lane tc-film-lane"
      ref={containerRef}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      {reelItems.map((item, idx) => {
        const Icon = getMotifIcon(item.motif);
        const [c1, c2, accent] = item.palette;
        const isSpotlighted = item.id === activeId;

        return (
          <button
            key={`${item.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            className={`wavy-film-card tc-film-card ${isSpotlighted ? 'is-spotlighted' : ''}`}
            onMouseEnter={() => onSpotlight(item)}
            onClick={() => {
              onSpotlight(item);
              onSelect(item);
            }}
            aria-label={`Xem kỷ niệm: ${item.title}`}
          >
            <div className="wavy-card-sprockets tc-sprockets" aria-hidden="true" />
            <div className="tc-film-thumb">
              {item.image ? (
                <img src={item.image} alt={item.title} className="film-card-img" loading="lazy" />
              ) : (
                <div
                  className="film-card-mockup"
                  style={{
                    background: `radial-gradient(circle at 75% 24%, ${accent}42 0%, transparent 56%), linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
                  }}
                >
                  <Icon size={17} strokeWidth={1.7} style={{ color: accent, opacity: 0.92 }} />
                </div>
              )}
              <span className="tc-thumb-year">{item.year}</span>
            </div>
            <div className="wavy-card-sprockets tc-sprockets" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

const ACT_GROUPS = [
  {
    actNum: 'HỒI I',
    title: 'Tự Hào Hành Trình Đã Qua',
    sub: '01.01.2015 — Mọi hành trình lớn đều bắt đầu từ một niềm tin.',
    chapters: ['ch1', 'ch5'],
  },
  {
    actNum: 'HỒI II',
    title: 'Trân Trọng Những Người Đồng Hành',
    sub: 'Đi qua thử thách cùng nhau, rực rỡ thanh xuân cùng nhau — Thành tựu lớn nhất sau 12 năm là chúng ta vẫn ở đây, bên cạnh nhau.',
    chapters: ['ch2', 'ch3', 'ch4'],
  },
  {
    actNum: 'HỒI III',
    title: 'Khát Vọng Chặng Đường Phía Trước',
    sub: 'Vững vàng bản lĩnh, bứt phá giới hạn, tiên phong đổi mới và chinh phục những đỉnh cao mới.',
    chapters: ['ch6'],
  },
];

/**
 * Cinematic 2027 -> 2015 Year Rewind Intro Card at the start of Scene 3!
 */
function YearRewindCard() {
  const [displayYear, setDisplayYear] = useState(2027);

  useEffect(() => {
    let rafId = 0;
    const startMs = performance.now();
    const rewindDuration = 2200; // 2.2s smooth cinematic rewind 2027 -> 2015 so every year is clearly legible

    const tick = (now) => {
      const p = Math.min(1, (now - startMs) / rewindDuration);
      const eased = 1 - (1 - p) ** 3;
      const yr = Math.round(2027 - eased * 12);
      setDisplayYear(yr);
      if (p < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="tc-act-title-card tc-rewind-card">
      <div className="tc-rewind-sunburst" aria-hidden="true" />
      <div className="tc-act-card-glow" aria-hidden="true" />
      <div className={`tc-rewind-year ${displayYear === 2015 ? 'is-landed' : ''}`}>
        {displayYear === 2015 ? '01.01.2015' : displayYear}
      </div>
      <h3 className="tc-rewind-quote">Mọi hành trình lớn đều bắt đầu từ một niềm tin.</h3>
    </div>
  );
}

/**
 * Group all 78 memories into Intro Rewind (2027->2015) + 3 Emotional Acts + 2-3 photo magazine collage slides!
 */
function buildCollageSlides(items) {
  if (!items.length) return [];

  const slides = [
    {
      id: 'intro-rewind-2015',
      type: 'intro-rewind',
      layout: 'act-card',
      actNum: 'KHỞI NGUỒN',
      actTitle: '01.01.2015 — Mọi hành trình lớn đều bắt đầu từ một niềm tin',
      photos: [],
      lead: items[0],
    },
  ];
  let trioFlip = 0;

  for (const act of ACT_GROUPS) {
    const actItems = act.chapters.flatMap((cid) => items.filter((m) => m.chapterId === cid));
    if (!actItems.length) continue;

    // 1. Insert the Emotional Act Title Card before this act's photos
    slides.push({
      id: `act-${act.actNum}`,
      type: 'act-card',
      layout: 'act-card',
      actNum: act.actNum,
      actTitle: act.title,
      actSub: act.sub,
      photos: [],
      lead: actItems[0],
    });

    // 2. Group consecutive photos with same chapterId + title into 2-3 photo magazine collages
    const runs = [];
    for (const item of actItems) {
      const key = `${item.chapterId}::${item.title}`;
      const last = runs[runs.length - 1];
      if (last && last.key === key) {
        last.list.push(item);
      } else {
        runs.push({ key, list: [item] });
      }
    }

    for (const run of runs) {
      const arr = run.list;
      let i = 0;
      while (i < arr.length) {
        const rem = arr.length - i;
        let take = 3;
        let layout = trioFlip % 2 === 0 ? 'trio-left' : 'trio-right';

        if (rem === 4) {
          take = 2;
          layout = 'duo';
        } else if (rem === 2) {
          take = 2;
          layout = 'duo';
        } else if (rem === 1) {
          take = 1;
          layout = 'solo';
        } else {
          trioFlip += 1;
        }

        let slice = arr.slice(i, i + take);

        // Smart orientation-aware collage: portrait photos NEVER get squished into short horizontal slots!
        if (slice.length === 3) {
          const portraitCount = slice.filter((p) => p.isPortrait).length;
          if (portraitCount >= 2 || slice[0].chapterId === 'ch5') {
            layout = 'trio-cols';
          } else if (portraitCount === 1) {
            const pIdx = slice.findIndex((p) => p.isPortrait);
            if (pIdx > 0) {
              const reordered = [...slice];
              const [pItem] = reordered.splice(pIdx, 1);
              reordered.unshift(pItem);
              slice = reordered;
            }
          }
        }

        slides.push({
          id: `slide-${slides.length + 1}-${slice[0].id}`,
          type: 'collage',
          layout,
          actNum: act.actNum,
          photos: slice,
          lead: slice[0],
        });
        i += take;
      }
    }
  }

  return slides;
}

export default function MemoryFilmAlbum({ onBack, onNext }) {
  const [activeChapter, setActiveChapter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [isFlashback, setIsFlashback] = useState(false);
  const [isEndingToDirector, setIsEndingToDirector] = useState(false);
  const activeSlideRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeChapter === 'all') return ALBUM_MEMORIES;
    return ALBUM_MEMORIES.filter((m) => m.chapterId === activeChapter);
  }, [activeChapter]);

  const collageSlides = useMemo(() => buildCollageSlides(filteredItems), [filteredItems]);

  useEffect(() => {
    setSlideIdx(0);
    setIsEndingToDirector(false);
  }, [activeChapter]);

  const safeSlideIdx = collageSlides.length ? slideIdx % collageSlides.length : 0;
  const activeSlide = collageSlides[safeSlideIdx] || {
    id: 'fallback',
    type: 'collage',
    layout: 'solo',
    photos: [ALBUM_MEMORIES[0]],
    lead: ALBUM_MEMORIES[0],
  };
  const spotlightItem = activeSlide.lead;

  // True Dual-Layer Crossfade: keep previous slide softly visible underneath for 750ms while new slide transitions in!
  useEffect(() => {
    const prev = activeSlideRef.current;
    if (prev && prev.id !== activeSlide.id) {
      setPrevSlide(prev);
      const t = window.setTimeout(() => {
        setPrevSlide((curr) => (curr && curr.id === prev.id ? null : curr));
      }, 750);
      activeSlideRef.current = activeSlide;
      return () => window.clearTimeout(t);
    }
    activeSlideRef.current = activeSlide;
    return undefined;
  }, [activeSlide]);

  const triggerCinematicToDirector = () => {
    if (isEndingToDirector) return;
    setIsEndingToDirector(true);
    window.setTimeout(() => {
      onNext();
    }, 650);
  };

  // Opening Flashback Montage: rapidly sweep across photo collage keyframes, then start cleanly at HỒI I!
  useEffect(() => {
    if (!isFlashback) return undefined;
    const photoSlideIndices = collageSlides
      .map((s, idx) => (s.type === 'collage' ? idx : -1))
      .filter((idx) => idx >= 0);
    if (photoSlideIndices.length <= 1) {
      setIsFlashback(false);
      return undefined;
    }

    const sweepCount = Math.min(photoSlideIndices.length, 10);
    const sweepIndices = Array.from({ length: sweepCount }, (_, k) =>
      photoSlideIndices[Math.min(photoSlideIndices.length - 1, Math.floor((k * photoSlideIndices.length) / sweepCount))]
    );

    let step = 0;
    let timerId = 0;

    setSlideIdx(sweepIndices[0]);

    const runNext = () => {
      step += 1;
      if (step >= sweepIndices.length) {
        setSlideIdx(0);
        setIsFlashback(false);
        return;
      }
      setSlideIdx(sweepIndices[step]);
      const remaining = sweepIndices.length - step;
      const delay = remaining === 1 ? 340 : remaining === 2 ? 230 : 140;
      timerId = window.setTimeout(runNext, delay);
    };

    timerId = window.setTimeout(runNext, 220);
    return () => window.clearTimeout(timerId);
  }, [isFlashback, collageSlides]);

  // Preload all 2-3 photos of the next collage slide so transitions are 100% instant!
  useEffect(() => {
    if (!collageSlides.length) return;
    const nextSlide = collageSlides[(safeSlideIdx + 1) % collageSlides.length];
    if (nextSlide?.photos) {
      nextSlide.photos.forEach((p) => {
        if (p?.image) {
          const pre = new Image();
          pre.src = p.image;
        }
      });
    }
  }, [safeSlideIdx, collageSlides]);

  // Auto-advance: 2.0s for Intro & Act Title Cards, 1.5s for Photo Collage slides; dissolves into Scene 4 at end!
  useEffect(() => {
    if (isFlashback || isEndingToDirector || hoverPaused || lightboxItem || collageSlides.length === 0) {
      return undefined;
    }
    const slideDuration =
      activeSlide.type === 'intro-rewind'
        ? 3800
        : activeSlide.type === 'act-card'
          ? 3000
          : 1500;
    const timer = window.setTimeout(() => {
      if (safeSlideIdx >= collageSlides.length - 1) {
        triggerCinematicToDirector();
      } else {
        setSlideIdx((prev) => prev + 1);
      }
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [isFlashback, isEndingToDirector, hoverPaused, lightboxItem, safeSlideIdx, collageSlides.length, activeSlide.type]);

  const { topItems, bottomItems } = useMemo(() => {
    if (filteredItems.length <= 4) {
      return {
        topItems: filteredItems,
        bottomItems: [...filteredItems].reverse(),
      };
    }
    const mid = Math.ceil(filteredItems.length / 2);
    return {
      topItems: filteredItems.slice(0, mid),
      bottomItems: filteredItems.slice(mid),
    };
  }, [filteredItems]);

  const isPaused = hoverPaused || Boolean(lightboxItem);
  const progressPct = collageSlides.length > 0 ? ((safeSlideIdx + 1) / collageSlides.length) * 100 : 100;

  const handleSpotlightItem = (item) => {
    setIsFlashback(false);
    const sIdx = collageSlides.findIndex((s) => s.photos.some((p) => p.id === item.id));
    if (sIdx !== -1) setSlideIdx(sIdx);
  };

  const stepSpotlight = (dir) => {
    setIsFlashback(false);
    if (!collageSlides.length) return;
    if (dir > 0 && safeSlideIdx >= collageSlides.length - 1) {
      triggerCinematicToDirector();
      return;
    }
    setSlideIdx((prev) => (prev + dir + collageSlides.length) % collageSlides.length);
  };

  const stepLightbox = (dir) => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((m) => m.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    const targetItem = filteredItems[nextIdx];
    setLightboxItem(targetItem);
    const sIdx = collageSlides.findIndex((s) => s.photos.some((p) => p.id === targetItem.id));
    if (sIdx !== -1) setSlideIdx(sIdx);
  };

  return (
    <section
      className={`bic-scene bic-scene-album cinema-theater-scene tc-album-scene ${isEndingToDirector ? 'is-ending-to-director' : ''}`}
      key="scene-2-album"
    >
      {/* Golden Gala Stage Projector Beams */}
      <div className="cinema-beam cinema-beam-left" aria-hidden="true" />
      <div className="cinema-beam cinema-beam-right" aria-hidden="true" />

      {/* Elegant Time-Capsule Cinema Header */}
      <div className="album-header tc-header">
        <div className="tc-title-ornament">
          <span className="tc-orn-line" />
          <h2 className="tc-main-title">Hộp Thời Gian — Album Ký Ức</h2>
          <span className="tc-orn-line" />
        </div>
      </div>

      {/* Combined Stage: Top Undulating Filmstrip + Magazine Collage Cinema Screen + Bottom Undulating Filmstrip */}
      <div className="tc-theater-stage">
        <WavyFilmReel
          key={`top-${activeChapter}`}
          items={topItems}
          direction={-1}
          phase={0}
          speed={38}
          paused={isPaused}
          activeId={spotlightItem.id}
          onSpotlight={handleSpotlightItem}
          onSelect={setLightboxItem}
          onHoverChange={setHoverPaused}
        />

        {/* Giant Editorial Magazine Collage Screen (3 Emotional Acts + 2-3 Photos per Slide) */}
        <div
          className={`tc-hero-screen tc-collage-screen tc-screen-with-bar layout-${activeSlide.layout} ${isFlashback ? 'is-flashback' : ''}`}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          aria-label={`Kỷ niệm: ${activeSlide.actTitle || spotlightItem.title}`}
        >
          {/* Dedicated 100% Bright Unobstructed Photo / Act Media Stage */}
          <div className="tc-screen-media">
            {/* Outgoing Previous Slide Layer (stays smoothly visible underneath during transition — zero dark flash!) */}
            {prevSlide && prevSlide.id !== activeSlide.id && (
              <div key={`exit-${prevSlide.id}`} className="tc-slide-layer tc-slide-exit" aria-hidden="true">
                {prevSlide.type === 'intro-rewind' ? (
                  <div className="tc-act-title-card tc-rewind-card">
                    <div className="tc-rewind-year">01.01.2015</div>
                    <h3 className="tc-rewind-quote">Mọi hành trình lớn đều bắt đầu từ một niềm tin.</h3>
                  </div>
                ) : prevSlide.type === 'act-card' ? (
                  <div className="tc-act-title-card">
                    <div className="tc-act-badge">
                      <span>✦</span>
                      <span>{prevSlide.actNum}</span>
                      <span>✦</span>
                    </div>
                    <h3 className="tc-act-heading">{prevSlide.actTitle}</h3>
                    <p className="tc-act-sub">{prevSlide.actSub}</p>
                  </div>
                ) : (
                  <div className={`tc-collage-grid layout-${prevSlide.layout}`}>
                    {prevSlide.photos.map((photo, tileIdx) => (
                      <div
                        key={photo.id}
                        className={`tc-collage-tile tile-${tileIdx} ${photo.preserveFull ? 'tile-contain' : ''}`}
                      >
                        <img src={photo.image} alt="" className="tc-collage-img" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Active Incoming Slide Layer with 5 Signature Cinema Transitions */}
            <div
              key={`enter-${activeSlide.id}`}
              className={`tc-slide-layer tc-slide-enter tc-cine-fx-${safeSlideIdx % 5}`}
            >
              {activeSlide.type === 'intro-rewind' ? (
                <YearRewindCard />
              ) : activeSlide.type === 'act-card' ? (
                <div className="tc-act-title-card">
                  <div className="tc-act-card-glow" aria-hidden="true" />
                  <div className="tc-act-badge">
                    <span>✦</span>
                    <span>{activeSlide.actNum}</span>
                    <span>✦</span>
                  </div>
                  <h3 className="tc-act-heading">{activeSlide.actTitle}</h3>
                  <p className="tc-act-sub">{activeSlide.actSub}</p>
                </div>
              ) : (
                <div className={`tc-collage-grid layout-${activeSlide.layout}`}>
                  {activeSlide.photos.map((photo, tileIdx) => (
                    <button
                      key={photo.id}
                      type="button"
                      className={`tc-collage-tile tile-${tileIdx} ${photo.preserveFull ? 'tile-contain' : ''}`}
                      onClick={() => setLightboxItem(photo)}
                      aria-label={`Phóng to ảnh: ${photo.title}`}
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className={`tc-collage-img ${photo.preserveFull ? '' : `tc-kenburns-${tileIdx % 3}`}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Luxury Gala Frame Ornaments: 4 Art-Deco Gold Corner Brackets */}
            <span className="tc-frame-corner fc-tl" aria-hidden="true" />
            <span className="tc-frame-corner fc-tr" aria-hidden="true" />
            <span className="tc-frame-corner fc-bl" aria-hidden="true" />
            <span className="tc-frame-corner fc-br" aria-hidden="true" />

            {/* Subtle Golden Light-Leak Sweep on each slide change */}
            {!isFlashback && (
              <div key={`sweep-${activeSlide.id}`} className="tc-golden-sweep" aria-hidden="true" />
            )}
          </div>

          {/* Dedicated Cinema Subtitle & Controls Bar Below Photos (Zero Photo Overlap!) */}
          <div className="tc-cinema-caption-bar">
            <div key={`ov-${activeSlide.id}`} className="tc-caption-bar-text tc-overlay-enter">
              {activeSlide.type === 'collage' && (
                <>
                  <h3 className="tc-bar-title">{spotlightItem.title}</h3>
                  <p className="tc-bar-caption">{spotlightItem.caption}</p>
                </>
              )}
            </div>

            <div className="tc-hero-controls tc-bar-controls" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="spotlight-step-btn"
                onClick={() => stepSpotlight(-1)}
                aria-label="Khung trước"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="tc-hero-counter">
                {safeSlideIdx + 1} / {collageSlides.length}
              </span>
              <button
                type="button"
                className="spotlight-step-btn"
                onClick={() => stepSpotlight(1)}
                aria-label="Khung tiếp theo"
              >
                <ChevronRight size={15} />
              </button>
              <button
                type="button"
                className="spotlight-step-btn"
                onClick={() => setLightboxItem(spotlightItem)}
                aria-label="Xem toàn màn hình"
              >
                <Expand size={13} />
              </button>
            </div>
          </div>

          {/* Golden Cinema Progress Bar along the exact bottom edge */}
          <div className="tc-hero-progress-track" aria-hidden="true">
            <div className="tc-hero-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <WavyFilmReel
          key={`bot-${activeChapter}`}
          items={bottomItems}
          direction={1}
          phase={0.55}
          speed={35}
          paused={isPaused}
          activeId={spotlightItem.id}
          onSpotlight={handleSpotlightItem}
          onSelect={setLightboxItem}
          onHoverChange={setHoverPaused}
        />
      </div>

      <div className="album-footer-bar tc-footer-minimal">
        <button type="button" className="bic-btn-ghost-dark" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Quay lại</span>
        </button>

        <span className="album-hint-text">
          Thanh xuân của chúng ta mang tên BIC Cửu Long ✨
        </span>

        <span className="tc-footer-spacer" aria-hidden="true" />
      </div>

      {/* Cinema Lightbox Modal */}
      {lightboxItem && (
        <div
          className="bic-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div className="album-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="envelope-modal-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Đóng"
            >
              <X size={18} />
            </button>

            <div className="album-lightbox-media">
              {lightboxItem.image ? (
                <img src={lightboxItem.image} alt={lightboxItem.title} />
              ) : (
                <div
                  className="album-lightbox-mockup"
                  style={{
                    background: `radial-gradient(circle at 75% 24%, ${lightboxItem.palette[2]}44 0%, transparent 56%), linear-gradient(145deg, ${lightboxItem.palette[0]} 0%, ${lightboxItem.palette[1]} 100%)`,
                  }}
                >
                  {(() => {
                    const Icon = getMotifIcon(lightboxItem.motif);
                    return (
                      <div
                        className="lightbox-mockup-icon"
                        style={{
                          borderColor: `${lightboxItem.palette[2]}aa`,
                          color: lightboxItem.palette[2],
                        }}
                      >
                        <Icon size={40} strokeWidth={1.6} />
                      </div>
                    );
                  })()}
                  <span className="lightbox-sample-note">
                    Khung ảnh mẫu — Sẵn sàng thay bằng hình thật của BIC Cửu Long
                  </span>
                </div>
              )}
              <span className="lightbox-frame-code">{lightboxItem.frameCode}</span>
            </div>

            <div className="album-lightbox-body">
              <div className="lightbox-tags">
                <span className="lightbox-chapter-tag">{lightboxItem.chapterLabel}</span>
                <span className="lightbox-year-tag">{lightboxItem.year}</span>
              </div>
              <h3 className="lightbox-title">{lightboxItem.title}</h3>
              <p className="lightbox-caption">“{lightboxItem.caption}”</p>

              <div className="lightbox-nav">
                <button
                  type="button"
                  className="bic-btn-ghost-dark"
                  onClick={() => stepLightbox(-1)}
                >
                  <ChevronLeft size={16} />
                  <span>Khung trước</span>
                </button>
                <button
                  type="button"
                  className="bic-btn-ghost-dark"
                  onClick={() => stepLightbox(1)}
                >
                  <span>Khung tiếp</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
