import { CATEGORIES, CRAFT, DRESSES } from '@/lib/dresses';
import { CountUp } from './Ambient';
import { Assemble, Reveal, Stitch } from './Motion';

const SPECS = [
  ['Bridal', '10 – 14 weeks'],
  ['Formal & party', '4 – 6 weeks'],
  ['Fittings', 'Two — muslin, then cloth'],
  ['Sizing', 'Measured, never charted'],
];

export default function House() {
  return (
    <section className="band" id="house">
      <div className="shell">
        <Stitch label="01 — The house" />

        <div className="house">
          <div className="house__lead">
            <p className="eyebrow">The house</p>
            <Assemble
              as="h2"
              className="h-display"
              seed={3}
              text="Nothing here is cut to a size chart."
            />
          </div>

          <div className="house__body">
            <Reveal as="p" className="lede">
              Every dress starts with a client, a date and a set of measurements
              taken for that dress alone. We draw before we cut, and you approve
              the drawing.
            </Reveal>

            <Reveal as="p" delay={90}>
              The embellishment is the work. Zardozi and dabka are laid with a
              hook, kundan and pearl are seated stone by stone, and a heavy
              bridal can hold several hundred hours of it across the bodice, the
              sleeves and the hem. Our karigars learned these techniques at home,
              from people who did the same. We hold them to the same finish on
              the inside of a garment as the outside.
            </Reveal>

            <Reveal as="p" delay={160}>
              Bridal runs ten to fourteen weeks from the first call, longer
              through wedding season. Formals and party wear take four to six. We
              fit twice — once in muslin so the shape is right before a single
              stone is set, then once in cloth. If your date does not leave us
              enough time, we will say so on the call rather than after you have
              paid.
            </Reveal>

            <Reveal className="tallies" delay={210}>
              <div className="tally__cell">
                <CountUp to={DRESSES.length} />
                <span>pieces in the book</span>
              </div>
              <div className="tally__cell">
                <CountUp to={CRAFT.length} />
                <span>techniques by hand</span>
              </div>
              <div className="tally__cell">
                <CountUp to={CATEGORIES.length} />
                <span>ways to be dressed</span>
              </div>
            </Reveal>

            <Reveal className="spec" delay={270}>
              <dl>
                {SPECS.map(([k, v]) => (
                  <div className="spec__row" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
