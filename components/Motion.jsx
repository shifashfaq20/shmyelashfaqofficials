'use client';

import { Fragment, useMemo, useRef } from 'react';
import { rng } from '@/lib/particles';
import { useInView, useReducedMotion } from '@/lib/useMotion';

/**
 * Heading that assembles from scattered letterforms — the hero's vocabulary at
 * a lower intensity. The spans are hidden from assistive tech; the wrapper
 * carries the readable label.
 */
export function Assemble({ text, as: Tag = 'h2', className = '', seed = 7, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();

  const words = useMemo(() => {
    const r = rng(seed * 9781 + text.length);
    let n = 0;
    return text.split(' ').map((word) =>
      Array.from(word).map((ch) => ({
        ch,
        i: n++,
        dx: (r() * 2 - 1) * 30,
        dy: (r() * 2 - 1) * 24,
        rz: (r() * 2 - 1) * 16,
        sc: 0.9 + r() * 0.18,
      }))
    );
  }, [text, seed]);

  if (reduced) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={`asm ${inView ? 'in' : ''} ${className}`}
      aria-label={text}
      {...rest}
    >
      {words.map((word, w) => (
        <Fragment key={w}>
          <span className="asm__w" aria-hidden="true">
            {word.map((c) => (
              <span
                key={c.i}
                className="asm__c"
                style={{
                  '--dx': `${c.dx}px`,
                  '--dy': `${c.dy}px`,
                  '--rz': `${c.rz}deg`,
                  '--sc': c.sc,
                  '--i': c.i,
                }}
              >
                {c.ch}
              </span>
            ))}
          </span>
          {/* a real text node between inline-blocks, so words keep their space */}
          {w < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Quiet fade-and-rise for blocks of copy. */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <Tag
      ref={ref}
      className={`rv ${inView ? 'in' : ''} ${className}`}
      style={{ '--rv-delay': `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** A section divider drawn as a thread stitching across the viewport. */
export function Stitch({ label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { rootMargin: '0px 0px -8% 0px' });

  return (
    <div ref={ref} className={`stitch ${inView ? 'in' : ''}`} aria-hidden="true">
      <div className="stitch__clip">
        <svg viewBox="0 0 1200 8" preserveAspectRatio="none" focusable="false">
          <path d="M0 4 H1200" />
        </svg>
      </div>
      {label ? <span className="stitch__label">{label}</span> : null}
    </div>
  );
}
