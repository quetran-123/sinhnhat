import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, RotateCcw } from 'lucide-react';

const FINALE_COLORS = ['#F5C86B', '#FFE599', '#FFC20E', '#7EF9EC', '#00A896', '#FFFFFF'];

function launchFinaleBurst() {
  confetti({
    particleCount: 95,
    spread: 105,
    startVelocity: 38,
    origin: { x: 0.5, y: 0.45 },
    colors: FINALE_COLORS,
  });
  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 68,
      origin: { x: 0.08, y: 0.62 },
      colors: FINALE_COLORS,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 68,
      origin: { x: 0.92, y: 0.62 },
      colors: FINALE_COLORS,
    });
  }, 320);
}

export default function GrandFinaleScene({ onBackToMosaic, onRestart }) {
  useEffect(() => {
    launchFinaleBurst();
    const t1 = window.setTimeout(() => launchFinaleBurst(), 1400);
    const interval = window.setInterval(() => {
      const sideX = Math.random() > 0.5 ? 0.16 + Math.random() * 0.16 : 0.68 + Math.random() * 0.16;
      confetti({
        particleCount: 42,
        spread: 360,
        startVelocity: 24,
        ticks: 80,
        gravity: 0.6,
        origin: { x: sideX, y: 0.22 + Math.random() * 0.28 },
        colors: FINALE_COLORS,
      });
    }, 2200);

    return () => {
      window.clearTimeout(t1);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section className="bic-scene bic-scene-finale" key="scene-5-finale">
      {/* Rotating Golden Sunburst Halo Behind the Grand "12" */}
      <div className="finale-sunburst" aria-hidden="true" />

      <div className="finale-center-stage">
        <div className="finale-eyebrow">
          <span>✦</span>
          <span>01.01.2015 — 01.01.2027 • TRÒN 12 NĂM RỰC RỠ</span>
          <span>✦</span>
        </div>

        {/* Radiant Shimmering Metallic-Gold "12" */}
        <div className="finale-gold-12-wrap" aria-label="12 Năm BIC Cửu Long">
          <span className="finale-spark sp-1" aria-hidden="true">✦</span>
          <span className="finale-spark sp-2" aria-hidden="true">✦</span>
          <span className="finale-spark sp-3" aria-hidden="true">✦</span>
          <span className="finale-spark sp-4" aria-hidden="true">✦</span>
          <div className="finale-gold-12">12</div>
          <div className="finale-gold-12-sub">NĂM VỮNG BƯỚC — TỎA SÁNG VƯƠN XA</div>
        </div>

        {/* Meaningful Collective Birthday Blessing */}
        <div className="finale-blessing-card">
          <h2 className="finale-blessing-title">
            12 Năm – Cảm Ơn Những Năm Tháng Chúng Mình
          </h2>
          <p className="finale-blessing-text">
            Mười hai năm – một hành trình được viết nên bằng niềm tin, sự tận tâm và những trái tim
            cùng chung nhịp đập. Thật trân quý khi chúng ta được gặp nhau, cùng nhau trưởng thành và
            trở thành một phần thanh xuân của nhau.
          </p>
          <p className="finale-blessing-text">
            Chúc <strong>BIC Cửu Long</strong> tuổi mới vững vàng bản lĩnh, bứt phá giới hạn, tiên
            phong đổi mới và chinh phục những đỉnh cao mới.
          </p>
          <p className="finale-blessing-quote">
            “Cảm ơn vì giữa muôn vàn hành trình, chúng ta đã chọn đồng hành cùng nhau.”
          </p>

          <div className="finale-pillars-row">
            <span>✦ Vững Bản Lĩnh</span>
            <span>✦ Trọn Niềm Tin</span>
            <span>✦ Bứt Phá 2027</span>
            <span>✦ Tỏa Sáng Vươn Xa</span>
          </div>
        </div>
      </div>

      <div className="finale-footer-bar">
        <button type="button" className="bic-btn-ghost-dark" onClick={onBackToMosaic}>
          <ChevronLeft size={16} />
          <span>Xem lại các mảnh ghép</span>
        </button>

        <button type="button" className="bic-btn-ghost-dark" onClick={onRestart}>
          <RotateCcw size={15} />
          <span>Khai Lễ</span>
        </button>
      </div>
    </section>
  );
}
