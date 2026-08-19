import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ftr" id="contact">
      <div className="shell ftr__in">
        <div className="ftr__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt={SITE.name} width="56" height="56" />
          <p className="ftr__blurb">
            Made to measure in Pakistan. Fitted twice, packed by hand, shipped worldwide.
          </p>
        </div>

        <div className="ftr__col">
          <h2 className="ftr__h">Talk to us</h2>
          <a className="ftr__link" href={SITE.phoneTel}>
            {SITE.phoneDisplay}
          </a>
          <a
            className="ftr__link"
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="ftr__link" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <p className="ftr__note">Calls {SITE.hours}</p>
        </div>

        <div className="ftr__col">
          <h2 className="ftr__h">Follow the work</h2>
          <a
            className="ftr__link"
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram {SITE.instagramHandle}
          </a>
          <Link className="ftr__link" href="/#collections">
            Collections
          </Link>
          <Link className="ftr__link" href="/client-diaries">
            Client diaries
          </Link>
          <Link className="ftr__link" href="/book">
            Book a consultation
          </Link>
        </div>
      </div>

      <div className="shell ftr__legal">
        <p>
          &copy; {year} {SITE.name}. All rights reserved.
        </p>
        <p>Bridal, formal and made-to-measure occasion wear.</p>
      </div>
    </footer>
  );
}
