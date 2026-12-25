import { useMemo } from 'react';

// Exact 41-Piece Voronoi Stained-Glass Mosaic forming the number "12"
// 16 pieces inside digit "1" + 25 pieces inside digit "2" = 41 interactive pieces!

// Clean bold geometric SVG silhouettes for "1" and "2" in viewBox 0 0 460 280
const DIGIT_1_PATH =
  'M 122 22 L 182 22 L 182 258 L 122 258 L 122 92 L 94 114 L 64 68 Z';

const DIGIT_2_PATH =
  'M 218 96 C 218 42, 260 16, 316 16 C 374 16, 412 46, 412 96 C 412 132, 392 158, 344 188 L 302 212 L 414 212 L 414 258 L 216 258 L 216 218 L 310 156 C 344 134, 354 118, 354 98 C 354 74, 338 62, 314 62 C 288 62, 272 76, 268 104 Z';

// 16 seed centers inside digit "1" ordered strictly LEFT -> RIGHT (starting at the leftmost tip #1!)
const SEEDS_1 = [
  [92, 96],   // #1: leftmost bottom tip of "1"
  [104, 72],  // #2: leftmost upper slant of "1"
  [132, 74],  // #3
  [136, 174], // #4
  [136, 208], // #5
  [136, 242], // #6
  [138, 140], // #7
  [142, 108], // #8
  [146, 40],  // #9
  [164, 78],  // #10
  [166, 180], // #11
  [168, 114], // #12
  [168, 146], // #13
  [168, 212], // #14
  [168, 244], // #15
  [172, 46],  // #16
].sort((a, b) => (Math.abs(a[0] - b[0]) > 14 ? a[0] - b[0] : a[1] - b[1]));

// 25 seed centers inside digit "2" ordered cleanly LEFT -> RIGHT (pieces #17..#41)
const SEEDS_2 = [
  [234, 246],
  [242, 224],
  [244, 76],
  [256, 194],
  [264, 48],
  [268, 242],
  [272, 206],
  [288, 168],
  [288, 220],
  [298, 36],
  [300, 192],
  [302, 238],
  [324, 148],
  [328, 174],
  [334, 36],
  [334, 238],
  [354, 76],
  [354, 154],
  [368, 46],
  [368, 238],
  [376, 128],
  [386, 98],
  [392, 68],
  [396, 116],
  [398, 238],
].sort((a, b) => (Math.abs(a[0] - b[0]) > 14 ? a[0] - b[0] : a[1] - b[1]));

// Sutherland-Hodgman polygon clipping by half-plane (ax + by <= c)
function clipPolygonByHalfPlane(poly, a, b, c) {
  if (poly.length === 0) return [];
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const curr = poly[i];
    const prev = poly[(i + poly.length - 1) % poly.length];
    const currDist = a * curr[0] + b * curr[1] - c;
    const prevDist = a * prev[0] + b * prev[1] - c;
    const currIn = currDist <= 0;
    const prevIn = prevDist <= 0;

    if (currIn !== prevIn) {
      const t = prevDist / (prevDist - currDist);
      out.push([prev[0] + t * (curr[0] - prev[0]), prev[1] + t * (curr[1] - prev[1])]);
    }
    if (currIn) {
      out.push(curr);
    }
  }
  return out;
}

function buildVoronoiPolygons(seeds, bounds) {
  const [minX, minY, maxX, maxY] = bounds;
  const baseBox = [
    [minX, minY],
    [maxX, minY],
    [maxX, maxY],
    [minX, maxY],
  ];

  return seeds.map((site, idx) => {
    let cell = baseBox;
    for (let j = 0; j < seeds.length; j++) {
      if (j === idx) continue;
      const other = seeds[j];
      const a = other[0] - site[0];
      const b = other[1] - site[1];
      const midX = (site[0] + other[0]) / 2;
      const midY = (site[1] + other[1]) / 2;
      const c = a * midX + b * midY;
      cell = clipPolygonByHalfPlane(cell, a, b, c);
      if (cell.length === 0) break;
    }
    const d =
      cell.length > 2
        ? `M ${cell.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} Z`
        : '';
    return {
      d,
      cx: site[0],
      cy: site[1],
    };
  });
}

// Slight organic tonal variation for unlit stained-glass facets
const UNLIT_SHADES = [
  'rgba(18, 72, 66, 0.78)',
  'rgba(28, 86, 74, 0.76)',
  'rgba(48, 92, 72, 0.72)',
  'rgba(34, 78, 68, 0.78)',
  'rgba(62, 98, 74, 0.7)',
];

const LIT_GRADIENTS = ['url(#goldShard1)', 'url(#goldShard2)', 'url(#goldShard3)'];

export default function MosaicTwelve({ wishByPiece, onSelectPiece }) {
  const { cells1, cells2 } = useMemo(() => {
    const c1 = buildVoronoiPolygons(SEEDS_1, [50, 10, 200, 270]).map((cell, i) => ({
      ...cell,
      pieceIndex: i + 1,
    }));
    const c2 = buildVoronoiPolygons(SEEDS_2, [205, 10, 430, 270]).map((cell, i) => ({
      ...cell,
      pieceIndex: 17 + i,
    }));
    return { cells1: c1, cells2: c2 };
  }, []);

  const renderCells = (cells, clipId) => (
    <g clipPath={`url(#${clipId})`}>
      {cells.map((cell) => {
        const wish = wishByPiece.get(cell.pieceIndex);
        const isLit = Boolean(wish);
        const fill = isLit
          ? LIT_GRADIENTS[cell.pieceIndex % LIT_GRADIENTS.length]
          : UNLIT_SHADES[cell.pieceIndex % UNLIT_SHADES.length];

        return (
          <path
            key={cell.pieceIndex}
            d={cell.d}
            fill={fill}
            className={`mosaic-piece ${isLit ? 'is-lit' : 'is-unlit'}`}
            onClick={() => onSelectPiece(cell.pieceIndex, wish || null)}
            role="button"
            tabIndex={0}
            aria-label={
              isLit
                ? `Mảnh ghép ${cell.pieceIndex}: lời chúc từ ${wish.author}`
                : `Mảnh ghép ${cell.pieceIndex}: bấm để gửi điều ước`
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectPiece(cell.pieceIndex, wish || null);
              }
            }}
          >
            <title>
              {isLit
                ? `#${cell.pieceIndex} • ${wish.author}: "${wish.text}"`
                : `Mảnh ghép #${cell.pieceIndex} — Bấm để gửi điều ước tuổi mới!`}
            </title>
          </path>
        );
      })}
    </g>
  );

  return (
    <div className="mosaic-twelve-wrap">
      <svg
        className="mosaic-twelve-svg"
        viewBox="50 6 382 266"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="clip-digit-1">
            <path d={DIGIT_1_PATH} />
          </clipPath>
          <clipPath id="clip-digit-2">
            <path d={DIGIT_2_PATH} />
          </clipPath>

          <linearGradient id="goldShard1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff8d6" />
            <stop offset="45%" stopColor="#ffd24c" />
            <stop offset="100%" stopColor="#e59a16" />
          </linearGradient>
          <linearGradient id="goldShard2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffe899" />
            <stop offset="50%" stopColor="#ffc20e" />
            <stop offset="100%" stopColor="#d9870c" />
          </linearGradient>
          <linearGradient id="goldShard3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5b027" />
            <stop offset="55%" stopColor="#ffe07d" />
            <stop offset="100%" stopColor="#fff5cc" />
          </linearGradient>

          <linearGradient id="outlineGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="50%" stopColor="#e5b84b" />
            <stop offset="100%" stopColor="#fce49c" />
          </linearGradient>
        </defs>

        {/* Soft ambient glow behind the number 12 */}
        <path
          d={DIGIT_1_PATH}
          fill="none"
          stroke="rgba(255, 214, 102, 0.32)"
          strokeWidth="10"
          filter="blur(6px)"
        />
        <path
          d={DIGIT_2_PATH}
          fill="none"
          stroke="rgba(255, 214, 102, 0.32)"
          strokeWidth="10"
          filter="blur(6px)"
        />

        {/* 41 Interactive Voronoi Shards */}
        {renderCells(cells1, 'clip-digit-1')}
        {renderCells(cells2, 'clip-digit-2')}

        {/* Crisp Metallic Gold Outer Border */}
        <path
          d={DIGIT_1_PATH}
          fill="none"
          stroke="url(#outlineGold)"
          strokeWidth="3.2"
          strokeLinejoin="round"
          pointerEvents="none"
        />
        <path
          d={DIGIT_2_PATH}
          fill="none"
          stroke="url(#outlineGold)"
          strokeWidth="3.2"
          strokeLinejoin="round"
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}
