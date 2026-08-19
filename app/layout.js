import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import { Motes, ScrollFX, ScrollThread } from '@/components/Ambient';
import { SITE } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Hand-embellished bridal and formal couture`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'Pakistani bridal couture',
    'hand embellished bridal dress',
    'zardozi bridal',
    'made to measure Pakistani formal wear',
    'shmyel Ashfaq Officials',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Hand-embellished bridal and formal couture`,
    description: SITE.description,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} monogram`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — Hand-embellished bridal and formal couture`,
    description: SITE.description,
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#241811',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}#business`,
  name: SITE.name,
  alternateName: SITE.shortName,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phoneE164,
  email: SITE.email,
  image: `${SITE.url}/logo-tile.png`,
  logo: `${SITE.url}/logo-tile.png`,
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    addressCountry: SITE.addressCountry,
  },
  areaServed: [
    'Pakistan',
    'United Kingdom',
    'United States',
    'United Arab Emirates',
    'Canada',
    'Australia',
  ],
  sameAs: [SITE.instagram],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '21:00',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: SITE.phoneE164,
      availableLanguage: ['en', 'ur'],
      areaServed: 'Worldwide',
    },
  ],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bridal couture' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Formal wear' } },
    {
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: 'Made-to-measure occasion wear' },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Typefaces are served from this site, not from Google — one less
            third-party request, and the page renders identically offline. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/playfair-400.woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Reveals are opacity:0 until observed. Without JS there is no
            observer, so show everything in its final state. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>.rv,.asm__c,.tile{opacity:1!important;transform:none!important}</style>',
          }}
        />
      </head>
      <body>
        <ScrollFX />
        <ScrollThread />
        <Motes />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
