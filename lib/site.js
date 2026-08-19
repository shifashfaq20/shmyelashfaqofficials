// ---------------------------------------------------------------------------
// Every piece of brand data the site uses lives here. Change it once, it
// changes everywhere. Items marked CONFIRM are best guesses — replace them.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'shmyel Ashfaq Officials',
  shortName: 'shmyel Ashfaq',
  tagline:
    'Bridal and formal couture, embroidered by hand and cut to one set of measurements — yours.',
  description:
    'shmyel Ashfaq Officials is a Pakistani couture house making hand-embellished bridal, formal and made-to-measure occasion wear. Zardozi, dabka, kundan and pearl work. Consultations by call, shipping worldwide.',

  // Phone / WhatsApp — confirmed by the owner.
  phoneDisplay: '+92 304 5393264',
  phoneE164: '+923045393264',
  phoneTel: 'tel:+923045393264',
  whatsapp: 'https://wa.me/923045393264',

  // CONFIRM: swap in the real handle if this is not it.
  instagram: 'https://www.instagram.com/shmyelashfaqofficials/',
  instagramHandle: '@shmyelashfaqofficials',

  // CONFIRM: set a real inbox before launch.
  email: 'shmyelashfaqofficial@gmail.com',

  // CONFIRM: set the public URL once the domain is live (used for OG tags).
  url: 'https://shmyelashfaq.com',

  // CONFIRM: add street and city if you want the atelier to show on maps.
  addressCountry: 'PK',

  hours: '09:00 – 21:00 PKT',
  timezone: 'Asia/Karachi',
  utcOffsetLabel: 'PKT, UTC+5',
};

/** Builds a WhatsApp deep link with a pre-written, URL-encoded message. */
export function waLink(message) {
  if (!message) return SITE.whatsapp;
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Builds a mailto: fallback carrying the same message. */
export function mailLink(subject, body) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
