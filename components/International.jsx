'use client';

import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';
import { Assemble, Reveal, Stitch } from './Motion';

const CLOCKS = [
  { city: 'Atelier', tz: 'Asia/Karachi', home: true },
  { city: 'London', tz: 'Europe/London' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
  { city: 'Toronto', tz: 'America/Toronto' },
  { city: 'Sydney', tz: 'Australia/Sydney' },
];

const POINTS = [
  {
    k: 'Shipping',
    v: 'We ship worldwide by courier, two to five working days once a piece is finished and packed. You get the tracking number the day it leaves the atelier.',
  },
  {
    k: 'Duty and tax',
    v: 'Import duty and local tax are paid by you on arrival. We declare the real invoice value — we will not under-declare a parcel, and we will tell you the value in writing before it ships.',
  },
  {
    k: 'Measurements',
    v: 'We send a measurement sheet with photographs and a short video. Have someone else measure you, over the underclothes you plan to wear on the day, and send the sheet back with two full-length photographs. If anything looks inconsistent we will ask you to redo one line rather than guess.',
  },
  {
    k: 'Timelines',
    v: 'Bridal takes ten to fourteen weeks, formals and party wear four to six, plus shipping. Book the call at least four months before a wedding date. If you are inside that window, tell us on the call and we will say yes or no straight away.',
  },
  {
    k: 'Fittings from abroad',
    v: 'We fit twice on video. The muslin is couriered to you for the first fitting if the timeline allows; otherwise we work from the sheet and hold seam allowance for local alteration.',
  },
  {
    k: 'Paying',
    v: 'Half to start the work, half before it ships. Bank transfer or Wise; we invoice in PKR with the equivalent shown in your currency on the day.',
  },
];

function Clocks() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="clocks" aria-label="Current time at the atelier and in client cities">
      {CLOCKS.map((c) => (
        <div className={`clock ${c.home ? 'clock--home' : ''}`} key={c.tz}>
          <span className="clock__t">
            {now
              ? new Intl.DateTimeFormat('en-GB', {
                  timeZone: c.tz,
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                }).format(now)
              : '--:--'}
          </span>
          <span className="clock__c">{c.city}</span>
        </div>
      ))}
    </div>
  );
}

export default function International() {
  return (
    <section className="band band--paper" id="international">
      <div className="shell">
        <Stitch label="04 — Outside Pakistan" />

        <div className="band__head">
          <div>
            <p className="eyebrow">Outside Pakistan</p>
            <Assemble
              as="h2"
              className="h-display"
              seed={29}
              text="Ordering from abroad"
            />
          </div>
          <p className="band__note">
            Roughly half of what we make leaves the country. Here is exactly how that
            works, with nothing left to find out later.
          </p>
        </div>

        <Reveal>
          <Clocks />
          <p className="clocks__note">
            The atelier keeps {SITE.hours} ({SITE.utcOffsetLabel}). London runs four to
            five hours behind us, Dubai one, Toronto and New York nine to ten, Sydney
            five to six ahead.
          </p>
        </Reveal>

        <dl className="intl">
          {POINTS.map((p, i) => (
            <Reveal as="div" className="intl__row" key={p.k} delay={i * 60}>
              <dt>{p.k}</dt>
              <dd>{p.v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
