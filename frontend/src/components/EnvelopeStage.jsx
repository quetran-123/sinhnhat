import { useState } from 'react';
import { Sparkles, MailOpen } from 'lucide-react';

export default function EnvelopeStage({ onOpenCard }) {
  const [opening, setOpening] = useState(false);

  const handleClick = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpenCard();
    }, 950);
  };

  return (
    <div className="stage envelope-stage">
      <div className="stars-layer" aria-hidden="true" />

      <div className="envelope-intro">
        <div className="build-pill">
          <Sparkles size={14} />
          <span>Build Succeeded • 0 Errors, 0 Warnings</span>
        </div>
        <h2 className="envelope-title">Bản vá tuổi 25 đã sẵn sàng!</h2>
        <p className="envelope-subtitle">
          Anh Diệp bấm vào phong bì bên dưới để mở thiệp từ <strong>Gỏi</strong> nha 💌
        </p>
      </div>

      <button
        type="button"
        className={`envelope-wrapper ${opening ? 'is-opening' : ''}`}
        onClick={handleClick}
        aria-label="Mở phong bì chúc mừng sinh nhật"
      >
        <div className="envelope-3d">
          <div className="envelope-back" />
          <div className="envelope-letter-preview">
            <div className="letter-mini-badge">HAPPY 25TH</div>
            <div className="letter-mini-name">Trần Ngọc Diệp</div>
            <div className="letter-mini-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="envelope-flap" />
          <div className="envelope-front" />
          <div className="wax-seal">
            <span>25</span>
          </div>
        </div>

        <div className="envelope-label">
          <div className="envelope-to">
            To: <strong>Anh Trần Ngọc Diệp</strong>
          </div>
          <div className="envelope-from">
            From: <strong>Gỏi</strong> 💖
          </div>
        </div>
      </button>

      <button type="button" className="envelope-hint-btn" onClick={handleClick}>
        <MailOpen size={16} />
        <span>{opening ? 'Đang mở thiệp...' : 'Chạm để mở thiệp'}</span>
      </button>
    </div>
  );
}
