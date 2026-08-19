'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { rng } from '@/lib/particles';
import { useInView, useReducedMotion } from '@/lib/useMotion';

// ---------------------------------------------------------------------------
// One scroll loop for the whole page.
//
// Everything that reacts to scroll outside the hero — the thread down the left
// gutter and any element carrying data-parallax — is driven from this single
// requestAnimationFrame loop, so there is exactly one layout read per frame no
// matter how many things are moving.
// ---------------------------------------------------------------------------

export function ScrollFX() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const root = document.documentElement;
    const layers = Array.from(document.querySelectorAll('[data-parallax]'));
    const rails = Array.from(document.querySelectorAll('[data-progress]'));
    let raf = 0;
    let last = -1;

    const frame = () => {
      raf = requestAnimationFrame(frame);

      // --- one read ---
      const y = window.scrollY;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const p = Math.min(1, y / max);
      if (Math.abs(p - last) < 0.0004) return;
      last = p;

      // --- writes ---
      root.style.setProperty('--scroll', p.toFixed(4));

      const vh = window.innerHeight;

      // Rails fill as their section passes the middle of the screen.
      for (const el of rails) {
        const rect = el.getBoundingClientRect();
        const fill = Math.max(
          0,
          Math.min(1, (vh * 0.72 - rect.top) / Math.max(1, rect.height * 0.82))
        );
        el.style.setProperty('--fill', fill.toFixed(3));
      }

      for (const el of layers) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) continue;
        const depth = parseFloat(el.dataset.parallax) || 0.1;
        const centred = (rect.top + rect.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(centred * depth * -100).toFixed(
          1
        )}px, 0)`;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return null;
}

/** The gold thread down the left gutter, stitching itself as the page scrolls. */
export function ScrollThread() {
  return (
    <div className="thread" aria-hidden="true">
      <span className="thread__fill" />
    </div>
  );
}

/**
 * Gold dust. Twelve specks drifting behind everything, seeded so they sit in
 * the same places on every load. Pure CSS animation — no JS runs for these.
 */
export function Motes({ count = 14 }) {
  const reduced = useReducedMotion();

  const motes = useMemo(() => {
    const r = rng(48271);
    return Array.from({ length: count }, () => ({
      left: r() * 100,
      top: r() * 100,
      size: 2 + r() * 5,
      dur: 18 + r() * 26,
      delay: -r() * 30,
      drift: (r() * 2 - 1) * 60,
      rise: -(60 + r() * 120),
    }));
  }, [count]);

  if (reduced) return null;

  return (
    <div className="motes" aria-hidden="true">
      {motes.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            '--dur': `${m.dur}s`,
            '--delay': `${m.delay}s`,
            '--drift': `${m.drift}px`,
            '--rise': `${m.rise}px`,
          }}
        />
      ))}
    </div>
  );
}

/** A ribbon of technique names running slowly across the page. */
export function Marquee({ items, speed = 46 }) {
  const line = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__row" style={{ '--speed': `${speed}s` }}>
        {line.map((word, i) => (
          <span className="marquee__word" key={i}>
            {word}
            <i className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** A number that counts up the first time it is scrolled into view. */
export function CountUp({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setN(to);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref} className="tally">
      {n}
      {suffix}
    </span>
  );
}
