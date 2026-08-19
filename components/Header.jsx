'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';

const NAV = [
  { href: '/#house', label: 'The house' },
  { href: '/#collections', label: 'Collections' },
  { href: '/#craft', label: 'Handwork' },
  { href: '/client-diaries', label: 'Diaries' },
  { href: '/#international', label: 'Abroad' },
  { href: '/#book', label: 'Book a call' },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setSolid(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`hdr ${solid ? 'hdr--solid' : ''}`}>
      <a className="skip" href="#house">
        Skip to content
      </a>

      <div className="hdr__in">
        <Link className="hdr__mark" href="/" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" width="34" height="34" />
          <span className="hdr__name">
            shmyel Ashfaq <em>Officials</em>
          </span>
        </Link>

        <nav className="hdr__nav" aria-label="Sections">
          {NAV.map((item) => (
            <Link key={item.href} className="hdr__link" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          className="hdr__wa"
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp us on ${SITE.phoneDisplay}`}
        >
          <WaGlyph />
          <span>WhatsApp us</span>
        </a>

        <button
          className="hdr__burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hdr__burger-bars" aria-hidden="true" />
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id="menu-sheet"
        className={`sheet ${open ? 'is-open' : ''}`}
        hidden={!open}
      >
        <nav aria-label="Sections">
          {NAV.map((item) => (
            <Link
              key={item.href}
              className="sheet__link"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          className="sheet__wa"
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp us
        </a>
      </div>
    </header>
  );
}

export function WaGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.53 3.75 1.44 5.3L2 22l4.98-1.6a9.8 9.8 0 0 0 5.06 1.4c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm0 17.9c-1.65 0-3.19-.48-4.48-1.32l-.32-.2-2.96.95.96-2.88-.21-.33a7.98 7.98 0 0 1-1.24-4.28c0-4.43 3.61-8.04 8.05-8.04 4.44 0 8.04 3.61 8.04 8.04 0 4.44-3.6 8.05-8.04 8.05Zm4.42-6.02c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.44-1.35-1.68-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z"
      />
    </svg>
  );
}
