import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Wind, RotateCcw } from 'lucide-react';
import { playBlowSound, playSuccessChime } from '../utils/birthdayAudio';

const INITIAL_CANDLES = [true, true, true, true, true];

export default function BirthdayCake({ onAllBlownOut }) {
  const [litCandles, setLitCandles] = useState(INITIAL_CANDLES);
  const [celebrated, setCelebrated] = useState(false);

  const remaining = litCandles.filter(Boolean).length;
  const allOut = remaining === 0;

  const triggerAllOutCelebration = () => {
    setCelebrated(true);
    if (onAllBlownOut) {
      onAllBlownOut();
    }
    playSuccessChime();
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#f59e0b', '#ec4899', '#38bdf8', '#a855f7', '#34d399'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.6 },
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.6 },
      });
    }, 260);
  };

  const blowCandle = (index) => {
    if (!litCandles[index]) return;
    playBlowSound();
    const next = litCandles.map((lit, i) => (i === index ? false : lit));
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      triggerAllOutCelebration();
    }
  };

  const blowAll = () => {
    if (allOut) return;
    playBlowSound();
    setLitCandles([false, false, false, false, false]);
    triggerAllOutCelebration();
  };

  const relightAll = () => {
    setLitCandles(INITIAL_CANDLES);
    setCelebrated(false);
  };

  return (
    <section className="cake-section">
      <div className="cake-prompt">
        {allOut ? (
          <span className="cake-done-text">
            🎉 Đã thổi tắt hết nến! Chúc mọi điều ước tuổi 25 của anh Diệp đều thành sự thật!
          </span>
        ) : (
          <span>
            Bấm vào từng ngọn nến để thổi tắt nha anh! (Còn <strong>{remaining}</strong> ngọn nến 🕯️)
          </span>
        )}
      </div>

      <div className="cake-stage">
        <div className="cake-wrapper">
          <div className="candles-row">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                className={`candle-btn ${isLit ? 'lit' : 'out'}`}
                onClick={() => blowCandle(idx)}
                aria-label={`Thổi ngọn nến số ${idx + 1}`}
                title={isLit ? 'Bấm để thổi tắt nến' : 'Nến đã tắt'}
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

          <div className="cake-tier-top">
            <div className="cake-drip-row">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="cake-age-badge">25</div>
          </div>

          <div className="cake-tier-bottom">
            <div className="cake-drip-row bottom-drips">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="cake-sprinkles" aria-hidden="true">
              <i className="sp s1" />
              <i className="sp s2" />
              <i className="sp s3" />
              <i className="sp s4" />
              <i className="sp s5" />
              <i className="sp s6" />
              <i className="sp s7" />
            </div>
          </div>

          <div className="cake-plate" />
        </div>
      </div>

      <div className="cake-controls">
        {!allOut ? (
          <button type="button" className="btn-soft" onClick={blowAll}>
            <Wind size={16} />
            <span>Thổi tất cả nến</span>
          </button>
        ) : (
          <button type="button" className="btn-soft" onClick={relightAll}>
            <RotateCcw size={16} />
            <span>Thắp lại nến</span>
          </button>
        )}
        {celebrated && (
          <span className="wish-nudge">
            <Flame size={15} />
            Kéo xuống dưới để ghi lại điều ước tuổi 25 nha anh!
          </span>
        )}
      </div>
    </section>
  );
}
