import { useState } from 'react';
import { Gift, Heart, Lock, Rocket, RotateCcw, Sparkles } from 'lucide-react';
import MessiLegoCake from './MessiLegoCake';
import SolarSystemExplorer from './SolarSystemExplorer';
import MessiWishBox from './MessiWishBox';
import messiPhoto from '../../public/1798080589968_2304354888031521976_6333325619817519782_2c0546aa01e79ac3e0b3d882897800fd.jpg';

export default function MessiBirthdayCard({ onReplay }) {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="stage messi-space-stage messi-card-stage">
      <div className="messi-stars" aria-hidden="true" />

      <main className="card-container">
        <header className="messi-hero-header">
          <div className="messi-pill-badge">
            <Rocket size={14} />
            <span>24/12/2021 — 24/12/2026 • TRÒN 5 TUỔI</span>
          </div>

          <div className="messi-photo-showcase">
            <img src={messiPhoto} alt="Bé Messi 5 tuổi" className="messi-showcase-img" />
          </div>

          <p className="messi-kicker">Chúc Mừng Sinh Nhật</p>
          <h1 className="messi-name-title">Bé Messi 5 Tuổi!</h1>
          <div className="messi-sub-chip">
            <Sparkles size={15} />
            <span>Phi hành gia nhí mê LEGO &amp; Hệ Mặt Trời 🚀🪐🧱</span>
          </div>
        </header>

        <MessiLegoCake onAllBlownOut={() => setUnlocked(true)} />

        {!unlocked ? (
          <div className="locked-hint">
            <Lock size={16} />
            <span>
              Messi thổi tắt hết 5 ngọn nến để mở khóa Hệ Mặt Trời &amp; lời chúc từ Dì Trân nha! 🎂
            </span>
          </div>
        ) : (
          <div className="unlocked-content">
            <section className="messi-card-panel">
              <div className="letter-header messi-letter-header">
                <Gift size={20} />
                <span>Lời chúc yêu thương từ Dì Trân</span>
              </div>

              <div className="letter-body">
                <p>
                  Chúc mừng sinh nhật <strong>bé Messi</strong> tròn <strong>5 tuổi</strong> thật vui
                  vẻ và rực rỡ (24/12/2021)! 🎉🎄
                </p>
                <p>
                  Chúc chàng phi hành gia nhí của cả nhà bước sang tuổi lên 5 luôn{' '}
                  <strong>khỏe mạnh, hay ăn chóng lớn, thông minh lanh lợi</strong> và lúc nào cũng
                  nở nụ cười tươi như ánh Mặt Trời.
                </p>
                <p>
                  Chúc Messi có thật nhiều bộ <strong>LEGO</strong> thật xịn để thỏa sức sáng tạo,
                  lắp ráp những con tàu vũ trụ siêu ngầu bay khắp <strong>Hệ Mặt Trời</strong> và
                  khám phá thật nhiều điều kỳ diệu nha!
                </p>
              </div>

              <div className="letter-signature">
                <span className="sig-note">Thương bé Messi thật nhiều,</span>
                <span className="sig-name">
                  Dì Trân <Heart size={16} className="sig-heart" />
                </span>
              </div>
            </section>

            <SolarSystemExplorer />

            <MessiWishBox />

            <footer className="card-footer">
              <p>
                Dì Trân thương tặng <strong>Bé Messi (5 tuổi)</strong> • 24/12/2021 🚀🪐🧱
              </p>
              <button type="button" className="btn-replay" onClick={onReplay}>
                <RotateCcw size={14} />
                <span>Phóng tên lửa chơi lại từ đầu</span>
              </button>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}
