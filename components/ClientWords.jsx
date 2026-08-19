import Link from 'next/link';
import { Reveal, Stitch } from './Motion';

// PLACEHOLDER — replace with real, permissioned client quotes before launch.
const WORDS = [
  {
    quote:
      'The fit was right at the first muslin, which I did not expect from six thousand miles away.',
    who: 'A. K.',
    where: 'London',
  },
  {
    quote:
      'They sent photographs every week without me asking. The dupatta weighed more than the shirt and it still hung correctly.',
    who: 'S. M.',
    where: 'Dubai',
  },
  {
    quote:
      'Delivered eleven days before the wedding, exactly as they said on the first call.',
    who: 'N. R.',
    where: 'Toronto',
  },
];

export default function ClientWords() {
  return (
    <section className="band band--tight band--sand" id="words">
      <div className="shell">
        <Stitch label="05 — Client words" />

        <div className="words">
          {WORDS.map((w, i) => (
            <Reveal as="figure" className="quote" key={w.who} delay={i * 100}>
              <blockquote>{w.quote}</blockquote>
              <figcaption>
                {w.who} <span>&mdash; {w.where}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="words__more" delay={260}>
          <Link className="btn btn--ghost" href="/client-diaries">
            Read the client diaries
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
