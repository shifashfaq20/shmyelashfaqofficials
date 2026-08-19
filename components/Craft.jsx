import { CRAFT } from '@/lib/dresses';
import { Assemble, Reveal, Stitch } from './Motion';

export default function Craft() {
  return (
    <section className="band band--tight" id="craft">
      <div className="shell">
        <Stitch label="03 — Handwork" />

        <div className="band__head">
          <div>
            <p className="eyebrow">Handwork</p>
            <Assemble as="h2" className="h-display" seed={19} text="Six ways to hold light" />
          </div>
          <p className="band__note">
            Six techniques, all worked by hand on a frame. Point at a panel to name it.
          </p>
        </div>
      </div>

      <div className="craft">
        {CRAFT.map((c, i) => (
          <Reveal key={c.id} className="craft__cell" delay={i * 70}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt={c.alt}
                width="1000"
                height="1000"
                loading="lazy"
                decoding="async"
                data-parallax="0.08"
              />
              <figcaption className="craft__label">
                <span className="craft__name">{c.name}</span>
                <span className="craft__note">{c.note}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
