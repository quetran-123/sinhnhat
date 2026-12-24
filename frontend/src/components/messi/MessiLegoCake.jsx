import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Wind } from 'lucide-react';
import { playBlowSound, playSuccessChime } from '../../utils/birthdayAudio';

const INITIAL_CANDLES = [true, true, true, true, true];

export default function MessiLegoCake({ onAllBlownOut }) {
  const [litCandles, setLitCandles] = useState(INITIAL_CANDLES);
  const [celebrated, setCelebrated] = useState(false);

  const remaining = litCandles.filter(Boolean).length;
  const allOut = remaining === 0;

  const triggerCelebration = () => {
    setCelebrated(true);
    if (onAllBlownOut) onAllBlownOut();
    playSuccessChime();
    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f97316', '#a855f7'],
    });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 60, origin: { x: 0.1, y: 0.6 } });
      confetti({ particleCount: 55, angle: 120, spread: 60, origin: { x: 0.9, y: 0.6 } });
    }, 250);
  };

  const blowCandle = (idx) => {
    if (!litCandles[idx]) return;
    playBlowSound();
    const next = litCandles.map((lit, i) => (i === idx ? false : lit));
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      triggerCelebration();
    }
  };

  const blowAll = () => {
    if (allOut) return;
    playBlowSound();
    setLitCandles([false, false, false, false, false]);
    triggerCelebration();
  };

  const relightAll = () => {
    setLitCandles(INITIAL_CANDLES);
    setCelebrated(false);
  };

  return (
    <section className="messi-card-panel lego-cake-panel">
      <div className="lego-cake-prompt">
        {allOut ? (
          <span className="lego-cake-done">
            🎉 Hoan hô bé Messi! Đã thổi tắt hết 5 ngọn nến tuổi 5 rồi nè!! 🚀🎂
          </span>
        ) : (
          <span>
            Messi bấm vào từng ngọn nến trên <strong>bánh kem LEGO</strong> để thổi tắt nha! (Còn{' '}
            <strong>{remaining}</strong> ngọn nến 🕯️)
          </span>
        )}
      </div>

      <div className="lego-cake-stage">
        <div className="lego-cake-stack">
          <div className="candles-row">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                className={`candle-btn ${isLit ? 'lit' : 'out'}`}
                onClick={() => blowCandle(idx)}
                aria-label={`Thổi ngọn nến số ${idx + 1}`}
              >
                <span className="flame-area">
                  {isLit ? (
                    <span className="flame">
                      <span className="flame-inner" />
                    </span>
                  ) : (
                    <span className="smoke-puff" />
                  )}
                </span>
                <span className="wick" />
                <span className={`candle-body candle-color-${idx % 3}`} />
              </button>
            ))}
          </div>

          <div className="lego-tier tier-red">
            <div className="lego-studs-row studs-4">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="lego-tier-age">5</div>
          </div>

          <div className="lego-tier tier-yellow">
            <div className="lego-studs-row studs-6">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="lego-tier-label">MESSI</div>
          </div>

          <div className="lego-tier tier-blue">
            <div className="lego-studs-row studs-8">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="lego-tier-stars">⭐ 🪐 🚀 🧱 ⭐</div>
          </div>

          <div className="lego-baseplate" />
        </div>
      </div>

      <div className="cake-controls">
        {!allOut ? (
          <button type="button" className="btn-lego-blow" onClick={blowAll}>
            <Wind size={18} />
            <span>Thổi tất cả 5 ngọn nến!</span>
          </button>
        ) : (
          <button type="button" className="btn-lego-relight" onClick={relightAll}>
            <RotateCcw size={16} />
            <span>Thắp lại 5 ngọn nến</span>
          </button>
        )}
        {celebrated && (
          <span className="wish-nudge">
            <Flame size={15} />
            Kéo xuống khám phá Hệ Mặt Trời &amp; đọc lời chúc từ Dì Trân nha Messi!
          </span>
        )}
      </div>
    </section>
  );
}
