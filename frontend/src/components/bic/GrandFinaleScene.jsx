import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft } from 'lucide-react';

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

export default function GrandFinaleScene({ onBackToMosaic }) {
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
    <section className="bic-scene bic-scene-finale finale-editorial-scene" key="scene-5-finale">
      <div className="finale-editorial-grid">
        {/* Left: Clean Spacer on Desktop for Full-Viewport Seamless 3D Gold "12"; Compact Golden "12" on Mobile */}
        <div className="finale-3d-12-col" aria-label="12 Năm BIC Cửu Long">
          <div className="finale-mobile-12">12</div>
        </div>

        {/* Right: Poetic 12th Anniversary Tribute Copy + Back Button Only */}
        <div className="finale-copy-col">
          <div className="finale-editorial-eyebrow">
            01.01.2015 – 01.01.2027 &nbsp;•&nbsp; TRÒN 12 NĂM RỰC RỠ
          </div>

          <h2 className="finale-editorial-heading">
            <span className="feh-line-top">12 Năm – Cảm Ơn</span>
            <span className="feh-line-script">Những Năm Tháng Chúng Mình</span>
          </h2>

          <p className="finale-editorial-para">
            12 năm, một hành trình có những nỗ lực, khó khăn, thành công và biết bao kỷ niệm đáng
            nhớ. Thật trân quý khi chúng ta được gặp nhau, cùng nhau làm việc, cùng nhau trưởng
            thành và trở thành một phần thanh xuân của nhau.
          </p>

          <p className="finale-editorial-para">
            Bước sang tuổi mới, mong rằng chúng ta sẽ hiểu nhau hơn, sẻ chia nhiều hơn, làm việc
            trách nhiệm hơn và cùng xây dựng một{' '}
            <strong className="finale-brand-gold">BIC Cửu Long</strong> ngày càng phát triển, để mỗi
            người đều cảm thấy vui vẻ, hạnh phúc và tự hào khi là một phần của tập thể này.
          </p>

          <blockquote className="finale-editorial-quote">
            “Cảm ơn những năm tháng đã qua, trân trọng những người đang đồng hành và cùng nhau viết
            tiếp những tháng năm đẹp phía trước”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
