import { useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Heart, RotateCcw, Sparkles } from 'lucide-react';

/**
 * Nội dung "Lời nhắn từ Chị" — Mẹ có thể sửa lời chúc hoặc thêm ảnh chân dung tại đây:
 * - portraitImage: đặt ảnh vào frontend/public/album/giam-doc.jpg rồi điền '/album/giam-doc.jpg'
 */
const LEADER_LETTER = {
  portraitImage: null,
  badge: 'LỜI NHẮN TỪ GIÁM ĐỐC • 01.01.2027',
  title: 'Gửi Đại Gia Đình BIC\u00A0Cửu\u00A0Long Thương\u00A0Mến',
  salutation: 'Thân gửi toàn thể anh chị em BIC Cửu Long,',
  paragraphs: [
    'Mười hai năm — một hành trình đủ dài để chúng ta cùng đi qua biết bao thử thách, đủ sâu để mỗi gương mặt nơi đây trở thành một phần thanh xuân thật đẹp của nhau.',
    'Xin trân quý từng nỗ lực thầm lặng, từng nụ cười tận tâm với khách hàng và tinh thần đồng đội bền chặt mà toàn thể đại gia đình mình đã cùng nhau vun đắp suốt 12 mùa xuân qua.',
    'Bước sang tuổi 12 và năm mới 2027, chúc đại gia đình BIC Cửu Long của chúng ta luôn giữ vững ngọn lửa nhiệt huyết, mạnh mẽ bứt phá và gặt hái thêm nhiều cột mốc rực rỡ. Chúc mỗi thành viên thật nhiều sức khỏe, bình an và hạnh phúc viên mãn!',
  ],
  closing: 'Thương mến và tự hào về tất cả chúng ta,',
  signatureName: 'Giám đốc',
  signatureRole: 'Công ty Bảo hiểm BIDV Cửu Long',
};

export default function LeaderLetterScene({ onBack, onNext }) {
  const [unsealed, setUnsealed] = useState(false);

  const handleBreakSeal = () => {
    setUnsealed(true);
    confetti({
      particleCount: 60,
      spread: 85,
      startVelocity: 30,
      origin: { x: 0.5, y: 0.46 },
      colors: ['#F5C86B', '#FFE599', '#D93848', '#7EF9EC', '#FFFFFF'],
    });
  };

  return (
    <section className="bic-scene bic-scene-leader" key="scene-3-leader">
      <div className="leader-stage-header">
        <div className="album-eyebrow">
          <span>✦</span>
          <span>KHOẢNH KHẮC LẮNG ĐỌNG • DẤU ẤN 12 NĂM</span>
          <span>✦</span>
        </div>
        <h2 className="leader-stage-heading">Lời Nhắn Từ Giám Đốc</h2>
      </div>

      <div className="leader-stage-center">
        {!unsealed ? (
          /* PHASE 1: CENTER-STAGE LUXURY WAX-SEALED ENVELOPE */
          <div
            className="wax-envelope-card stage-envelope"
            onClick={handleBreakSeal}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleBreakSeal();
              }
            }}
          >
            <div className="wax-env-spotlight" aria-hidden="true" />
            <div className="wax-env-flap" aria-hidden="true" />
            <div className="wax-env-border" aria-hidden="true" />

            <div className="wax-env-top-label">
              <span>✦</span>
              <span>THƯ NIÊM PHONG ĐẶC BIỆT</span>
              <span>✦</span>
            </div>

            <h3 className="wax-env-heading">Gửi Đại Gia Đình BIC{'\u00A0'}Cửu{'\u00A0'}Long</h3>
            <p className="wax-env-to">Kỷ niệm 12 năm thành lập • 01.01.2015 – 01.01.2027</p>

            <button
              type="button"
              className="wax-seal-btn stage-wax-seal"
              onClick={(e) => {
                e.stopPropagation();
                handleBreakSeal();
              }}
              aria-label="Mở dấu sáp niêm phong"
            >
              <span className="wax-seal-ring" aria-hidden="true" />
              <span className="wax-seal-inner">
                <span className="wax-seal-mono">BIC</span>
                <span className="wax-seal-sub">12 NĂM</span>
              </span>
            </button>

            <p className="wax-env-hint">
              <Sparkles size={15} />
              <span>Chạm vào dấu sáp để mở thư</span>
            </p>
          </div>
        ) : (
          /* PHASE 2: UNFOLDED CREAM-GOLD LUXURY LETTER ON STAGE */
          <div className="leader-letter-paper stage-letter-paper">
            <div className="leader-letter-crest">
              <div className="leader-portrait-ring">
                {LEADER_LETTER.portraitImage ? (
                  <img src={LEADER_LETTER.portraitImage} alt={LEADER_LETTER.signatureName} />
                ) : (
                  <Heart size={24} strokeWidth={1.8} />
                )}
              </div>
            </div>

            <h3 className="leader-letter-title">{LEADER_LETTER.title}</h3>
            <p className="leader-letter-salutation">{LEADER_LETTER.salutation}</p>

            <div className="leader-letter-body">
              {LEADER_LETTER.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="leader-letter-para"
                  style={{ animationDelay: `${0.12 + idx * 0.14}s` }}
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="leader-letter-signoff">
              <span className="leader-closing">{LEADER_LETTER.closing}</span>
              <strong className="leader-signature-name">{LEADER_LETTER.signatureName}</strong>
              <span className="leader-signature-role">{LEADER_LETTER.signatureRole}</span>
            </div>
          </div>
        )}
      </div>

      <div className="leader-stage-footer">
        <button type="button" className="bic-btn-ghost-dark" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Album Ký Ức</span>
        </button>

        {unsealed && (
          <button
            type="button"
            className="leader-refold-btn"
            onClick={() => setUnsealed(false)}
          >
            <RotateCcw size={14} />
            <span>Xem lại phong bì</span>
          </button>
        )}

        <button type="button" className="bic-btn-gold" onClick={onNext}>
          <span>Thắp sáng tuổi 12</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
