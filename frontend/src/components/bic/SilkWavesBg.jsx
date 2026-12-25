// Flowing Golden & Cyan-Teal Silk Light Waves + Ornate Gala Corner Filigree + Floating BIC Petals + Starbursts
// Rich, luminous, never-empty luxury background shared across all scenes.

const CYAN_LINES = Array.from({ length: 14 }, (_, i) => i);
const GOLD_LINES = Array.from({ length: 12 }, (_, i) => i);

const STARBURSTS = [
  { left: '8%', top: '47%', size: 18, delay: '0s', gold: false },
  { left: '16%', top: '18%', size: 13, delay: '1.2s', gold: true },
  { left: '5%', top: '26%', size: 11, delay: '2.4s', gold: true },
  { left: '4%', top: '58%', size: 16, delay: '2.1s', gold: false },
  { left: '20%', top: '64%', size: 14, delay: '0.6s', gold: true },
  { left: '88%', top: '39%', size: 18, delay: '1.8s', gold: false },
  { left: '95%', top: '24%', size: 14, delay: '0.4s', gold: true },
  { left: '97%', top: '61%', size: 22, delay: '0.9s', gold: true },
  { left: '84%', top: '76%', size: 15, delay: '2.6s', gold: false },
  { left: '72%', top: '18%', size: 12, delay: '1.5s', gold: true },
];

export default function SilkWavesBg() {
  return (
    <div className="bic-silk-bg" aria-hidden="true">
      {/* Subtle Top-Left & Top-Right Golden Stage Glows */}
      <span className="gala-ambient-beam beam-tl" />
      <span className="gala-ambient-beam beam-tr" />

      {/* Ornate Golden Gala Viewport Corner Ornaments */}
      <div className="gala-page-frame">
        <span className="gala-corner gc-tl" />
        <span className="gala-corner gc-tr" />
        <span className="gala-corner gc-bl" />
        <span className="gala-corner gc-br" />
      </div>

      {/* Floating Translucent BIC 4-Petal Emblem Silhouettes in Left & Right Margins */}
      <div className="floating-bic-motif motif-left">
        <span className="motif-petal mp1" />
        <span className="motif-petal mp2" />
        <span className="motif-petal mp3" />
        <span className="motif-petal mp4" />
      </div>
      <div className="floating-bic-motif motif-right">
        <span className="motif-petal mp1" />
        <span className="motif-petal mp2" />
        <span className="motif-petal mp3" />
        <span className="motif-petal mp4" />
      </div>

      {/* 4-Pointed Glowing Starbursts */}
      {STARBURSTS.map((s, idx) => (
        <span
          key={idx}
          className={`silk-starburst ${s.gold ? 'gold' : 'cyan'}`}
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* Flowing Silk Light Ribbons along Bottom Horizon */}
      <svg
        className="silk-waves-svg"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="silkCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38e8d4" stopOpacity="0.14" />
            <stop offset="30%" stopColor="#2dd4bf" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="silkGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
            <stop offset="38%" stopColor="#f5c86b" stopOpacity="0.36" />
            <stop offset="72%" stopColor="#ffc20e" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffe082" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <g className="silk-group-cyan">
          {CYAN_LINES.map((i) => {
            const dy = i * 9;
            const d = `M -60 ${250 + dy * 0.7} C 260 ${80 + dy}, 540 ${340 - dy * 0.5}, 860 ${170 + dy * 0.65} C 1120 ${40 + dy * 0.8}, 1290 ${260 - dy * 0.3}, 1500 ${130 + dy * 0.5}`;
            return (
              <path
                key={`c-${i}`}
                d={d}
                fill="none"
                stroke="url(#silkCyan)"
                strokeWidth={i % 4 === 0 ? '1.35' : '0.85'}
                opacity={0.78 - i * 0.038}
              />
            );
          })}
        </g>

        <g className="silk-group-gold">
          {GOLD_LINES.map((i) => {
            const dy = i * 10;
            const d = `M -60 ${130 + dy * 0.8} C 240 ${300 - dy * 0.5}, 560 ${90 + dy * 0.7}, 900 ${265 - dy * 0.4} C 1140 ${380 - dy * 0.6}, 1310 ${150 + dy * 0.6}, 1500 ${230 + dy * 0.4}`;
            return (
              <path
                key={`g-${i}`}
                d={d}
                fill="none"
                stroke="url(#silkGold)"
                strokeWidth={i % 3 === 0 ? '1.3' : '0.8'}
                opacity={0.72 - i * 0.04}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
