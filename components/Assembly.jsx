'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Gown from './Gown';
import { SITE } from '@/lib/site';
import { buildField, clamp01, easeInOutCubic, easeOutQuart } from '@/lib/particles';
import { useReducedMotion } from '@/lib/useMotion';

const COUNT_DESKTOP = 64;
const COUNT_MOBILE = 22;

export default function Assembly() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const gownRef = useRef(null);
  const scatterRef = useRef(null);
  const copyRef = useRef(null);

  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(COUNT_DESKTOP);

  // The scatter is decorative and its size depends on the viewport, so it is
  // built after mount. The gown and the copy render on the server.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const apply = () => setCount(mq.matches ? COUNT_MOBILE : COUNT_DESKTOP);
    apply();
    setMounted(true);
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const bits = useMemo(() => buildField(count), [count]);

  useEffect(() => {
    if (!mounted) return;

    const track = trackRef.current;
    const stage = stageRef.current;
    const gown = gownRef.current;
    const scatter = scatterRef.current;
    const copy = copyRef.current;
    if (!track || !stage || !gown || !scatter) return;

    const els = Array.from(scatter.children);
    const geom = { span: 1, w: 0, h: 0 };
    let raf = 0;
    let visible = true;
    let lastP = -1;

    /** Measure once, then only write during the frame loop. */
    function measure() {
      const stageBox = stage.getBoundingClientRect();
      const gownBox = gown.getBoundingClientRect();

      geom.w = stageBox.width;
      geom.h = stageBox.height;
      geom.span = Math.max(1, track.offsetHeight - window.innerHeight);

      const gx = gownBox.left - stageBox.left;
      const gy = gownBox.top - stageBox.top;

      // Stones orbit the garment, not the viewport — otherwise they drift
      // across the wordmark and the composition stops reading as a gown.
      const gcx = gx + gownBox.width / 2;
      const gcy = gy + gownBox.height / 2;
      const rx = gownBox.width * 0.98;
      const ry = gownBox.height * 0.56;

      // On desktop the copy sits in its own column; push any stone that would
      // land on it back out rather than clamping them into a wall.
      const copyBox = copy ? copy.getBoundingClientRect() : null;
      const guard =
        copyBox && geom.w >= 900 ? copyBox.right - stageBox.left + 28 : -Infinity;

      for (const bit of bits) {
        // Coordinates are offset by half the stone so the transform centres it.
        const half = bit.size / 2;
        bit.ex = gx + bit.nx * gownBox.width - half;
        bit.ey = gy + bit.ny * gownBox.height - half;

        let sx = gcx + bit.ux * rx;
        let sy = gcy + bit.uy * ry;
        if (sx < guard) sx = guard + (guard - sx) * 0.55;
        sx = Math.min(sx, geom.w - 14);
        sy = Math.max(14, Math.min(sy, geom.h - 14));

        bit.sx = sx - half;
        bit.sy = sy - half;

        const dx = bit.ex - bit.sx;
        const dy = bit.ey - bit.sy;
        const dist = Math.hypot(dx, dy) || 1;
        bit.cx = (bit.sx + bit.ex) / 2 + (-dy / dist) * bit.curve * dist * 0.5;
        bit.cy = (bit.sy + bit.ey) / 2 + (dx / dist) * bit.curve * dist * 0.5;
      }

      lastP = -1;
    }

    /** Everything seated, nothing moving — used for reduced motion. */
    function paintFinished() {
      stage.style.setProperty('--p', '1');
      stage.style.setProperty('--pd', '1');
      stage.style.setProperty('--pc', '1');
      bits.forEach((bit, i) => {
        const el = els[i];
        if (!el) return;
        el.style.transform = `translate3d(${bit.ex}px, ${bit.ey}px, 0) rotate(${bit.rotEnd}deg) scale(${bit.scaleEnd})`;
        el.style.opacity = '1';
      });
    }

    if (reduced) {
      measure();
      paintFinished();
      const onResize = () => {
        measure();
        paintFinished();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible) return;

      // --- one layout read per frame ---
      const top = track.getBoundingClientRect().top;
      const p = clamp01(-top / geom.span);

      // Nothing left to move once every stone is seated.
      if (p >= 0.9995 && lastP >= 0.9995) return;
      lastP = p;

      // --- writes ---
      const t = now * 0.001;
      stage.style.setProperty('--p', p.toFixed(4));
      stage.style.setProperty('--pd', clamp01((p - 0.6) / 0.34).toFixed(4));
      stage.style.setProperty('--pc', clamp01((p - 0.86) / 0.14).toFixed(4));

      for (let i = 0; i < bits.length; i++) {
        const bit = bits[i];
        const el = els[i];
        if (!el) continue;

        const u = clamp01((p - bit.delay) / bit.span);
        const eased = easeInOutCubic(u);
        const settle = easeOutQuart(u);
        const rest = 1 - u;

        const inv = 1 - eased;
        let x =
          inv * inv * bit.sx + 2 * inv * eased * bit.cx + eased * eased * bit.ex;
        let y =
          inv * inv * bit.sy + 2 * inv * eased * bit.cy + eased * eased * bit.ey;

        if (rest > 0) {
          x += Math.sin(t * bit.driftSpeed + bit.driftPhase) * bit.driftAmp * rest;
          y +=
            Math.cos(t * bit.driftSpeed * 0.78 + bit.driftPhase) *
            bit.driftAmp *
            0.72 *
            rest;
        }

        const rot = bit.rotStart + (bit.rotEnd - bit.rotStart) * settle;
        const scale = bit.scaleStart + (bit.scaleEnd - bit.scaleStart) * eased;
        const shimmer =
          1 + 0.3 * Math.sin(t * bit.shimmerSpeed + bit.shimmerPhase) * rest;
        const opacity = clamp01(
          (bit.opacityStart + (1 - bit.opacityStart) * settle) * shimmer
        );

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);

        // A short specular glint the moment a stone seats itself.
        if (u >= 0.995 && !bit.lit) {
          el.classList.add('lit');
          bit.lit = true;
        } else if (u < 0.9 && bit.lit) {
          el.classList.remove('lit');
          bit.lit = false;
        }
      }
    }

    measure();
    raf = requestAnimationFrame(frame);

    // Stop the loop entirely once the hero has left the screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(track);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 120);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [bits, mounted, reduced]);

  return (
    <section className="hero" id="top">
      <div className="hero__track" ref={trackRef}>
        <div
          className="hero__stage"
          ref={stageRef}
          style={{ '--p': 0, '--pd': 0, '--pc': 0 }}
        >
          {/* Without JavaScript there is no scroll to scrub, so show the
              finished garment rather than an empty stage. */}
          <noscript>
            <style>{'.hero__stage{--p:1;--pd:1;--pc:1}.hero__hint{display:none}'}</style>
          </noscript>
          <div className="scatter" ref={scatterRef} aria-hidden="true">
            {mounted &&
              bits.map((bit, i) => (
                <i
                  key={i}
                  className={`bit bit--${bit.kind}`}
                  style={{ width: `${bit.size}px`, height: `${bit.size}px` }}
                />
              ))}
          </div>

          <div className="gown" ref={gownRef}>
            <Gown />
          </div>

          <div className="hero__copy" ref={copyRef}>
            <p className="eyebrow">Couture &middot; Pakistan &middot; Shipped worldwide</p>
            <h1 className="wordmark">
              <span className="wordmark__a">shmyel Ashfaq</span>
              <span className="wordmark__b">Officials</span>
            </h1>
            <p className="hero__line">{SITE.tagline}</p>
            <div className="hero__actions">
              <a className="btn btn--gilt" href="#book">
                Book a consultation
              </a>
              <a
                className="btn btn--ghost"
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          <p className="hero__caption">
            Zardozi, dabka, kundan. Every stone set by hand, one at a time.
          </p>

          <p className="hero__hint" aria-hidden="true">
            Scroll to set the stones
          </p>
        </div>
      </div>
    </section>
  );
}
