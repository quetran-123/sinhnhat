import { useState } from 'react';
import { Orbit } from 'lucide-react';
import { playSuccessChime } from '../../utils/birthdayAudio';

const PLANETS = [
  {
    id: 'sun',
    name: 'Mặt Trời',
    emoji: '☀️',
    color: '#facc15',
    fact: 'Ngôi sao ấm áp nhất Hệ Mặt Trời!',
    blessing: 'Chúc bé Messi luôn tỏa nắng, cười tươi rạng rỡ mỗi ngày nha!',
  },
  {
    id: 'mercury',
    name: 'Sao Thủy',
    emoji: '🪨',
    color: '#94a3b8',
    fact: 'Hành tinh nhỏ nhắn chạy nhanh nhất quanh Mặt Trời!',
    blessing: 'Chúc Messi chạy nhảy thật khỏe mạnh, lanh lợi và siêu năng động!',
  },
  {
    id: 'venus',
    name: 'Sao Kim',
    emoji: '🌕',
    color: '#fbbf24',
    fact: 'Hành tinh sáng lấp lánh nhất trên bầu trời!',
    blessing: 'Chúc Messi lúc nào cũng thông minh, sáng dạ và đáng yêu nhất nhà!',
  },
  {
    id: 'earth',
    name: 'Trái Đất',
    emoji: '🌍',
    color: '#38bdf8',
    fact: 'Ngôi nhà xanh tuyệt đẹp của bé Messi và gia đình!',
    blessing: 'Chúc Messi tuổi lên 5 thật ngoan ngoãn, hay ăn chóng lớn và luôn hạnh phúc!',
  },
  {
    id: 'mars',
    name: 'Sao Hỏa',
    emoji: '🔴',
    color: '#f97316',
    fact: 'Hành tinh Đỏ nổi tiếng nơi các tàu vũ trụ khám phá!',
    blessing: 'Chúc phi hành gia nhí Messi luôn dũng cảm và thích khám phá thật nhiều điều hay!',
  },
  {
    id: 'jupiter',
    name: 'Sao Mộc',
    emoji: '🟠',
    color: '#fb923c',
    fact: 'Hành tinh khổng lồ to lớn nhất Hệ Mặt Trời!',
    blessing: 'Chúc ước mơ của Messi thật to lớn và tương lai bay cao bay xa!',
  },
  {
    id: 'saturn',
    name: 'Sao Thổ',
    emoji: '🪐',
    color: '#eab308',
    fact: 'Hành tinh có chiếc vòng lấp lánh đẹp nhất vũ trụ!',
    blessing: 'Chúc Messi có thật nhiều bộ LEGO xịn sò để lắp tàu vũ trụ và hành tinh nha!',
  },
  {
    id: 'neptune',
    name: 'Sao Hải Vương',
    emoji: '🔵',
    color: '#60a5fa',
    fact: 'Hành tinh xanh thẳm xa tít tắp ngoài vũ trụ!',
    blessing: 'Chúc Messi luôn bình an và được cả nhà thương yêu vô bờ bến!',
  },
];

export default function SolarSystemExplorer() {
  const [selected, setSelected] = useState(PLANETS[3]); // Start with Earth

  const handleSelect = (planet) => {
    setSelected(planet);
    playSuccessChime();
  };

  return (
    <section className="messi-card-panel solar-panel">
      <div className="solar-header">
        <Orbit size={20} />
        <h3>Khám Phá Hệ Mặt Trời Của Bé Messi</h3>
      </div>
      <p className="solar-hint">
        Messi bấm vào từng hành tinh bên dưới để xem bí mật vũ trụ và lời chúc nha! 🚀
      </p>

      <div className="planets-grid">
        {PLANETS.map((planet) => {
          const isActive = selected.id === planet.id;
          return (
            <button
              key={planet.id}
              type="button"
              className={`planet-chip ${isActive ? 'active' : ''}`}
              style={{ '--planet-color': planet.color }}
              onClick={() => handleSelect(planet)}
            >
              <span className="planet-emoji">{planet.emoji}</span>
              <span className="planet-name">{planet.name}</span>
            </button>
          );
        })}
      </div>

      <div className="planet-detail-box" style={{ '--planet-color': selected.color }}>
        <div className="planet-detail-emoji">{selected.emoji}</div>
        <div>
          <div className="planet-detail-title">{selected.name}</div>
          <div className="planet-detail-fact">{selected.fact}</div>
          <div className="planet-detail-blessing">✨ {selected.blessing}</div>
        </div>
      </div>
    </section>
  );
}
