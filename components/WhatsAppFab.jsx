'use client';

import { SITE, waLink } from '@/lib/site';
import { WaGlyph } from './Header';

export default function WhatsAppFab() {
  return (
    <a
      className="fab"
      href={waLink(
        `Assalam-o-alaikum. I found ${SITE.name} online and I would like to ask about a piece.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${SITE.name} on WhatsApp at ${SITE.phoneDisplay}`}
    >
      <WaGlyph />
      <span>WhatsApp</span>
    </a>
  );
}
