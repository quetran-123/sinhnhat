import logoMarkLight from '../../assets/bic-mark-light.png';

const DIAMOND_COUNT = 36;
const TICK_COUNT = 72;

export default function OpeningEmblem12() {
  const diamonds = Array.from({ length: DIAMOND_COUNT }, (_, i) => (i * 360) / DIAMOND_COUNT);
  const ticks = Array.from({ length: TICK_COUNT }, (_, i) => (i * 360) / TICK_COUNT);

  return (
    <div className="opening-emblem-wrap" aria-label="BIC Cửu Long — Mừng Sinh Nhật 12 Năm (2015 - 2027)">
      {/* Official White-on-Dark BIC Cửu Long Header Lockup */}
      <div className="opening-bic-lockup">
        <img src={logoMarkLight} alt="BIC" className="opening-bic-mark" />
        <span className="opening-bic-branch">CỬU LONG</span>
      </div>

      {/* Luxury Celestial Golden "12" Dial */}
      <div className="opening-dial-box">
        <svg
          className="opening-dial-svg"
          viewBox="0 0 420 420"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Brushed metallic champagne-gold gradient for giant "12" */}
            <linearGradient id="goldNum12Grad" x1="15%" y1="5%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FFF6D2" />
              <stop offset="32%" stopColor="#F8D179" />
              <stop offset="68%" stopColor="#E6A942" />
              <stop offset="100%" stopColor="#FFF0B8" />
            </linearGradient>

            {/* Hairline ring gold gradient */}
            <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFEFA8" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#D69B3A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity="0.9" />
            </linearGradient>

            {/* Subtle radial inner aura */}
            <radialGradient id="dialInnerAura" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#0e7b74" stopOpacity="0.55" />
              <stop offset="68%" stopColor="#043f41" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#022628" stopOpacity="0" />
            </radialGradient>

            <filter id="goldSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Top curved arc path for "MỪNG SINH NHẬT" */}
            <path
              id="dialTopArc"
              d="M 88,210 A 122,122 0 0,1 332,210"
              fill="none"
            />
          </defs>

          {/* Soft inner emerald spotlight */}
          <circle cx="210" cy="210" r="168" fill="url(#dialInnerAura)" />

          {/* Slowly rotating outer diamond ring (36 golden diamonds) */}
          <g className="dial-orbit-slow">
            {diamonds.map((deg) => (
              <polygon
                key={`d-${deg}`}
                points="210,16 213.2,24 210,32 206.8,24"
                fill="#F7D37A"
                opacity="0.88"
                transform={`rotate(${deg} 210 210)`}
              />
            ))}
          </g>

          {/* Outer & inner metallic gold hairline circles */}
          <circle cx="210" cy="210" r="174" fill="none" stroke="url(#goldRimGrad)" strokeWidth="1.2" opacity="0.85" />
          <circle cx="210" cy="210" r="164" fill="none" stroke="url(#goldRimGrad)" strokeWidth="0.9" opacity="0.55" />
          <circle cx="210" cy="210" r="134" fill="none" stroke="url(#goldRimGrad)" strokeWidth="1.1" opacity="0.65" />

          {/* Fine watch-bezel tick marks */}
          <g className="dial-ticks-counter">
            {ticks.map((deg, idx) => {
              const isMajor = idx % 6 === 0;
              return (
                <line
                  key={`t-${deg}`}
                  x1="210"
                  y1={isMajor ? '77' : '79'}
                  x2="210"
                  y2={isMajor ? '85' : '83'}
                  stroke="#F7D37A"
                  strokeWidth={isMajor ? '1.2' : '0.7'}
                  opacity={isMajor ? '0.75' : '0.42'}
                  transform={`rotate(${deg} 210 210)`}
                />
              );
            })}
          </g>

          {/* Horizontal & bottom cardinal axis ticks (matching Image 1) */}
          <line x1="50" y1="210" x2="78" y2="210" stroke="#FFE599" strokeWidth="1.4" opacity="0.85" />
          <line x1="342" y1="210" x2="370" y2="210" stroke="#FFE599" strokeWidth="1.4" opacity="0.85" />
          <line x1="210" y1="354" x2="210" y2="386" stroke="#FFE599" strokeWidth="1.4" opacity="0.85" />

          {/* Curved top arc text: MỪNG SINH NHẬT */}
          <text className="dial-arc-text">
            <textPath href="#dialTopArc" startOffset="50%" textAnchor="middle">
              ✦{'\u00A0\u00A0'}MỪNG{'\u00A0\u00A0'}SINH{'\u00A0\u00A0'}NHẬT{'\u00A0\u00A0'}✦
            </textPath>
          </text>

          {/* Giant Metallic-Gold "12" */}
          <text
            x="204"
            y="268"
            textAnchor="middle"
            className="dial-giant-12"
            fill="url(#goldNum12Grad)"
            filter="url(#goldSoftGlow)"
          >
            12
          </text>

          {/* "N Ă M" inside bottom of inner ring */}
          <text x="210" y="318" textAnchor="middle" className="dial-nam-text">
            N{'\u00A0'}Ă{'\u00A0'}M
          </text>

          {/* "2015  |  2027" at bottom outer rim */}
          <text x="176" y="374" textAnchor="middle" className="dial-year-text">
            2015
          </text>
          <text x="244" y="374" textAnchor="middle" className="dial-year-text">
            2027
          </text>

          {/* 3 Luminous 4-Pointed Starburst Glints on the Rim */}
          <g className="dial-glint glint-1" transform="translate(242, 38)">
            <path d="M 0,-18 Q 1.5,-1.5 18,0 Q 1.5,1.5 0,18 Q -1.5,1.5 -18,0 Q -1.5,-1.5 0,-18 Z" fill="#FFF7D6" filter="url(#goldSoftGlow)" />
          </g>
          <g className="dial-glint glint-2" transform="translate(62, 296)">
            <path d="M 0,-16 Q 1.4,-1.4 16,0 Q 1.4,1.4 0,16 Q -1.4,1.4 -16,0 Q -1.4,-1.4 0,-16 Z" fill="#FFF7D6" filter="url(#goldSoftGlow)" />
          </g>
          <g className="dial-glint glint-3" transform="translate(342, 314)">
            <path d="M 0,-17 Q 1.4,-1.4 17,0 Q 1.4,1.4 0,17 Q -1.4,1.4 -17,0 Q -1.4,-1.4 0,-17 Z" fill="#FFF7D6" filter="url(#goldSoftGlow)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
