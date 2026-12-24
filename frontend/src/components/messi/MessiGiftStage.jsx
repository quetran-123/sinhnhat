import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles } from 'lucide-react';
import { playSuccessChime } from '../../utils/birthdayAudio';

export default function MessiGiftStage({ onOpenGift }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    playSuccessChime();
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.55 },
      colors: ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#f97316', '#ec4899'],
    });
    setTimeout(() => {
      onOpenGift();
    }, 850);
  };

  return (
    <div className="stage messi-space-stage">
      <div className="messi-stars" aria-hidden="true" />

      <div className="gift-stage-inner">
        <div className="messi-pill-badge">
          <Sparkles size={14} />
          <span>TÊN LỬA ĐÃ HẠ CÁNH TRÊN VŨ TRỤ LEGO!</span>
        </div>

        <h2 className="gift-stage-title">Có 1 Hộp Quà LEGO Bí Mật Dành Cho Messi!</h2>
        <p className="gift-stage-sub">
          Messi bấm vào hộp quà bên dưới để mở quà sinh nhật từ <strong>Dì Trân</strong> nha 🎁
        </p>

        <div className="solar-orbit-ring" aria-hidden="true">
          <span className="orbit-dot od-1" />
          <span className="orbit-dot od-2" />
          <span className="orbit-dot od-3" />
        </div>

        <button
          type="button"
          className={`lego-gift-btn ${opening ? 'is-opening' : ''}`}
          onClick={handleOpen}
          aria-label="Mở hộp quà LEGO sinh nhật bé Messi"
        >
          <div className="lego-gift-box">
            <div className="lego-gift-lid">
              <div className="lego-lid-studs">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="lego-ribbon-top" />
            </div>

            <div className="lego-gift-body">
              <div className="lego-ribbon-vertical" />
              <div className="lego-ribbon-horizontal" />
              <div className="lego-gift-badge">5</div>
            </div>
          </div>

          <div className="gift-tag-card">
            <div>
              Gửi: <strong>Bé Messi 🚀</strong>
            </div>
            <div>
              Từ: <strong>Dì Trân 💖</strong>
            </div>
          </div>
        </button>

        <button type="button" className="btn-open-gift-hint" onClick={handleOpen}>
          <Gift size={18} />
          <span>{opening ? 'Đang mở hộp quà...' : 'Chạm để mở hộp quà LEGO!'}</span>
        </button>
      </div>
    </div>
  );
}
