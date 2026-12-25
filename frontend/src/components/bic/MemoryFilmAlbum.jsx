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

/**
 * Continuous undulating 35mm cinema filmstrip (kept exactly as mom loved:
 * seamless skewY sine-wave frames with zero railroad track!).
 */
function WavyFilmReel({
  items,
  direction = -1,
  phase = 0,
  speed = 42,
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
    const out = [];
    while (out.length < 11) {
      out.push(...items);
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
      const cardW = isMobile ? 142 : Math.max(168, Math.min(206, stageW * 0.14));
      const stepW = cardW;
      const totalW = stepW * reelItems.length;
      const amplitude = isMobile ? 10 : 18;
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
      className="wavy-reel-lane cinema-lane"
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
            className={`wavy-film-card cinema-film-card ${isSpotlighted ? 'is-spotlighted' : ''}`}
            onMouseEnter={() => onSpotlight(item)}
            onClick={() => {
              onSpotlight(item);
              onSelect(item);
            }}
            aria-label={`Xem kỷ niệm: ${item.title}`}
          >
            <div className="wavy-card-sprockets" aria-hidden="true" />
            <div className="wavy-card-body cinema-card-body">
              <div className="film-card-frame">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="film-card-img" loading="lazy" />
                ) : (
                  <div
                    className="film-card-mockup"
                    style={{
                      background: `radial-gradient(circle at 75% 24%, ${accent}38 0%, transparent 52%), linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`,
                    }}
                  >
                    <div
                      className="mockup-icon-badge sm"
                      style={{ borderColor: `${accent}99`, color: accent }}
                    >
                      <Icon size={17} strokeWidth={1.8} />
                    </div>
                    <span className="mockup-sample-pill">Ảnh mẫu</span>
                  </div>
                )}
                <span className="film-year-chip">{item.year}</span>
              </div>

              <div className="film-card-meta">
                <h3 className="film-card-title">{item.title}</h3>
              </div>
            </div>
            <div className="wavy-card-sprockets" aria-hidden="true" />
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

  const filteredItems = useMemo(() => {
    if (activeChapter === 'all') return ALBUM_MEMORIES;
    return ALBUM_MEMORIES.filter((m) => m.chapterId === activeChapter);
  }, [activeChapter]);

  // Reset spotlight index when switching chapters
  useEffect(() => {
    setSpotlightIdx(0);
  }, [activeChapter]);

  const spotlightItem = filteredItems[spotlightIdx % filteredItems.length] || ALBUM_MEMORIES[0];

  // Opening Flashback Montage: on entering Album Ký Ức, rapidly flip through all memories once, then settle into slow showcase!
  useEffect(() => {
    if (!isFlashback) return undefined;
    const total = filteredItems.length;
    if (total <= 1) {
      setIsFlashback(false);
      return undefined;
    }

    let step = 0;
    let timerId = 0;

    const runNext = () => {
      step += 1;
      if (step >= total) {
        setSpotlightIdx(0);
        setIsFlashback(false);
        return;
      }
      setSpotlightIdx(step);
      // Brisk cinema reel speed (145ms), easing gently on the last 3 frames before landing on #1
      const remaining = total - step;
      const delay = remaining === 1 ? 380 : remaining === 2 ? 270 : remaining === 3 ? 210 : 145;
      timerId = window.setTimeout(runNext, delay);
    };

    timerId = window.setTimeout(runNext, 260);
    return () => window.clearTimeout(timerId);
  }, [isFlashback, filteredItems.length]);

  // Auto-advance the center cinema spotlight slowly every 4.5s once flashback finishes
  useEffect(() => {
    if (isFlashback || hoverPaused || lightboxItem || filteredItems.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % filteredItems.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isFlashback, hoverPaused, lightboxItem, filteredItems.length]);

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

  const handleSpotlightItem = (item) => {
    setIsFlashback(false);
    const idx = filteredItems.findIndex((m) => m.id === item.id);
    if (idx !== -1) setSpotlightIdx(idx);
  };

  const stepSpotlight = (dir) => {
    setIsFlashback(false);
    if (!filteredItems.length) return;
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
    <section className="bic-scene bic-scene-album cinema-theater-scene" key="scene-2-album">
      {/* Golden Gala Stage Projector Beams */}
      <div className="cinema-beam cinema-beam-left" aria-hidden="true" />
      <div className="cinema-beam cinema-beam-right" aria-hidden="true" />

      <div className="album-header">
        <div className="album-eyebrow">
          <span>✦</span>
          <span>RẠP CHIẾU THANH XUÂN • ALBUM KÝ ỨC</span>
          <span>✦</span>
        </div>
        <h2 className="album-heading">Thanh xuân của chúng ta mang tên BIC Cửu Long</h2>

        <div className="album-chapter-pills" role="tablist" aria-label="Chương ký ức">
          {ALBUM_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={activeChapter === ch.id}
              className={`album-pill ${activeChapter === ch.id ? 'active' : ''}`}
              onClick={() => {
                setIsFlashback(false);
                setActiveChapter(ch.id);
              }}
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theater Stage: Top Wavy Filmstrip + Center Cinema Spotlight Screen + Bottom Wavy Filmstrip */}
      <div className="cinema-theater-stage">
        <WavyFilmReel
          key={`top-${activeChapter}`}
          items={topItems}
          direction={-1}
          phase={0}
          speed={40}
          paused={isPaused}
          activeId={spotlightItem.id}
          onSpotlight={handleSpotlightItem}
          onSelect={setLightboxItem}
          onHoverChange={setHoverPaused}
        />

        {/* Center Cinema Spotlight Projection Screen */}
        <div
          className={`cinema-spotlight-screen ${isFlashback ? 'is-flashback' : ''}`}
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        >
          <span className="vip-corner vc-tl" aria-hidden="true" />
          <span className="vip-corner vc-tr" aria-hidden="true" />
          <span className="vip-corner vc-bl" aria-hidden="true" />
          <span className="vip-corner vc-br" aria-hidden="true" />

          <button
            type="button"
            className="spotlight-media-box"
            onClick={() => setLightboxItem(spotlightItem)}
            aria-label={`Phóng to kỷ niệm: ${spotlightItem.title}`}
          >
            {spotlightItem.image ? (
              <img src={spotlightItem.image} alt={spotlightItem.title} />
            ) : (
              <div
                className="spotlight-mockup"
                style={{
                  background: `radial-gradient(circle at 75% 24%, ${spotlightItem.palette[2]}46 0%, transparent 56%), linear-gradient(145deg, ${spotlightItem.palette[0]} 0%, ${spotlightItem.palette[1]} 100%)`,
                }}
              >
                <div
                  className="spotlight-mockup-icon"
                  style={{
                    borderColor: `${spotlightItem.palette[2]}aa`,
                    color: spotlightItem.palette[2],
                  }}
                >
                  <SpotlightIcon size={28} strokeWidth={1.7} />
                </div>
                <span className="mockup-sample-pill">Khung chiếu mẫu</span>
              </div>
            )}
            <span className="spotlight-live-tag">
              <span className="live-dot" />
              <span>{spotlightItem.frameCode}</span>
            </span>
            <span className="spotlight-expand-hint" aria-hidden="true">
              <Expand size={13} />
            </span>
          </button>

          <div className="spotlight-story" key={spotlightItem.id}>
            <div className="spotlight-story-top">
              <span className="lightbox-chapter-tag">{spotlightItem.chapterLabel}</span>
              <span className="lightbox-year-tag">{spotlightItem.year}</span>
            </div>
            <h3 className="spotlight-story-title">{spotlightItem.title}</h3>
            <p className="spotlight-story-caption">“{spotlightItem.caption}”</p>
            <div className="spotlight-story-controls">
              <button
                type="button"
                className="spotlight-step-btn"
                onClick={() => stepSpotlight(-1)}
                aria-label="Kỷ niệm trước"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="spotlight-counter">
                {(spotlightIdx % filteredItems.length) + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                className="spotlight-step-btn"
                onClick={() => stepSpotlight(1)}
                aria-label="Kỷ niệm tiếp theo"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <WavyFilmReel
          key={`bot-${activeChapter}`}
          items={bottomItems}
          direction={1}
          phase={0.55}
          speed={36}
          paused={isPaused}
          activeId={spotlightItem.id}
          onSpotlight={handleSpotlightItem}
          onSelect={setLightboxItem}
          onHoverChange={setHoverPaused}
        />
      </div>

      <div className="album-footer-bar">
        <button type="button" className="bic-btn-ghost-dark" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Quay lại</span>
        </button>

        <span className="album-hint-text">Chạm khung phim bất kỳ để chiếu lớn ✨</span>

        <button type="button" className="bic-btn-gold" onClick={onNext}>
          <span>Lời nhắn từ Giám đốc</span>
          <ChevronRight size={18} />
        </button>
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
