'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE, mailLink, waLink } from '@/lib/site';
import { COUNTRIES, PRIORITY_COUNTRIES } from '@/lib/countries';
import { Assemble, Stitch } from './Motion';


const INTERESTS = ['Bridal', 'Formal', 'Party', 'Made-to-measure', 'Other'];
const CHANNELS = ['WhatsApp call', 'WhatsApp text'];

// Everywhere we ship, with the busiest markets floated to the top.
const REST_OF_WORLD = COUNTRIES.filter((c) => !PRIORITY_COUNTRIES.includes(c));

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  country: '',
  clientType: '',
  interest: '',
  piece: '',
  eventDate: '',
  channel: 'WhatsApp call',
  message: '',
};

const dayFmt = (tz) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

const timeFmt = (tz) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

const hourIn = (tz, date) =>
  Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      hour12: false,
    }).format(date)
  );

function prettyDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d));
}

function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validate(values, key) {
  const v = values[key];
  switch (key) {
    case 'name':
      return v.trim().length >= 2
        ? ''
        : 'Enter the name the dress will be made for.';
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
        ? ''
        : 'Enter an email we can reply to, like name@example.com.';
    case 'phone':
      return /^\+?[\d\s()-]{9,}$/.test(v.trim())
        ? ''
        : 'Include the country code, like +92 304 5393264 or +44 7700 900123.';
    case 'country':
      return v.trim().length >= 2
        ? ''
        : 'Choose the country you are in so we can time the call.';
    case 'clientType':
      return v ? '' : 'Choose whether you are ordering from inside or outside Pakistan.';
    case 'interest':
      return v ? '' : 'Pick the closest category — we can change it on the call.';
    default:
      return '';
  }
}

const REQUIRED = [
  'name',
  'email',
  'phone',
  'country',
  'clientType',
  'interest',
];

export default function Booking({ variant = 'section', defaultPiece = '' }) {
  const [values, setValues] = useState({ ...EMPTY, piece: defaultPiece });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(null);
  const [localTz, setLocalTz] = useState('');
  const pieceRef = useRef(null);

  useEffect(() => {
    try {
      setLocalTz(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');
    } catch {
      setLocalTz('UTC');
    }
  }, []);

  // The lightbox hands a piece name over without a page change.
  useEffect(() => {
    const onEnquire = (e) => {
      const piece = e.detail?.piece;
      if (!piece) return;
      setValues((v) => ({ ...v, piece, interest: v.interest || guessCategory(piece) }));
      setSent(null);
      window.setTimeout(() => pieceRef.current?.focus({ preventScroll: true }), 500);
    };
    window.addEventListener('sa:enquire', onEnquire);
    return () => window.removeEventListener('sa:enquire', onEnquire);
  }, []);

  useEffect(() => {
    if (defaultPiece) setValues((v) => ({ ...v, piece: defaultPiece }));
  }, [defaultPiece]);

  const set = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key]) {
      setErrors((prev) => ({ ...prev, [key]: validate({ ...values, [key]: value }, key) }));
    }
  };

  /** Used by the calendar and the time chips, which are not <input> events. */
  const setValue = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({
      ...prev,
      [key]: validate({ ...values, [key]: value }, key),
    }));
  };

  const blur = (key) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validate(values, key) }));
  };

  // No slot is chosen any more — the atelier calls when it is free. What still
  // matters is which clock the client is on, so we show both, live.
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const clocks = useMemo(() => {
    if (!now || !localTz) return null;
    const yours = timeFmt(localTz).format(now);
    const atelier = timeFmt(SITE.timezone).format(now);
    return { yours, atelier, same: localTz === SITE.timezone, tz: localTz };
  }, [now, localTz]);

  const buildMessage = () => {
    const lines = [
      `Consultation request — ${SITE.name}`,
      '',
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Country: ${values.country}`,
      `Ordering from: ${values.clientType}`,
      `Interest: ${values.interest}`,
    ];
    if (values.piece) lines.push(`Piece: ${values.piece}`);
    if (values.eventDate) lines.push(`Event date: ${prettyDate(values.eventDate)}`);
    if (clocks && !clocks.same) {
      lines.push(`Time zone: ${clocks.tz} (their time now ${clocks.yours})`);
    }
    lines.push(`Reach me by: ${values.channel}`);
    if (values.message.trim()) {
      lines.push('', 'Message:', values.message.trim());
    }
    return lines.join('\n');
  };

  const submit = (e) => {
    e.preventDefault();

    const next = {};
    REQUIRED.forEach((k) => {
      const msg = validate(values, k);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    setTouched((t) => {
      const all = { ...t };
      REQUIRED.forEach((k) => (all[k] = true));
      return all;
    });

    const firstBad = REQUIRED.find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`f-${firstBad}`)?.focus();
      return;
    }

    const message = buildMessage();
    const wa = waLink(message);
    const mail = mailLink(`Consultation request — ${values.name}`, message);

    window.open(wa, '_blank', 'noopener,noreferrer');
    setSent({ wa, mail, name: values.name.split(' ')[0] });
  };

  const reset = () => {
    setSent(null);
    setValues({ ...EMPTY });
    setErrors({});
    setTouched({});
  };

  const Head = variant === 'page' ? 'h1' : 'h2';

  return (
    <section className={`band book ${variant === 'page' ? 'book--page' : ''}`} id="book">
      <div className="shell">
        {variant === 'section' && <Stitch label="06 — Book a consultation" />}

        <div className="band__head">
          <div>
            <p className="eyebrow">Book a consultation</p>
            {variant === 'page' ? (
              <h1 className="h-display">Book a consultation</h1>
            ) : (
              <Assemble as="h2" className="h-display" seed={41} text="Start with a call" />
            )}
          </div>
          <p className="band__note">
            Thirty minutes, no charge. Tell us the date you are dressing for and we will
            say honestly whether we can make it. Nothing is booked until we both agree on
            the call.
          </p>
        </div>

        {sent ? (
          <div className="done" role="status">
            <p className="eyebrow">Ready to send</p>
            <h3 className="done__h">
              {sent.name}, your request is written and waiting in WhatsApp.
            </h3>
            <ol className="done__list">
              <li>
                WhatsApp opened in a new tab with your details already filled in. Press
                send there — nothing reaches us until you do.
              </li>
              <li>
                We reply within one working day, {SITE.hours} ({SITE.utcOffsetLabel}).
              </li>
              <li>
                We call or message you on WhatsApp when someone comes free. You do not
                need to book a slot — we can see your time zone and we will not ring
                you in the middle of the night.
              </li>
            </ol>
            <div className="done__fallback">
              <p>Did the tab not open? Use one of these instead:</p>
              <div className="done__actions">
                <a
                  className="btn btn--gilt"
                  href={sent.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp again
                </a>
                <a className="btn btn--ghost" href={sent.mail}>
                  Send it by email
                </a>
                <a className="btn btn--ghost" href={SITE.phoneTel}>
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>
            <button className="linkish" type="button" onClick={reset}>
              Send another request
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="row">
              <F
                id="name"
                label="Full name"
                error={touched.name && errors.name}
                required
              >
                <input
                  id="f-name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={set('name')}
                  onBlur={blur('name')}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? 'e-name' : undefined}
                />
              </F>

              <F id="email" label="Email" error={touched.email && errors.email} required>
                <input
                  id="f-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={set('email')}
                  onBlur={blur('email')}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? 'e-email' : undefined}
                />
              </F>
            </div>

            <div className="row">
              <F
                id="phone"
                label="Phone, with country code"
                error={touched.phone && errors.phone}
                required
              >
                <input
                  id="f-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+44 7700 900123"
                  value={values.phone}
                  onChange={set('phone')}
                  onBlur={blur('phone')}
                  aria-invalid={Boolean(touched.phone && errors.phone)}
                  aria-describedby={touched.phone && errors.phone ? 'e-phone' : undefined}
                />
              </F>

              <F
                id="country"
                label="Country"
                error={touched.country && errors.country}
                required
              >
                <select
                  id="f-country"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={set('country')}
                  onBlur={blur('country')}
                  aria-invalid={Boolean(touched.country && errors.country)}
                  aria-describedby={
                    touched.country && errors.country ? 'e-country' : undefined
                  }
                >
                  <option value="">Choose your country</option>
                  <optgroup label="Where we ship most">
                    {PRIORITY_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Everywhere else">
                    {REST_OF_WORLD.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </F>
            </div>

            <div className="row">
              <F
                id="clientType"
                label="Ordering from"
                error={touched.clientType && errors.clientType}
                required
                as="fieldset"
              >
                <div className="chips" id="f-clientType" tabIndex={-1}>
                  {['Pakistan', 'International'].map((opt) => (
                    <label className="chip" key={opt}>
                      <input
                        type="radio"
                        name="clientType"
                        value={opt}
                        checked={values.clientType === opt}
                        onChange={set('clientType')}
                        onBlur={blur('clientType')}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </F>

              <F
                id="interest"
                label="What you are looking for"
                error={touched.interest && errors.interest}
                required
              >
                <select
                  id="f-interest"
                  value={values.interest}
                  onChange={set('interest')}
                  onBlur={blur('interest')}
                  aria-invalid={Boolean(touched.interest && errors.interest)}
                  aria-describedby={
                    touched.interest && errors.interest ? 'e-interest' : undefined
                  }
                >
                  <option value="">Choose one</option>
                  {INTERESTS.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </F>
            </div>

            <div className="row">
              <F id="piece" label="Piece you are asking about" hint="Optional">
                <input
                  id="f-piece"
                  ref={pieceRef}
                  type="text"
                  placeholder="Zarnigar, or a link to a photograph"
                  value={values.piece}
                  onChange={set('piece')}
                />
              </F>

              <F id="eventDate" label="Event date" hint="Optional">
                <input
                  id="f-eventDate"
                  type="date"
                  value={values.eventDate}
                  onChange={set('eventDate')}
                />
              </F>
            </div>

            <div className="tz">
              {clocks && !clocks.same ? (
                <>
                  <p className="tz__row">
                    <span>Your time now &middot; {clocks.tz.replace(/_/g, ' ')}</span>
                    <strong>{clocks.yours}</strong>
                  </p>
                  <p className="tz__row">
                    <span>Atelier time now &middot; {SITE.utcOffsetLabel}</span>
                    <strong>{clocks.atelier}</strong>
                  </p>
                  <p className="tz__note">
                    We call when a fitting finishes and someone is free, so we cannot
                    promise a slot in advance. We can see which clock you are on, and
                    we will not ring you in the middle of your night.
                  </p>
                </>
              ) : (
                <p className="tz__idle">
                  We call when a fitting finishes and someone is free, usually within
                  one working day. Atelier hours are {SITE.hours}.
                </p>
              )}
            </div>

            <div className="row">
              <F id="channel" label="How you would like to talk" as="fieldset">
                <div className="chips" id="f-channel" tabIndex={-1}>
                  {CHANNELS.map((c) => (
                    <label className="chip" key={c}>
                      <input
                        type="radio"
                        name="channel"
                        value={c}
                        checked={values.channel === c}
                        onChange={set('channel')}
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              </F>
            </div>

            <F id="message" label="Anything we should know first" hint="Optional">
              <textarea
                id="f-message"
                rows={4}
                placeholder="Colours you have in mind, a reference photograph, how many pieces, who else is being dressed."
                value={values.message}
                onChange={set('message')}
              />
            </F>

            <div className="form__foot">
              <button className="btn btn--gilt btn--wide" type="submit">
                Send on WhatsApp
              </button>
              <p className="form__fine">
                Sending opens WhatsApp with your answers written out. You press send.
                Prefer to talk now? Call{' '}
                <a href={SITE.phoneTel}>{SITE.phoneDisplay}</a>.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function F({ id, label, hint, error, required, children, as: Tag = 'div' }) {
  const isFieldset = Tag === 'fieldset';
  const Label = isFieldset ? 'legend' : 'label';

  return (
    <Tag className={`f ${error ? 'is-bad' : ''}`}>
      <Label className="f__label" htmlFor={isFieldset ? undefined : `f-${id}`}>
        {label}
        {required ? <b aria-hidden="true"> *</b> : null}
        {hint ? <i>{hint}</i> : null}
      </Label>
      {children}
      {error ? (
        <p className="f__err" id={`e-${id}`}>
          {error}
        </p>
      ) : null}
    </Tag>
  );
}

function guessCategory(piece) {
  const map = {
    Zarnigar: 'Bridal',
    Mehtab: 'Bridal',
    'Shab-e-Noor': 'Bridal',
    Gulzar: 'Formal',
    Sarmaya: 'Formal',
    Sadaf: 'Formal',
    Chandni: 'Party',
    Aatish: 'Party',
    Naqsh: 'Party',
    Rida: 'Made-to-measure',
    Barg: 'Made-to-measure',
    Silsila: 'Made-to-measure',
  };
  return map[piece] || '';
}
