// The garment the stones land on. Drawn rather than photographed so the
// assembly can hold at any size, on any connection, without a loading state.
//
// Opacity of each layer is driven by CSS custom properties written once per
// frame by Assembly.jsx: --p (overall progress), --pd (detail progress).

const MOTIFS = [
  { x: 172, y: 176, s: 0.62, r: -8 },
  { x: 214, y: 214, s: 0.55, r: 12 },
  { x: 200, y: 318, s: 0.48, r: 0 },
  { x: 142, y: 452, s: 0.9, r: -22 },
  { x: 258, y: 470, s: 0.86, r: 18 },
  { x: 112, y: 616, s: 1.05, r: -34 },
  { x: 292, y: 628, s: 1.0, r: 30 },
  { x: 200, y: 560, s: 0.78, r: 4 },
];

const BOTEH =
  'M12 0c8 6 12 14 10 22s-10 12-16 8s-6-12-1-15c4-2 9 0 9 4c0 3-3 5-5 3';

export default function Gown() {
  return (
    <svg
      className="gown__svg"
      viewBox="0 0 400 780"
      role="img"
      aria-label="A couture gown assembling from scattered embellishments"
      focusable="false"
    >
      <defs>
        <linearGradient id="cloth" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#F3ECDD" />
          <stop offset="42%" stopColor="#EBE1CD" />
          <stop offset="100%" stopColor="#DFD2B8" />
        </linearGradient>
        <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C79A38" />
          <stop offset="48%" stopColor="#8A6A22" />
          <stop offset="100%" stopColor="#5A4315" />
        </linearGradient>
        <radialGradient id="candle" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#C79A38" stopOpacity="0.22" />
          <stop offset="62%" stopColor="#C79A38" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#C79A38" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* candlelight behind the garment, warming as the piece resolves */}
      <ellipse className="gown__glow" cx="200" cy="380" rx="196" ry="352" fill="url(#candle)" />

      <g className="gown__body">
        {/* silhouette: strapless sweetheart bodice, cinched waist, swept skirt */}
        <path
          className="gown__cloth"
          d="M141 128c19-22 47-16 59 13c12-29 40-35 59-13c3 66-8 122-21 174c54 70 98 218 113 404c5 20-23 36-51 40c-60 8-140 8-200 0c-28-4-56-20-51-40c15-186 59-334 113-404c-13-52-24-108-21-174Z"
          fill="url(#cloth)"
        />
        <path
          className="gown__edge"
          d="M141 128c19-22 47-16 59 13c12-29 40-35 59-13c3 66-8 122-21 174c54 70 98 218 113 404c5 20-23 36-51 40c-60 8-140 8-200 0c-28-4-56-20-51-40c15-186 59-334 113-404c-13-52-24-108-21-174Z"
          fill="none"
          stroke="url(#gilt)"
          strokeWidth="1.3"
        />
      </g>

      {/* construction lines and handwork — the drawing the stones follow */}
      <g className="gown__detail" fill="none" stroke="url(#gilt)" strokeWidth="0.7">
        <path d="M162 302c28 10 48 10 76 0" strokeWidth="1" />
        <path d="M158 316c30 12 54 12 84 0" strokeOpacity="0.5" />
        <path d="M172 132c6 68 4 128 6 168" strokeOpacity="0.55" />
        <path d="M228 132c-6 68-4 128-6 168" strokeOpacity="0.55" />
        <path d="M186 306c-10 124-18 294-23 438" strokeOpacity="0.42" />
        <path d="M214 306c10 124 18 294 23 438" strokeOpacity="0.42" />
        <path d="M172 312c-32 118-62 288-76 430" strokeOpacity="0.34" />
        <path d="M228 312c32 118 62 288 76 430" strokeOpacity="0.34" />
        <path d="M56 690c92 26 196 26 288 0" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M60 712c92 26 188 26 280 0" strokeOpacity="0.4" />
        <path
          d="M141 141c20-14 44-9 59 13c15-22 39-27 59-13"
          strokeWidth="1"
          strokeOpacity="0.8"
        />

        {MOTIFS.map((m, i) => (
          <g
            key={i}
            transform={`translate(${m.x} ${m.y}) rotate(${m.r}) scale(${m.s}) translate(-11 -15)`}
            strokeOpacity="0.62"
          >
            <path d={BOTEH} />
          </g>
        ))}
      </g>
    </svg>
  );
}
