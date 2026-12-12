import { Instagram } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="bg-[#1D1B1A] text-[#FAF7F2] border-t border-[#FAF7F2]/10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Brand Wordmark */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-4">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="h-12 w-12 rounded-full object-cover ring-1 ring-[#C5A267]/70"
              />
              <div>
                <p className="font-editorial text-2xl tracking-[0.22em] text-[#FAF7F2]">
                  {BRAND.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#DFC99B]">
                  {BRAND.tagline}
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/65">
              Weddings &amp; Event Organizer crafting bespoke celebrations with
              timeless elegance.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFC99B]">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#FAF7F2]/75 transition-colors hover:text-[#DFC99B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFC99B]">
              Connect
            </p>
            <div className="mt-5 space-y-3.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#FAF7F2]/80 transition-colors hover:text-[#DFC99B]"
              >
                <Instagram className="h-4 w-4 text-[#C5A267]" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-cta="footer"
                className="flex items-center gap-3 text-sm text-[#FAF7F2]/80 transition-colors hover:text-[#DFC99B]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#C5A267]" />
                <span>WhatsApp: {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#FAF7F2]/10 pt-8 text-xs text-[#FAF7F2]/45 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-[10px]">
            Every Love Story Deserves a Beautiful Beginning
          </p>
        </div>
      </div>
    </footer>
  );
}
