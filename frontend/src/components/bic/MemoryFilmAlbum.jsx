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

export default function MemoryFilmAlbum({ onBack, onNext }) {
  const [activeChapter, setActiveChapter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [isFlashback, setIsFlashback] = useState(true);
  const [isEndingToDirector, setIsEndingToDirector] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeChapter === 'all') return ALBUM_MEMORIES;
    return ALBUM_MEMORIES.filter((m) => m.chapterId === activeChapter);
  }, [activeChapter]);

  useEffect(() => {
    setSpotlightIdx(0);
    setIsEndingToDirector(false);
  }, [activeChapter]);

  const safeIdx = filteredItems.length ? spotlightIdx % filteredItems.length : 0;
  const spotlightItem = filteredItems[safeIdx] || ALBUM_MEMORIES[0];

  const triggerCinematicToDirector = () => {
    if (isEndingToDirector) return;
    setIsEndingToDirector(true);
    window.setTimeout(() => {
      onNext();
    }, 650);
  };

  // Opening Flashback Montage: rapidly sweep through up to 14 keyframe memories across chapters once, then settle into slow showcase!
  useEffect(() => {
    if (!isFlashback) return undefined;
    const total = filteredItems.length;
    if (total <= 1) {
      setIsFlashback(false);
      return undefined;
    }

    const sweepCount = Math.min(total, 14);
    const sweepIndices = Array.from({ length: sweepCount }, (_, k) =>
      Math.min(total - 1, Math.floor((k * total) / sweepCount))
    );

    let step = 0;
    let timerId = 0;

    const runNext = () => {
      step += 1;
      if (step >= sweepIndices.length) {
        setSpotlightIdx(0);
        setIsFlashback(false);
        return;
      }
      setSpotlightIdx(sweepIndices[step]);
      const remaining = sweepIndices.length - step;
      const delay = remaining === 1 ? 360 : remaining === 2 ? 250 : remaining === 3 ? 195 : 135;
      timerId = window.setTimeout(runNext, delay);
    };

    timerId = window.setTimeout(runNext, 240);
    return () => window.clearTimeout(timerId);
  }, [isFlashback, filteredItems.length]);

  // Preload next photo so every 1.5s cinematic transition is 100% instant with zero flicker!
  useEffect(() => {
    if (!filteredItems.length) return;
    const nextIdx = (safeIdx + 1) % filteredItems.length;
    const nextItem = filteredItems[nextIdx];
    if (nextItem?.image) {
      const pre = new Image();
      pre.src = nextItem.image;
    }
  }, [safeIdx, filteredItems]);

  // Slow cinema auto-advance (1.5s per slide); after the final slide, smoothly dissolve into Ban Giám đốc's letter!
  useEffect(() => {
    if (isFlashback || isEndingToDirector || hoverPaused || lightboxItem || filteredItems.length === 0) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      if (safeIdx >= filteredItems.length - 1) {
        triggerCinematicToDirector();
      } else {
        setSpotlightIdx((prev) => prev + 1);
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [isFlashback, isEndingToDirector, hoverPaused, lightboxItem, safeIdx, filteredItems.length]);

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
  const progressPct = filteredItems.length > 0 ? ((safeIdx + 1) / filteredItems.length) * 100 : 100;

  const handleSpotlightItem = (item) => {
    setIsFlashback(false);
    const idx = filteredItems.findIndex((m) => m.id === item.id);
    if (idx !== -1) setSpotlightIdx(idx);
  };

  const stepSpotlight = (dir) => {
    setIsFlashback(false);
    if (!filteredItems.length) return;
    if (dir > 0 && safeIdx >= filteredItems.length - 1) {
      triggerCinematicToDirector();
      return;
    }
    setSpotlightIdx((prev) => (prev + dir + filteredItems.length) % filteredItems.length);
  };

  const stepLightbox = (dir) => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((m) => m.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
    setSpotlightIdx(nextIdx);
  };

  const SpotlightIcon = getMotifIcon(spotlightItem.motif);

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

      {/* Combined Stage: Top Undulating Filmstrip + Giant Full-Bleed Time-Capsule Cinema Screen + Bottom Undulating Filmstrip */}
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

        {/* Giant Full-Bleed Editorial "Hộp Thời Gian" Cinema Screen */}
        <div
          className={`tc-hero-screen ${isFlashback ? 'is-flashback' : ''}`}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onClick={() => setLightboxItem(spotlightItem)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightboxItem(spotlightItem);
            }
          }}
          aria-label={`Phóng to kỷ niệm: ${spotlightItem.title}`}
        >
          {/* 100% Uncropped Full-Frame Photo with Cinematic Transitions (4 rotating styles + golden light sweep) */}
          {spotlightItem.image ? (
            <img
              key={spotlightItem.id}
              src={spotlightItem.image}
              alt={spotlightItem.title}
              className={`tc-hero-bg-img ${!isFlashback ? `tc-fx-${safeIdx % 4}` : 'tc-fx-flash'}`}
            />
          ) : (
            <div
              className="tc-hero-bg-mockup"
              style={{
                background: `radial-gradient(circle at 76% 42%, ${spotlightItem.palette[2]}52 0%, transparent 50%), radial-gradient(circle at 55% 88%, ${spotlightItem.palette[1]}88 0%, transparent 56%), linear-gradient(125deg, ${spotlightItem.palette[0]} 0%, ${spotlightItem.palette[1]} 58%, #042b2d 100%)`,
              }}
            >
              {/* Atmospheric cinema crest watermark on right side for mockup slides */}
              <div className="tc-mockup-art" aria-hidden="true">
                <div className="tc-art-halo" />
                <div
                  className="tc-art-icon"
                  style={{ borderColor: `${spotlightItem.palette[2]}aa`, color: spotlightItem.palette[2] }}
                >
                  <SpotlightIcon size={44} strokeWidth={1.5} />
                </div>
                <span className="tc-art-note">Ảnh minh họa • Sẵn sàng thay hình thật</span>
              </div>
            </div>
          )}

          {/* Subtle Golden Light-Leak Sweep on each photo change */}
          {!isFlashback && (
            <div key={`sweep-${spotlightItem.id}`} className="tc-golden-sweep" aria-hidden="true" />
          )}

          {/* Left-to-Right Cinema Gradient Scrim so text pops cleanly over any photo */}
          <div className="tc-hero-scrim" aria-hidden="true" />

          {/* Editorial Overlay Content (Matches Reference Image 1) */}
          <div
            key={`ov-${spotlightItem.chapterId}-${spotlightItem.title}`}
            className="tc-hero-overlay tc-overlay-enter"
          >
            <div className="tc-hero-eyebrow">
              <span>{getChapterNum(spotlightItem.chapterId)}</span>
              <span className="tc-slash">/</span>
              <span>{spotlightItem.chapterLabel}</span>
            </div>

            <h3 className="tc-hero-title">{spotlightItem.title}</h3>
            <p className="tc-hero-caption">{spotlightItem.caption}</p>
          </div>

          {/* Subtle Expand Icon + Slide Counter & Prev/Next inside bottom-right */}
          <div className="tc-hero-controls" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="spotlight-step-btn"
              onClick={() => stepSpotlight(-1)}
              aria-label="Kỷ niệm trước"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="tc-hero-counter">
              {safeIdx + 1} / {filteredItems.length}
            </span>
            <button
              type="button"
              className="spotlight-step-btn"
              onClick={() => stepSpotlight(1)}
              aria-label="Kỷ niệm tiếp theo"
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
