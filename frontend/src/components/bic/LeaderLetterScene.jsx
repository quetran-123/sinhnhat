import { useState } from 'react';
import { ChevronLeft, Heart, RotateCcw, Sparkles } from 'lucide-react';

/**
 * Nội dung "Lời nhắn từ Ban Giám đốc" — Mẹ có thể sửa lời chúc hoặc thêm ảnh tại đây:
 * - portraitImage: đặt ảnh vào frontend/public/album/giam-doc.jpg rồi điền '/album/giam-doc.jpg'
 */
const LEADER_LETTER = {
  portraitImage: null,
  title: '12 NĂM CHUNG BƯỚC – CẢM ƠN VÌ ĐÃ CÓ NHAU',
  salutation: 'Anh Em BIC Cửu Long thân mến!',
  paragraphs: [
    '12 năm là một hành trình với nhiều nỗ lực, khó khăn, thành công và cả những điều chưa trọn vẹn. Mỗi người đến với BIC Cửu Long ở một thời điểm khác nhau, đảm nhận những công việc khác nhau, nhưng đều góp phần tạo nên tập thể hôm nay.',
    'Chị trân trọng những đóng góp, sự cố gắng và cả những hy sinh thầm lặng của từng thành viên. Trong quá trình làm việc, đôi lúc chúng ta chưa hiểu nhau, chưa phối hợp tốt với nhau và bản thân chị cũng còn những điều cần lắng nghe, điều chỉnh và hoàn thiện.',
    'Bước sang năm 2027, chị mong chúng ta cùng xây dựng một môi trường làm việc chuyên nghiệp, trách nhiệm, công bằng, tôn trọng và nhiều niềm vui hơn. Mỗi người có cơ hội phát triển, được ghi nhận xứng đáng và cải thiện thu nhập bằng chính năng lực, sự nỗ lực của mình.',
    'Chúng ta không cần trở thành một tập thể hoàn hảo, chỉ cần mỗi ngày, mỗi người tốt hơn một chút, biết nghĩ cho nhau nhiều hơn một chút, thì BIC Cửu Long sẽ ngày càng tốt đẹp hơn.',
    'Chúc đại gia đình BIC Cửu Long tuổi mới đoàn kết, hạnh phúc, thành công và có thêm nhiều kỷ niệm đáng nhớ!',
  ],
  closing: 'Cảm ơn vì chúng ta đã có nhau trên hành trình này!',
  signatureName: 'Giám đốc BIC Cửu Long',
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
        /* PHASE 1: FLOATING IVORY-GOLD ENVELOPE ABOVE RIPPLING GOLDEN MEKONG WATER */
        <div className="director-sealed-stage director-river-stage">
          <div className="director-top-date river-top-date">
            <span>01.01.2027</span>
            <span className="director-date-star">✦</span>
            <span>BIC CỬU LONG</span>
          </div>

          <h2 className="director-poetic-title river-poetic-title">
            <span className="line-cream">Lời tri ân sâu sắc,</span>
            <span className="river-script-wrap">
              <span className="line-gold river-script-gold">gửi trọn yêu thương</span>
              <svg className="river-script-flourish" viewBox="0 0 120 26" aria-hidden="true">
                <defs>
                  <linearGradient id="riverFlourishGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#f5cf74" stopOpacity="0.95" />
                    <stop offset="60%" stopColor="#ffeaa6" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#f5cf74" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2 18 C 36 24, 68 2, 116 12"
                  fill="none"
                  stroke="url(#riverFlourishGrad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Interactive Floating Ivory-Gold Wax-Sealed Envelope + Concentric Water Ripples */}
          <div
            className="director-envelope-orbit river-envelope-stage"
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
            {/* Soft Radiant Golden Aura & Twinkling Stars Behind Envelope */}
            <div className="river-env-aura" aria-hidden="true" />
            <span className="river-env-spark s1" aria-hidden="true">✦</span>
            <span className="river-env-spark s2" aria-hidden="true">✦</span>
            <span className="river-env-spark s3" aria-hidden="true">✧</span>

            {/* Floating Tilted Ivory-Gold Envelope with Crimson BIC Wax Seal */}
            <div className="director-glass-envelope river-floating-envelope">
              <div className="river-env-shimmer" aria-hidden="true" />
              <div className="glass-env-flap" aria-hidden="true" />
              <div className="glass-env-seal">
                <span>BIC</span>
              </div>
            </div>

            {/* Concentric Golden Water Ripple Rings Directly Beneath the Envelope */}
            <div className="river-ripple-stage" aria-hidden="true">
              <span className="river-ripple-glow" />
              <span className="river-ripple-ring r1" />
              <span className="river-ripple-ring r2" />
              <span className="river-ripple-ring r3" />
            </div>
          </div>
        </div>
      ) : (
        /* PHASE 2: UNFOLDED CREAM-GOLD LUXURY LETTER */
        <div className="leader-stage-center">
          <div className="leader-letter-paper stage-letter-paper royal-letter-paper">
            {/* Subtle Golden "12" Parchment Watermark */}
            <div className="royal-letter-watermark" aria-hidden="true">12</div>

            {/* 4 Ornate Golden Art-Deco Corner Filigrees */}
            <span className="royal-corner rc-tl" aria-hidden="true" />
            <span className="royal-corner rc-tr" aria-hidden="true" />
            <span className="royal-corner rc-bl" aria-hidden="true" />
            <span className="royal-corner rc-br" aria-hidden="true" />

            <div className="leader-letter-crest royal-crest-row">
              <span className="royal-crest-wing" aria-hidden="true" />
              <div className="leader-portrait-ring royal-portrait-ring">
                {LEADER_LETTER.portraitImage ? (
                  <img src={LEADER_LETTER.portraitImage} alt={LEADER_LETTER.signatureName} />
                ) : (
                  <Heart size={20} strokeWidth={1.8} />
                )}
              </div>
              <span className="royal-crest-wing" aria-hidden="true" />
            </div>

            <h3 className="leader-letter-title royal-letter-title">{LEADER_LETTER.title}</h3>
            <div className="royal-title-divider" aria-hidden="true">
              <span className="rtd-line" />
              <span className="rtd-star">✦</span>
              <span className="rtd-line" />
            </div>

            <p className="leader-letter-salutation royal-salutation">{LEADER_LETTER.salutation}</p>

            <div className="leader-letter-body">
              {LEADER_LETTER.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={`leader-letter-para ${idx === LEADER_LETTER.paragraphs.length - 1 ? 'royal-blessing-highlight' : ''}`}
                  style={{ animationDelay: `${0.1 + idx * 0.1}s` }}
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="leader-letter-signoff royal-signoff">
              <div className="royal-wax-stamp" aria-hidden="true">
                <span className="wax-ring" />
                <span className="wax-brand">BIC</span>
                <span className="wax-year">12 NĂM</span>
              </div>
              <div className="royal-signoff-text">
                <span className="leader-closing">{LEADER_LETTER.closing}</span>
                <strong className="leader-signature-name">{LEADER_LETTER.signatureName}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`leader-stage-footer ${!unsealed ? 'is-sealed-footer' : ''}`}>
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

        {unsealed && (
          <button type="button" className="btn-director-special" onClick={onNext}>
            <span className="director-btn-shimmer" aria-hidden="true" />
            <span className="director-btn-seal" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            <span>Một điều bí mật đang chờ bạn</span>
            <span className="director-btn-arrow" aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </section>
  );
}
