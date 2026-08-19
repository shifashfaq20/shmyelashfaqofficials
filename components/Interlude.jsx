'use client';

import { useMemo } from 'react';
import { rng } from '@/lib/particles';

// ---------------------------------------------------------------------------
// An ambient motion band: warm light drifting across the dark, and gold threads
// that draw themselves across the frame and fade.
//
// Everything here is drawn in the browser — a few hundred bytes of SVG rather
// than a video file. It costs nothing to load, works offline, and cannot be
// mistaken for a photograph of the atelier's actual work.
// ---------------------------------------------------------------------------

const THREADS = 7;

export default function Interlude() {
  const threads = useMemo(() => {
    const r = rng(90210);
    return Array.from({ length: THREADS }, (_, i) => {
      const y = 60 + i * 90 + r() * 40;
      const lift = 60 + r() * 120;
      return {
        d: `M -80 ${y} C ${300 + r() * 200} ${y - lift}, ${700 + r() * 220} ${
          y + lift
        }, 1300 ${y - 40 + r() * 80}`,
        dur: 9 + r() * 7,
        delay: -r() * 12,
        width: 0.6 + r() * 1.3,
      };
    });
  }, []);

  return (
    <section className="interlude" aria-label="Atelier interlude">
      <div className="interlude__light" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <svg
        className="interlude__threads"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="threadGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a87e2e" stopOpacity="0" />
            <stop offset="35%" stopColor="#e8c86a" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#f4e0a8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#a87e2e" stopOpacity="0" />
          </linearGradient>
        </defs>

        {threads.map((t, i) => (
          <path
            key={i}
            className="interlude__thread"
            d={t.d}
            stroke="url(#threadGold)"
            strokeWidth={t.width}
            fill="none"
            style={{
              '--dur': `${t.dur}s`,
              '--delay': `${t.delay}s`,
            }}
          />
        ))}
      </svg>

      <div className="interlude__copy">
        <p className="eyebrow">The handwork</p>
        <p className="interlude__line">
          Nothing here is machine-embroidered. Every stone is placed by a hand
          that has placed thousands before it.
        </p>
      </div>
    </section>
  );
}
