import { useEffect, useMemo, useState } from 'react';
import { BIC_STAFF_LIST, STAFF_BY_PIECE } from '../../utils/bicStaffData';

// Exact 41-Piece Evenly-Balanced Voronoi Stained-Glass Mosaic forming "12"
// 16 balanced facets in "1" (#1..#16, left-to-right) + 25 balanced facets in "2" (#17..#41, left-to-right)

const DIGIT_1_PATH =
  'M 122 22 L 182 22 L 182 258 L 122 258 L 122 92 L 94 114 L 64 68 Z';

const DIGIT_2_PATH =
  'M 218 96 C 218 42, 260 16, 316 16 C 374 16, 412 46, 412 96 C 412 132, 392 158, 344 188 L 302 212 L 414 212 L 414 258 L 216 258 L 216 218 L 310 156 C 344 134, 354 118, 354 98 C 354 74, 338 62, 314 62 C 288 62, 272 76, 268 104 Z';

// Evenly balanced 16 cells for "1":
// 2 spacious cells in the angled serif + 7 equal rows x 2 equal columns (14 cells) in the vertical stem!
const SEEDS_1 = [
  [92, 82],   // #1: Nguyễn Thị Thơ (left serif tip)
  [114, 62],  // #2: Trần Vận Linh (upper serif join)
  // 7 equal rows (y = 39, 73, 107, 141, 175, 209, 243) x 2 equal columns (x = 137, 167)
  [137, 39],  // #3
  [167, 39],  // #4
  [137, 73],  // #5
  [167, 73],  // #6
  [137, 107], // #7
  [167, 107], // #8
  [137, 141], // #9
  [167, 141], // #10
  [137, 175], // #11
  [167, 175], // #12
  [137, 209], // #13
  [167, 209], // #14
  [137, 242], // #15
  [167, 242], // #16
];

// Mathematically verified equal-area Lloyd's Relaxation centroids inside DIGIT_2_PATH (zero tiny slivers!)
const SEEDS_2 = [
  [234, 78],
  [256, 47],
  [260, 84],
  [289, 56],
  [294, 30],
  [327, 41],
  [359, 40],
  [361, 76],
  [388, 61],
  [394, 96],
  [363, 118],
  [389, 131],
  [337, 152],
  [362, 159],
  [322, 179],
  [288, 187],
  [257, 210],
  [232, 237],
  [273, 242],
  [299, 216],
  [316, 244],
  [342, 224],
  [362, 244],
  [389, 221],
  [398, 244],
];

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
    return { d, cx: site[0], cy: site[1] };
  });
}

// Warm metallic olive-gold & emerald stained-glass facet gradients matching reference Image 2
const UNLIT_GRADIENTS = [
  'url(#unlitFacet1)',
  'url(#unlitFacet2)',
  'url(#unlitFacet3)',
  'url(#unlitFacet4)',
];

const LIT_GRADIENTS = ['url(#goldShard1)', 'url(#goldShard2)', 'url(#goldShard3)'];

export default function MosaicTwelve({
  wishByPiece,
  onSelectPiece,
  isAllCompleted = false,
  goldWaveActive = false,
}) {
  const [hintPiece, setHintPiece] = useState(1);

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

  // Gently highlight one unlit piece every 2.4s as a subtle invitation to tap
  useEffect(() => {
    const unlitIds = [];
    for (let i = 1; i <= 41; i++) {
      if (!wishByPiece.has(i)) unlitIds.push(i);
    }
    if (unlitIds.length === 0) {
      setHintPiece(null);
      return undefined;
    }

    let pointer = 0;
    setHintPiece(unlitIds[0]);
    const timer = window.setInterval(() => {
      pointer = (pointer + 1) % unlitIds.length;
      setHintPiece(unlitIds[pointer]);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [wishByPiece]);

  const renderCells = (cells, clipId) => (
    <g clipPath={`url(#${clipId})`}>
      {cells.map((cell) => {
        const wish = wishByPiece.get(cell.pieceIndex);
        const staff = STAFF_BY_PIECE.get(cell.pieceIndex);
        const hasWish = Boolean(wish);
        const isLit = hasWish || goldWaveActive;
        const isHint = !isLit && hintPiece === cell.pieceIndex;
        const hasStaffPhoto = Boolean(staff && staff.avatarUrl) && !goldWaveActive;
        const fill = goldWaveActive
          ? LIT_GRADIENTS[cell.pieceIndex % LIT_GRADIENTS.length]
          : hasWish && wish.avatarUrl
            ? `url(#avatar-piece-${cell.pieceIndex})`
            : hasStaffPhoto
              ? `url(#staff-avatar-${cell.pieceIndex})`
              : isLit
                ? LIT_GRADIENTS[cell.pieceIndex % LIT_GRADIENTS.length]
                : UNLIT_GRADIENTS[cell.pieceIndex % UNLIT_GRADIENTS.length];
        const hasCapsule = Boolean(wish && wish.futureNote);

        return (
          <g key={cell.pieceIndex}>
            <path
              d={cell.d}
              fill={fill}
              style={
                goldWaveActive
                  ? { animationDelay: `${(cell.pieceIndex * 0.032).toFixed(3)}s` }
                  : undefined
              }
              className={`mosaic-piece ${isLit ? 'is-lit' : 'is-unlit'} ${hasWish ? 'has-avatar' : hasStaffPhoto ? 'is-staff-dim' : ''} ${isHint ? 'is-hint-pulse' : ''} ${goldWaveActive ? 'is-gold-wave' : ''}`}
              onClick={() => onSelectPiece(cell.pieceIndex, wish || null)}
              role="button"
              tabIndex={0}
              aria-label={
                hasWish
                  ? `Mảnh ghép ${cell.pieceIndex}: lời chúc từ ${wish.author}${wish.joinYear ? ` (gia nhập ${wish.joinYear})` : ''}${hasCapsule ? ' — có Cam kết 2027' : ''}`
                  : staff
                    ? `Mảnh ghép ${cell.pieceIndex} của ${staff.name} (${staff.department}) — bấm để thắp sáng`
                    : `Mảnh ghép ${cell.pieceIndex}: bấm để mở thông điệp`
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPiece(cell.pieceIndex, wish || null);
                }
              }}
            >
              <title>
                {hasWish
                  ? `#${cell.pieceIndex} • ${wish.author}${wish.joinYear ? ` (Gia nhập ${wish.joinYear})` : ''}: "${wish.text}"${hasCapsule ? ' ⏳ [Có Cam kết 2027]' : ''}`
                  : staff
                    ? `Mảnh ghép #${cell.pieceIndex} • ${staff.name} (${staff.department}) — Bấm để thắp sáng!`
                    : `Mảnh ghép #${cell.pieceIndex} — Bấm để mở thông điệp & gửi điều ước!`}
              </title>
            </path>
            {hasCapsule && (
              <circle
                cx={cell.cx}
                cy={cell.cy}
                r="3.2"
                fill="#ffffff"
                className="mosaic-capsule-spark"
                pointerEvents="none"
              />
            )}
          </g>
        );
      })}
    </g>
  );

  const allCells = useMemo(() => [...cells1, ...cells2], [cells1, cells2]);

  const avatarPatterns = useMemo(() => {
    const list = [];
    wishByPiece.forEach((wish, pieceIndex) => {
      if (wish && wish.avatarUrl) {
        const cell = allCells.find((c) => c.pieceIndex === pieceIndex);
        if (cell) {
          list.push({ pieceIndex, avatarUrl: wish.avatarUrl, cx: cell.cx, cy: cell.cy });
        }
      }
    });
    return list;
  }, [wishByPiece, allCells]);

  return (
    <div className={`mosaic-twelve-wrap ${isAllCompleted || goldWaveActive ? 'is-grand-complete' : ''}`}>
      <svg
        className={`mosaic-twelve-svg ${isAllCompleted || goldWaveActive ? 'is-grand-complete' : ''}`}
        viewBox="50 6 382 266"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {allCells.map((cell) => {
            const staff = STAFF_BY_PIECE.get(cell.pieceIndex);
            if (!staff) return null;
            const winSize = 33;
            return (
              <pattern
                key={`staff-${cell.pieceIndex}`}
                id={`staff-avatar-${cell.pieceIndex}`}
                patternUnits="userSpaceOnUse"
                x={cell.cx - winSize / 2}
                y={cell.cy - winSize / 2}
                width={winSize}
                height={winSize}
              >
                <image
                  href={staff.avatarUrl}
                  x="0"
                  y="0"
                  width={winSize}
                  height={winSize}
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>
            );
          })}
          {avatarPatterns.map(({ pieceIndex, avatarUrl, cx, cy }) => {
            const winSize = 33;
            return (
              <pattern
                key={pieceIndex}
                id={`avatar-piece-${pieceIndex}`}
                patternUnits="userSpaceOnUse"
                x={cx - winSize / 2}
                y={cy - winSize / 2}
                width={winSize}
                height={winSize}
              >
                <image
                  href={avatarUrl}
                  x="0"
                  y="0"
                  width={winSize}
                  height={winSize}
                  preserveAspectRatio="xMidYMid slice"
                />
              </pattern>
            );
          })}
          <clipPath id="clip-digit-1">
            <path d={DIGIT_1_PATH} />
          </clipPath>
          <clipPath id="clip-digit-2">
            <path d={DIGIT_2_PATH} />
          </clipPath>

          {/* Soft metallic olive-gold & emerald stained-glass unlit facets */}
          <linearGradient id="unlitFacet1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#949367" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#466c5f" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#1e4d47" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="unlitFacet2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#808b63" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#325c53" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#727b56" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id="unlitFacet3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#26544d" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#5d7861" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#a39c6d" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="unlitFacet4" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#6f805e" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#27564e" stopOpacity="0.9" />
          </linearGradient>

          {/* Radiant shimmering gold gradients for lit (filled) pieces */}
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
            <stop offset="0%" stopColor="#fff5cc" />
            <stop offset="50%" stopColor="#e8bf59" />
            <stop offset="100%" stopColor="#fce6a4" />
          </linearGradient>
        </defs>

        {/* Soft golden ambient aura behind "12" */}
        <path
          d={DIGIT_1_PATH}
          fill="none"
          stroke="rgba(255, 224, 130, 0.34)"
          strokeWidth="10"
          filter="blur(6px)"
        />
        <path
          d={DIGIT_2_PATH}
          fill="none"
          stroke="rgba(255, 224, 130, 0.34)"
          strokeWidth="10"
          filter="blur(6px)"
        />

        {/* 41 Evenly Balanced Voronoi Shards */}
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
