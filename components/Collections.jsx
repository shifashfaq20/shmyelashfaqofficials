'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, DRESSES } from '@/lib/dresses';
import { Assemble, Stitch } from './Motion';

const FILTERS = ['All', ...CATEGORIES];


export default function Collections() {
  const [filter, setFilter] = useState('All');
  const [openIndex, setOpenIndex] = useState(-1);
  const [frame, setFrame] = useState(0);
  const touchX = useRef(0);
  const gridRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  const shown = useMemo(
    () => (filter === 'All' ? DRESSES : DRESSES.filter((d) => d.category === filter)),
    [filter]
  );

  // One observer for the whole grid: tiles fly in from offset depths and lock.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const tiles = Array.from(grid.querySelectorAll('.tile'));
    if (typeof IntersectionObserver === 'undefined') {
      tiles.forEach((t) => t.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );

    tiles.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [filter]);

  const open = useCallback((i) => {
    lastFocus.current = document.activeElement;
    setFrame(0);
    setOpenIndex(i);
  }, []);

  const close = useCallback(() => {
    setOpenIndex(-1);
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  }, []);

  // Move between pieces.
  const step = useCallback(
    (delta) => {
      setFrame(0);
      setOpenIndex((i) => (i + delta + shown.length) % shown.length);
    },
    [shown.length]
  );

  // Move between photographs of the piece on screen.
  const frameCount = openIndex >= 0 ? shown[openIndex].frames.length : 1;
  const stepFrame = useCallback(
    (delta) => setFrame((f) => (f + delta + frameCount) % frameCount),
    [frameCount]
  );

  useEffect(() => {
    if (openIndex < 0) return;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') stepFrame(1);
      if (e.key === 'ArrowLeft') stepFrame(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, stepFrame]);

  const enquire = (dress) => {
    close();
    window.dispatchEvent(
      new CustomEvent('sa:enquire', { detail: { piece: dress.name } })
    );
    document.getElementById('book')?.scrollIntoView({ block: 'start' });
  };

  const active = openIndex >= 0 ? shown[openIndex] : null;

  return (
    <section className="band band--paper" id="collections">
      <div className="shell">
        <Stitch label="02 — Collections" />

        <div className="band__head">
          <div>
            <p className="eyebrow">Collections</p>
            <Assemble as="h2" className="h-display" seed={11} text="The current book" />
          </div>
          <p className="band__note">
            Twelve pieces. Each one can be remade in your colour, your fabric and your
            measurements — the drawing is the starting point, not the limit.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter ${filter === f ? 'is-on' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="filter__n">
                {f === 'All'
                  ? DRESSES.length
                  : DRESSES.filter((d) => d.category === f).length}
              </span>
            </button>
          ))}
        </div>

        <div className="grid" ref={gridRef}>
          {shown.map((d, i) => (
            <button
              type="button"
              key={d.id}
              className={`tile ${d.feature ? 'tile--feature' : ''}`}
              style={{ '--i': i % 6 }}
              onClick={() => open(i)}
              aria-label={`${d.name} — ${d.category}. Open ${d.frames.length} photographs and details.`}
            >
              <span className="tile__frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="tile__img"
                  src={d.frames[0].src}
                  alt={d.frames[0].alt}
                  width="1200"
                  height="1600"
                  loading="lazy"
                  decoding="async"
                />
                {/* the second photograph, revealed on hover */}
                {d.frames[1] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="tile__img tile__img--alt"
                    src={d.frames[1].src}
                    alt=""
                    aria-hidden="true"
                    width="1200"
                    height="1600"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {d.frames.length > 1 && (
                  <span className="tile__count">
                    {d.frames.length} photographs
                  </span>
                )}
              </span>
              <span className="tile__meta">
                <span className="tile__name">{d.name}</span>
                <span className="tile__cat">{d.category}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name}, ${active.category}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lb__panel">
            <button
              className="lb__close"
              type="button"
              ref={closeRef}
              onClick={close}
            >
              Close
            </button>

            <div className="lb__gallery">
              <figure
                className="lb__fig"
                onTouchStart={(e) => {
                  touchX.current = e.changedTouches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  const dx = e.changedTouches[0].clientX - touchX.current;
                  if (Math.abs(dx) > 45) stepFrame(dx < 0 ? 1 : -1);
                }}
              >
                {active.frames.map((f, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={f.src}
                    className={`lb__shot ${i === frame ? 'is-on' : ''}`}
                    src={f.src}
                    alt={f.alt}
                    width="1200"
                    height="1600"
                    decoding="async"
                    aria-hidden={i !== frame}
                  />
                ))}

                {active.frames.length > 1 && (
                  <>
                <button
                  className="lb__arrow lb__arrow--prev"
                  type="button"
                  onClick={() => stepFrame(-1)}
                  aria-label="Previous photograph"
                >
                  &#8592;
                </button>
                <button
                  className="lb__arrow lb__arrow--next"
                  type="button"
                  onClick={() => stepFrame(1)}
                  aria-label="Next photograph"
                >
                  &#8594;
                </button>
                </>
                )}

                <figcaption className="lb__shotlabel" aria-live="polite">
                  {active.frames[frame].label} &middot; {frame + 1} of{' '}
                  {active.frames.length}
                </figcaption>
              </figure>

              {active.frames.length > 1 && (
              <div className="lb__thumbs" role="group" aria-label="Photographs">
                {active.frames.map((f, i) => (
                  <button
                    key={f.src}
                    type="button"
                    className={`lb__thumb ${i === frame ? 'is-on' : ''}`}
                    onClick={() => setFrame(i)}
                    aria-label={`Show ${f.label.toLowerCase()}`}
                    aria-pressed={i === frame}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.src} alt="" width="1200" height="1600" loading="lazy" />
                    <span>{f.label}</span>
                  </button>
                ))}
              </div>
              )}
            </div>

            <div className="lb__body">
              <p className="eyebrow">{active.category}</p>
              <h3 className="lb__name">{active.name}</h3>
              <p className="lb__note">{active.note}</p>

              <dl className="lb__specs">
                <div>
                  <dt>Fabric</dt>
                  <dd>{active.fabric}</dd>
                </div>
                <div>
                  <dt>Embellishment</dt>
                  <dd>{active.work}</dd>
                </div>
                <div>
                  <dt>Handwork</dt>
                  <dd>{active.hours}</dd>
                </div>
              </dl>

              <button
                className="btn btn--gilt"
                type="button"
                onClick={() => enquire(active)}
              >
                Enquire about this piece
              </button>

              <div className="lb__nav">
                <button type="button" onClick={() => step(-1)}>
                  &larr; Previous piece
                </button>
                <span>
                  {openIndex + 1} / {shown.length}
                </span>
                <button type="button" onClick={() => step(1)}>
                  Next piece &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
