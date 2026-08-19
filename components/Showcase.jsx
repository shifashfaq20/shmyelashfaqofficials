'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DRESSES } from '@/lib/dresses';
import { useReducedMotion } from '@/lib/useMotion';
import { Assemble, Stitch } from './Motion';

const HOLD = 6000; // how long each piece holds before the next one comes up

export default function Showcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const railRef = useRef(null);
  const touchX = useRef(0);

  const go = useCallback(
    (delta) => setI((n) => (n + delta + DRESSES.length) % DRESSES.length),
    []
  );

  // Advance on its own until someone takes over.
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => go(1), HOLD);
    return () => clearInterval(id);
  }, [paused, reduced, go]);

  // Arrow keys work whenever the showcase is on screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    let onScreen = false;
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    const onKey = (e) => {
      if (!onScreen) return;
      if (document.querySelector('.lb')) return; // the lightbox owns the keys
      if (e.key === 'ArrowRight') {
        setPaused(true);
        go(1);
      }
      if (e.key === 'ArrowLeft') {
        setPaused(true);
        go(-1);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      document.removeEventListener('keydown', onKey);
    };
  }, [go]);

  // Keep the active thumbnail in view on the rail.
  useEffect(() => {
    const rail = railRef.current;
    const active = rail?.children[i];
    if (!rail || !active) return;
    const target =
      active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2;
    rail.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' });
  }, [i, reduced]);

  const piece = DRESSES[i];

  const enquire = () => {
    window.dispatchEvent(
      new CustomEvent('sa:enquire', { detail: { piece: piece.name } })
    );
    document.getElementById('book')?.scrollIntoView({ block: 'start' });
  };

  return (
    <section className="band band--dark showcase" id="showcase">
      <div className="shell">
        <Stitch label="03 — On the floor" />
        <div className="band__head">
          <div>
            <p className="eyebrow">One at a time</p>
            <Assemble as="h2" className="h-display" seed={61} text="Look closer" />
          </div>
          <p className="band__note">
            Use the arrows, the keyboard, or tap a piece below. It moves on by
            itself until you take over.
          </p>
        </div>
      </div>

      <div
        className="showcase__stage"
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onTouchStart={(e) => {
          touchX.current = e.changedTouches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="showcase__frames">
          {DRESSES.map((d, n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={d.id}
              className={`showcase__frame ${n === i ? 'is-on' : ''}`}
              src={d.frames[0].src}
              alt={n === i ? d.frames[0].alt : ''}
              aria-hidden={n !== i}
              width="1200"
              height="1600"
              loading={n === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </div>

        <button
          className="showcase__arrow showcase__arrow--prev"
          type="button"
          onClick={() => {
            setPaused(true);
            go(-1);
          }}
          aria-label="Previous piece"
        >
          &#8592;
        </button>
        <button
          className="showcase__arrow showcase__arrow--next"
          type="button"
          onClick={() => {
            setPaused(true);
            go(1);
          }}
          aria-label="Next piece"
        >
          &#8594;
        </button>

        <div className="showcase__card" key={piece.id}>
          <p className="showcase__count">
            {String(i + 1).padStart(2, '0')} / {String(DRESSES.length).padStart(2, '0')}
          </p>
          <h3 className="showcase__name">{piece.name}</h3>
          <p className="showcase__cat">{piece.category}</p>
          <dl className="showcase__specs">
            <div>
              <dt>Fabric</dt>
              <dd>{piece.fabric}</dd>
            </div>
            <div>
              <dt>Embellishment</dt>
              <dd>{piece.work}</dd>
            </div>
            <div>
              <dt>Handwork</dt>
              <dd>{piece.hours}</dd>
            </div>
          </dl>
          <button className="btn btn--gilt" type="button" onClick={enquire}>
            Enquire about {piece.name}
          </button>
        </div>

        {!reduced && !paused && (
          <span className="showcase__timer" key={`t-${i}`} aria-hidden="true" />
        )}
      </div>

      <div className="showcase__rail" ref={railRef} role="tablist" aria-label="Pieces">
        {DRESSES.map((d, n) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={n === i}
            className={`showcase__thumb ${n === i ? 'is-on' : ''}`}
            onClick={() => {
              setPaused(true);
              setI(n);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={d.frames[0].src}
              alt=""
              width="1200"
              height="1600"
              loading="lazy"
            />
            <span>{d.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
