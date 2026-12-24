import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import MessiRocketStage from './MessiRocketStage';
import MessiGiftStage from './MessiGiftStage';
import MessiBirthdayCard from './MessiBirthdayCard';
import { stopBirthdayMusic, toggleBirthdayMusic } from '../../utils/birthdayAudio';

export default function MessiPage() {
  const [stage, setStage] = useState('rocket'); // 'rocket' | 'gift' | 'card'
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    document.title = 'Chúc Mừng Sinh Nhật Bé Messi 5 Tuổi! 🚀🪐🧱';
    return () => {
      stopBirthdayMusic();
    };
  }, []);

  const handleLaunchComplete = () => {
    setMusicOn(true);
    setStage('gift');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGift = () => {
    setStage('card');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    const playing = toggleBirthdayMusic();
    setMusicOn(playing);
  };

  const handleReplay = () => {
    stopBirthdayMusic();
    setMusicOn(false);
    setStage('rocket');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root messi-theme">
      {stage !== 'rocket' && (
        <button
          type="button"
          className={`music-fab ${musicOn ? 'playing' : ''}`}
          onClick={handleToggleMusic}
          aria-label={musicOn ? 'Tắt nhạc sinh nhật' : 'Bật nhạc sinh nhật'}
        >
          {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>{musicOn ? 'Nhạc đang phát' : 'Bật nhạc'}</span>
        </button>
      )}

      {stage === 'rocket' && <MessiRocketStage onLaunchComplete={handleLaunchComplete} />}
      {stage === 'gift' && <MessiGiftStage onOpenGift={handleOpenGift} />}
      {stage === 'card' && <MessiBirthdayCard onReplay={handleReplay} />}
    </div>
  );
}
