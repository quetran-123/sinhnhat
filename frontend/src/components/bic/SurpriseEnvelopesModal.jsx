import { useState } from 'react';
import { Sparkles, X, ChevronLeft } from 'lucide-react';
import { pickRandomUniqueLetter } from '../../utils/bicEnvelopeLetters';

const ENVELOPES = [
  {
    id: 'start',
    title: 'Ngày đầu',
    theme: 'gold',
    seal: '✦',
    subtitle: 'Ký ức khởi tạo • 01.01.2015',
  },
  {
    id: 'team',
    title: 'Đồng đội',
    theme: 'coral',
    seal: '♥',
    subtitle: 'Những mảnh ghép — Một đại gia đình',
  },
  {
    id: 'newage',
    title: 'Tuổi mới',
    theme: 'mint',
    seal: '☀',
    subtitle: 'Tuổi 12 rực rỡ • 01.01.2027',
  },
];

export default function SurpriseEnvelopesModal({ pieceIndex, onClose, onOpenWishForm }) {
  const [opened, setOpened] = useState(null); // { env, letter }

  const handleOpenEnvelope = (env) => {
    const letter = pickRandomUniqueLetter(env.id);
    setOpened({ env, letter });
  };

  return (
    <div className="bic-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="envelope-modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="envelope-modal-close"
          onClick={onClose}
          aria-label="Đóng"
        >
          <X size={18} />
        </button>

        {!opened ? (
          <>
            <div className="env-stars-row" aria-hidden="true">
              <span>✧</span>
              <span className="mid">✦</span>
              <span>✧</span>
            </div>

            <h3 className="env-modal-title">Một lá thư dành cho bạn</h3>
            <p className="env-modal-sub">Chạm vào phong bì để mở thư</p>

            <div className="env-cards-row">
              {ENVELOPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`env-item env-theme-${item.theme}`}
                  onClick={() => handleOpenEnvelope(item)}
                >
                  <div className="env-graphic">
                    <div className="env-paper" />
                    <div className="env-flap" />
                    <div className="env-front-v" />
                    <div className="env-seal">{item.seal}</div>
                  </div>
                  <span className="env-label">{item.title}</span>
                </button>
              ))}
            </div>

            <div className="env-modal-footer">
              <button type="button" className="env-send-wish-btn" onClick={onOpenWishForm}>
                <Sparkles size={16} />
                <span>
                  {pieceIndex
                    ? `Gửi điều ước thắp sáng mảnh ghép #${pieceIndex}`
                    : 'Gửi điều ước tuổi mới'}
                </span>
              </button>
            </div>
          </>
        ) : (
          <div className="opened-letter-view">
            <div className="piece-num-badge">
              <span>{opened.env.seal}</span>
              <span>
                {opened.env.title.toUpperCase()} • LÁ THƯ #{opened.letter.number}
              </span>
              <span>{opened.env.seal}</span>
            </div>
            <h3 className="env-modal-title">{opened.env.subtitle}</h3>
            <div className="opened-letter-body">
              <p className="piece-msg-text">“{opened.letter.text}”</p>
            </div>
            <div className="opened-letter-actions">
              <button
                type="button"
                className="bic-btn-ghost-dark"
                onClick={() => setOpened(null)}
              >
                <ChevronLeft size={16} />
                <span>Chọn phong bì khác</span>
              </button>
              <button
                type="button"
                className="bic-btn-ghost-dark"
                onClick={() => handleOpenEnvelope(opened.env)}
              >
                <span>Mở lá thư khác</span>
              </button>
              <button type="button" className="env-send-wish-btn" onClick={onOpenWishForm}>
                <Sparkles size={16} />
                <span>Gửi điều ước tuổi mới</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
