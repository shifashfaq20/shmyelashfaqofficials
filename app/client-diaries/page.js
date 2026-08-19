import Link from 'next/link';
import { DIARIES } from '@/lib/diaries';
import { SITE } from '@/lib/site';
import { Assemble, Reveal, Stitch } from '@/components/Motion';

export const metadata = {
  title: 'Client diaries',
  description:
    'The story behind individual commissions at shmyel Ashfaq Officials — what was asked for, what we changed, and how each piece was made.',
  alternates: { canonical: '/client-diaries' },
};

export default function DiariesPage() {
  return (
    <section className="band diaries">
      <div className="shell">
        <div className="diaries__head">
          <p className="eyebrow">Client diaries</p>
          <Assemble
            as="h1"
            className="h-display"
            seed={53}
            text="One commission at a time"
          />
          <Reveal as="p" className="lede" delay={80}>
            Every dress has an argument in it somewhere — a drawing we changed, a
            weight that would not fall right, a date that was tighter than we
            would have liked. These are those stories, published with the
            client&rsquo;s permission.
          </Reveal>
        </div>

        {DIARIES.map((d, i) => (
          <article className="diary" key={d.id} id={d.id}>
            <Stitch label={`${String(i + 1).padStart(2, '0')} — ${d.date}`} />

            <div className="diary__grid">
              <div className="diary__figs">
                <Reveal className="diary__fig rv--wipe">
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={d.photos[0].src}
                      alt={d.photos[0].alt}
                      width="1400"
                      height="1000"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      data-parallax="0.05"
                    />
                    <figcaption>{d.photos[0].caption}</figcaption>
                  </figure>
                </Reveal>

                <div className="diary__pair">
                  {d.photos.slice(1).map((ph, k) => (
                    <Reveal
                      className="diary__fig diary__fig--small rv--wipe"
                      key={ph.src}
                      delay={140 + k * 110}
                    >
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ph.src}
                          alt={ph.alt}
                          width="1400"
                          height="1000"
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption>{ph.caption}</figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>

                <p className="diary__credit">
                  {d.client} &middot; {d.city} &middot; {d.piece}
                </p>
              </div>

              <div className="diary__body">
                <Reveal as="h2" className="diary__title" delay={60}>
                  {d.title}
                </Reveal>
                <Reveal as="p" className="diary__lead" delay={110}>
                  {d.lead}
                </Reveal>

                {d.body.map((para, k) => (
                  <Reveal as="p" key={k} delay={160 + k * 60}>
                    {para}
                  </Reveal>
                ))}

                <Reveal as="blockquote" className="diary__quote" delay={340}>
                  {d.quote}
                  <cite>
                    {d.client}, {d.city}
                  </cite>
                </Reveal>
              </div>
            </div>
          </article>
        ))}

        <Reveal className="diaries__foot">
          <p>
            Every piece here was made to one set of measurements. If you have a
            date, we can tell you on a call whether we can make it.
          </p>
          <div className="diaries__actions">
            <Link className="btn btn--gilt" href="/book">
              Book a consultation
            </Link>
            <a
              className="btn btn--ghost"
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
