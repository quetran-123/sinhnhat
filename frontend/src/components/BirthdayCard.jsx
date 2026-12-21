import { useState } from 'react';
import { Code2, Gift, Heart, Lock, RotateCcw, Sparkles } from 'lucide-react';
import BirthdayCake from './BirthdayCake';
import WishBox from './WishBox';

export default function BirthdayCard({ config, onReplay }) {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="stage card-stage">
      <div className="stars-layer" aria-hidden="true" />

      <main className="card-container">
        <header className="hero-header">
          <div className="release-badge">
            <Code2 size={14} />
            <span>RELEASE {config.version} • PRODUCTION READY</span>
          </div>

          <p className="hero-kicker">Chúc Mừng Sinh Nhật</p>
          <h1 className="hero-name">{config.recipientName}</h1>
          <div className="hero-age-chip">
            <Sparkles size={15} />
            <span>Chào đón cột mốc tuổi {config.age} thật rực rỡ!</span>
          </div>
        </header>

        <BirthdayCake onAllBlownOut={() => setUnlocked(true)} />

        {!unlocked ? (
          <div className="locked-hint">
            <Lock size={16} />
            <span>Thổi tắt hết 5 ngọn nến để mở khóa lời chúc bí mật từ {config.senderName} nha! 🎂</span>
          </div>
        ) : (
          <div className="unlocked-content">
            <section className="letter-card">
              <div className="letter-header">
                <Gift size={20} />
                <span>Lời chúc từ {config.senderName}</span>
              </div>

              <div className="letter-body">
                <p>
                  Chúc mừng sinh nhật <strong>anh {config.recipientName}</strong> bước sang phiên bản{' '}
                  <code>v{config.age}.0</code> thật rực rỡ và đáng nhớ! 🎉
                </p>
                <p>
                  Bước sang tuổi 25 — độ tuổi đẹp nhất của thanh xuân và sự nghiệp, {config.senderName}{' '}
                  chúc anh luôn giữ được sức khỏe dồi dào, tinh thần lạc quan và một trái tim luôn ấm áp.
                  Chúc cho những dòng code anh viết lúc nào cũng chạy mượt mà <em>0 Errors, 0 Warnings</em>,
                  server luôn xanh, deadline luôn nhẹ nhàng, và mọi dự án đều thành công ngoài mong đợi.
                </p>
                <p>
                  Mong rằng tuổi mới sẽ mang đến cho anh thật nhiều cơ hội tốt đẹp, niềm vui bất ngờ mỗi
                  ngày, bình an trong tâm hồn và luôn được bao quanh bởi những người yêu thương anh thật
                  nhiều!
                </p>
              </div>

              <div className="letter-signature">
                <span className="sig-note">Thương gửi ngàn lời chúc tốt đẹp nhất,</span>
                <span className="sig-name">
                  {config.senderName} <Heart size={16} className="sig-heart" />
                </span>
              </div>
            </section>

            <section className="changelog-card">
              <h3 className="changelog-title">
                <Code2 size={18} />
                <span>Changelog {config.version} — Bản cập nhật tuổi {config.age}</span>
              </h3>

              <ul className="changelog-list">
                {config.patchNotes.map((note, idx) => (
                  <li key={idx} className="changelog-item">
                    <span className={`patch-tag tag-${note.tag.toLowerCase()}`}>{note.tag}</span>
                    <span>{note.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            <WishBox />

            <footer className="card-footer">
              <p>
                Gỏi • Dành riêng cho <strong>{config.recipientName}</strong>
              </p>
              <button type="button" className="btn-replay" onClick={onReplay}>
                <RotateCcw size={14} />
                <span>Xem lại từ đầu</span>
              </button>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}
