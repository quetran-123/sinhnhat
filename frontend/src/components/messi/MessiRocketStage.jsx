import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Rocket, Sparkles } from 'lucide-react';
import { playSuccessChime, startBirthdayMusic } from '../../utils/birthdayAudio';
import messiPhoto from '../../public/1798080589968_2304354888031521976_6333325619817519782_2c0546aa01e79ac3e0b3d882897800fd.jpg';

export default function MessiRocketStage({ onLaunchComplete }) {
  const [countdown, setCountdown] = useState(null); // null | 3 | 2 | 1 | 'GO'

  const handleLaunch = () => {
    if (countdown !== null) return;
    startBirthdayMusic();
    setCountdown(3);
    playSuccessChime();

    setTimeout(() => {
      setCountdown(2);
      playSuccessChime();
    }, 650);

    setTimeout(() => {
      setCountdown(1);
      playSuccessChime();
    }, 1300);

    setTimeout(() => {
      setCountdown('GO');
      confetti({
        particleCount: 110,
        spread: 95,
        origin: { y: 0.72 },
        colors: ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f97316', '#a855f7'],
      });
    }, 1950);

    setTimeout(() => {
      onLaunchComplete();
    }, 2950);
  };

  const isLaunching = countdown === 'GO';
  const isCounting = countdown !== null && countdown !== 'GO';

  return (
    <div className="stage messi-space-stage">
      <div className="messi-stars" aria-hidden="true" />
      <div className="floating-planets" aria-hidden="true">
        <span className="bg-planet planet-sun" />
        <span className="bg-planet planet-saturn">
          <i className="saturn-ring" />
        </span>
        <span className="bg-planet planet-earth" />
      </div>

      <div className="messi-launch-card">
        <div className="messi-pill-badge">
          <Sparkles size={14} />
          <span>TRẠM PHÓNG TÊN LỬA LEGO • 24/12/2021</span>
        </div>

        <div className="astronaut-portrait-wrap">
          <div className="astronaut-helmet-ring">
            <img src={messiPhoto} alt="Bé Messi 5 tuổi" className="messi-avatar" />
          </div>
          <span className="astronaut-age-tag">5 TUỔI</span>
        </div>

        <h1 className="messi-hero-title">
          Phi Hành Gia <span>Messi</span> Đã Sẵn Sàng!
        </h1>
        <p className="messi-hero-sub">
          Chào mừng bé <strong>Messi</strong> bước vào chuyến phiêu lưu{' '}
          <strong>Hệ Mặt Trời LEGO</strong> mừng sinh nhật 5 tuổi! 🚀🪐🧱
        </p>

        <div className={`lego-rocket-bay ${isCounting ? 'rumble' : ''} ${isLaunching ? 'blast-off' : ''}`}>
          <div className="lego-rocket">
            <div className="rocket-nose" />
            <div className="rocket-block block-yellow">
              <span className="rocket-window">5</span>
            </div>
            <div className="rocket-block block-blue">
              <span className="lego-studs-mini">
                <i />
                <i />
              </span>
            </div>
            <div className="rocket-block block-red" />
            <div className="rocket-fin fin-left" />
            <div className="rocket-fin fin-right" />
            <div className={`rocket-flame ${countdown !== null ? 'ignited' : ''}`} />
          </div>

          {countdown !== null && (
            <div className="countdown-bubble" role="status">
              {countdown === 'GO' ? 'PHÓNG!! 🚀' : `${countdown}...`}
            </div>
          )}
        </div>

        <button
          type="button"
          className="btn-lego-launch"
          onClick={handleLaunch}
          disabled={countdown !== null}
        >
          <Rocket size={20} />
          <span>
            {countdown === null
              ? 'BẤM ĐỂ PHÓNG TÊN LỬA TUỔI 5!'
              : countdown === 'GO'
                ? 'ĐANG BAY VÀO VŨ TRỤ...'
                : `CHUẨN BỊ PHÓNG... ${countdown}`}
          </span>
        </button>
      </div>
    </div>
  );
}
