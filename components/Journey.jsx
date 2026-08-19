import { Assemble, Reveal, Stitch } from './Motion';

const STEPS = [
  {
    n: '01',
    t: 'The call',
    d: 'Thirty minutes, no charge. You tell us the date and the occasion, we tell you honestly whether we can make it and roughly what it costs. Nothing is booked on this call.',
  },
  {
    n: '02',
    t: 'The drawing',
    d: 'We draw the piece before anything is cut, and send it with fabric options and a written quote. You approve the drawing, or you send it back and we redraw. Half the fee starts the work.',
  },
  {
    n: '03',
    t: 'The muslin',
    d: 'A calico version of the shape, fitted on you or couriered out with a measurement sheet. Getting the shape right here means no stone is ever unpicked later.',
  },
  {
    n: '04',
    t: 'The handwork',
    d: 'The panels go onto the frame and the embroidery is laid by hand, stone by stone. You get photographs every week without asking. This is the longest stretch — six to ten weeks on a bridal.',
  },
  {
    n: '05',
    t: 'The delivery',
    d: 'A second fitting in cloth, final pressing, and then it is packed by hand. The balance is due before it ships. You get the tracking number the day it leaves.',
  },
];

export default function Journey() {
  return (
    <section className="band journey" id="journey">
      <div className="shell">
        <Stitch label="05 — How it goes" />

        <div className="band__head">
          <div>
            <p className="eyebrow">From first call to delivery</p>
            <Assemble
              as="h2"
              className="h-display"
              seed={71}
              text="Five stages, no surprises"
            />
          </div>
          <p className="band__note">
            The same five stages every time, whether you are in Lahore or in
            Toronto. You always know which one you are in.
          </p>
        </div>

        <ol className="steps" data-progress>
          <span className="steps__rail" aria-hidden="true">
            <span className="steps__fill" />
          </span>

          {STEPS.map((s, i) => (
            <Reveal as="li" className="step" key={s.n} delay={i * 90}>
              <span className="step__n">{s.n}</span>
              <div className="step__body">
                <h3 className="step__t">{s.t}</h3>
                <p className="step__d">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
