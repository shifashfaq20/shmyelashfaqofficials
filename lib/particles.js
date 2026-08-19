// ---------------------------------------------------------------------------
// The assembly field.
//
// Every particle's start point, landing point, delay, rotation and drift are
// computed once from a fixed seed, so the scatter is identical on every reload
// and across every visitor. Nothing here touches the DOM — Assembly.jsx reads
// these numbers inside a single requestAnimationFrame loop.
// ---------------------------------------------------------------------------

/** mulberry32 — small, fast, deterministic. */
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const KINDS = [
  { kind: 'stone', weight: 0.30, size: [7, 13] },
  { kind: 'pearl', weight: 0.22, size: [6, 10] },
  { kind: 'sequin', weight: 0.28, size: [5, 9] },
  { kind: 'fleck', weight: 0.20, size: [2, 5] },
];

function pickKind(r) {
  const n = r();
  let acc = 0;
  for (const k of KINDS) {
    acc += k.weight;
    if (n <= acc) return k;
  }
  return KINDS[KINDS.length - 1];
}

/**
 * Where on the garment a stone comes to rest, in coordinates normalised to the
 * gown's bounding box (0,0 = top-left of the gown, 1,1 = bottom-right).
 * The regions trace the real construction: a dense bodice, a waist band, a
 * skirt that widens toward the floor, and a sweep along the hem.
 */
function landing(r) {
  const zone = r();

  if (zone < 0.40) {
    // Bodice — densest work, tight to the centre front.
    const t = r();
    const spread = 0.10 + t * 0.05;
    return [0.5 + (r() * 2 - 1) * spread, 0.17 + t * 0.22];
  }
  if (zone < 0.50) {
    // Waist band — a narrow horizontal run.
    return [0.5 + (r() * 2 - 1) * 0.085, 0.395 + r() * 0.035];
  }
  if (zone < 0.88) {
    // Skirt — widening trapezoid from waist to floor.
    const t = r();
    const y = 0.43 + t * 0.5;
    const halfWidth = 0.065 + 0.35 * Math.pow(t, 1.15);
    return [0.5 + (r() * 2 - 1) * halfWidth * 0.94, y];
  }
  // Hem sweep.
  const t = r();
  return [0.5 + (r() * 2 - 1) * 0.43, 0.91 + t * 0.045];
}

/**
 * @param {number} count how many particles to build
 * @param {number} seed  fixed so the layout is stable across reloads
 */
export function buildField(count, seed = 20260812) {
  const r = rng(seed);
  const bits = [];

  for (let i = 0; i < count; i++) {
    const k = pickKind(r);
    const DELAY = Math.pow(r(), 1.35) * 0.5;
    const [nx, ny] = landing(r);

    // Scatter start points on a ring around the gown, biased outward so the
    // centre stays legible at rest.
    const angle = r() * Math.PI * 2;
    const radius = 0.55 + r() * 0.62;
    const depth = r(); // 0 = far, 1 = near

    bits.push({
      kind: k.kind,
      size: k.size[0] + r() * (k.size[1] - k.size[0]),

      // landing point, normalised to the gown box
      nx,
      ny,

      // start point, normalised to the stage box (from centre)
      ux: Math.cos(angle) * radius,
      uy: Math.sin(angle) * radius * 0.86,

      // depth drives scale and resting opacity
      depth,
      scaleStart: 0.5 + depth * 1.15,
      scaleEnd: 0.72 + depth * 0.38,
      opacityStart: 0.34 + depth * 0.42,

      // each stone travels a curved path, not a straight line
      curve: (r() * 2 - 1) * 0.36,

      // Staggered arrivals — nothing lands in unison. Travel time is capped so
      // that delay + span can never exceed 1: every stone must be fully seated
      // by the end of the scroll track, or the hero ends half-built.
      delay: DELAY,
      span: Math.min(0.34 + r() * 0.22, 1 - DELAY),

      // rotation snaps to a plausible setting angle on arrival
      rotStart: r() * 720 - 360,
      rotEnd: Math.round((r() * 90 - 45) / 15) * 15,

      // ambient drift and shimmer while unassembled
      driftAmp: 6 + r() * 16,
      driftSpeed: 0.16 + r() * 0.3,
      driftPhase: r() * Math.PI * 2,
      shimmerSpeed: 0.5 + r() * 1.1,
      shimmerPhase: r() * Math.PI * 2,

      lit: false,
    });
  }

  // Draw order: far particles first so near ones overlap them.
  bits.sort((a, b) => a.depth - b.depth);
  return bits;
}

export const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
