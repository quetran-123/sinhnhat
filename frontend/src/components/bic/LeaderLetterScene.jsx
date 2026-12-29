import { useState } from 'react';
import { ChevronLeft, Heart, RotateCcw, Sparkles } from 'lucide-react';

/**
 * Nội dung "Lời nhắn từ Ban Giám đốc" — Mẹ có thể sửa lời chúc hoặc thêm ảnh tại đây:
 * - portraitImage: đặt ảnh vào frontend/public/album/giam-doc.jpg rồi điền '/album/giam-doc.jpg'
 */
const LEADER_LETTER = {
  portraitImage: null,
  title: 'Gửi Đại Gia Đình BIC\u00A0Cửu\u00A0Long Thương\u00A0Mến',
  salutation: 'Thân gửi toàn thể anh chị em BIC Cửu Long,',
  paragraphs: [
    'Mười hai năm — một hành trình đủ dài để chúng ta cùng đi qua biết bao thử thách, đủ sâu để mỗi gương mặt nơi đây trở thành một phần thanh xuân thật đẹp của nhau.',
    'Xin trân quý từng nỗ lực thầm lặng, từng nụ cười tận tâm với khách hàng và tinh thần đồng đội bền chặt mà toàn thể đại gia đình mình đã cùng nhau vun đắp suốt 12 mùa xuân qua.',
    'Bước sang tuổi 12 và năm mới 2027, chúc đại gia đình BIC Cửu Long của chúng ta luôn giữ vững ngọn lửa nhiệt huyết, mạnh mẽ bứt phá và gặt hái thêm nhiều cột mốc rực rỡ. Chúc mỗi thành viên thật nhiều sức khỏe, bình an và hạnh phúc viên mãn!',
  ],
  closing: 'Thương mến và tự hào về tất cả chúng ta,',
  signatureName: 'Ban Giám đốc',
  signatureRole: 'Công ty Bảo hiểm BIDV Cửu Long',
};

// 5 graceful swirling golden fairy-dust trails orbiting around the floating translucent envelope
const SWIRL_TRAILS = [
  [
    [130, 178], [148, 160], [168, 144], [192, 130], [218, 118],
    [244, 110], [270, 105], [296, 102], [322, 102],
  ],
  [
    [390, 82], [412, 92], [430, 108], [442, 128], [446, 150],
    [440, 174], [426, 194], [406, 208],
  ],
  [
    [352, 224], [380, 228], [410, 230], [442, 228], [474, 220],
    [504, 208], [534, 192], [562, 174], [588, 154],
  ],
  [
    [248, 178], [254, 204], [264, 228], [280, 248], [302, 264],
    [328, 274], [356, 278], [384, 276],
  ],
  [
    [186, 84], [210, 96], [236, 108], [264, 118], [292, 128], [318, 138],
  ],
];

export default function LeaderLetterScene({ onBack, onNext }) {
  const [unsealed, setUnsealed] = useState(false);

  const handleBreakSeal = () => {
    setUnsealed(true);
  };

  return (
    <section className="bic-scene bic-scene-leader leader-cinematic-scene" key="scene-3-leader">
      {!unsealed ? (
        /* PHASE 1: DREAMY FLOATING GLASS ENVELOPE + SWIRLING GOLDEN FIREFLIES */
        <div className="director-sealed-stage">
          <div className="director-top-date">
            <span>01.01.2027</span>
            <span className="director-date-star">✦</span>
            <span>BIC CỬU LONG</span>
          </div>

          <h2 className="director-poetic-title">
            <span className="line-cream">Lời tri ân sâu sắc,</span>
            <span className="line-gold">gửi trọn yêu thương</span>
          </h2>

          {/* Interactive Floating Translucent Envelope with Swirling Firefly Trails */}
          <div
            className="director-envelope-orbit"
            onClick={handleBreakSeal}
            role="button"
            tabIndex={0}
            aria-label="Mở thư lời nhắn từ Ban Giám đốc"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleBreakSeal();
              }
            }}
          >
            {/* Swirling Golden Fairy-Dust Particle Trails SVG */}
            <svg
              className="director-swirl-svg"
              viewBox="0 0 700 320"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <filter id="fireflyGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {SWIRL_TRAILS.map((trail, tIdx) => (
                <g key={tIdx} className={`swirl-trail-group trail-${tIdx}`}>
                  {trail.map(([cx, cy], pIdx) => (
                    <circle
                      key={pIdx}
                      cx={cx}
                      cy={cy}
                      r={pIdx % 3 === 0 ? 3.1 : 2.2}
                      fill="#FFE89E"
                      filter="url(#fireflyGlow)"
                      className="swirl-firefly-dot"
                      style={{
                        animationDelay: `${(tIdx * 0.45 + pIdx * 0.14).toFixed(2)}s`,
                      }}
                    />
                  ))}
                </g>
              ))}
            </svg>

            {/* Translucent Frosted Emerald Tilted Envelope */}
            <div className="director-glass-envelope">
              <div className="glass-env-flap" aria-hidden="true" />
              <div className="glass-env-seal">
                <span>BIC</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* PHASE 2: UNFOLDED CREAM-GOLD LUXURY LETTER */
        <div className="leader-stage-center">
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
        </div>
      )}

      <div className="leader-stage-footer">
        <button type="button" className="bic-btn-ghost-dark" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Trở lại phim</span>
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

        <button type="button" className="btn-director-special" onClick={onNext}>
          <span className="director-btn-shimmer" aria-hidden="true" />
          <span className="director-btn-seal" aria-hidden="true">
            <Sparkles size={14} />
          </span>
          <span>Một điều bí mật đang chờ bạn...</span>
          <span className="director-btn-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
