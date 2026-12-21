import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX } from 'lucide-react';
import ErrorScreen from './components/ErrorScreen';
import EnvelopeStage from './components/EnvelopeStage';
import BirthdayCard from './components/BirthdayCard';
import { DEFAULT_CONFIG, fetchBirthdayConfig } from './utils/api';
import {
  startBirthdayMusic,
  stopBirthdayMusic,
  toggleBirthdayMusic,
} from './utils/birthdayAudio';

export default function App() {
  const [stage, setStage] = useState('error'); // 'error' | 'envelope' | 'card'
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    fetchBirthdayConfig().then(({ config: loaded }) => {
      if (loaded) setConfig(loaded);
    });
    return () => {
      stopBirthdayMusic();
    };
  }, []);

  const handleFixBug = () => {
    startBirthdayMusic();
    setMusicOn(true);
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ec4899', '#38bdf8', '#a855f7', '#34d399'],
    });
    setStage('envelope');
  };

  const handleOpenCard = () => {
    setStage('card');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.5 },
      colors: ['#f59e0b', '#ec4899', '#38bdf8', '#a855f7', '#34d399'],
    });
  };

  const handleToggleMusic = () => {
    const playing = toggleBirthdayMusic();
    setMusicOn(playing);
  };

  const handleReplay = () => {
    stopBirthdayMusic();
    setMusicOn(false);
    setStage('error');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      {stage !== 'error' && (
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

      {stage === 'error' && <ErrorScreen onFixBug={handleFixBug} />}
      {stage === 'envelope' && <EnvelopeStage onOpenCard={handleOpenCard} />}
      {stage === 'card' && <BirthdayCard config={config} onReplay={handleReplay} />}
    </div>
  );
}
