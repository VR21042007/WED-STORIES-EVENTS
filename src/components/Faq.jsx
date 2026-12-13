import { ChevronDown, MapPin } from 'lucide-react';
import { BRAND, FAQS } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Faq() {
  return (
    <section id="faq" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
            <span className="h-px w-8 bg-[#C5A267]" />
            <span>Good to know</span>
          </div>
          <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.1] text-[#1D1B1A] sm:text-5xl">
            Questions families <span className="italic text-[#A68449]">ask first.</span>
          </h2>
          <a
            href={BRAND.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-start gap-3 rounded-2xl border border-[#1D1B1A]/10 bg-white p-5 transition-colors hover:border-[#C5A267]"
          >
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A68449]" />
            <span>
              <span className="block font-editorial text-xl text-[#1D1B1A]">{BRAND.area}, Kerala</span>
              <span className="mt-1 block text-xs text-[#5C544E]">Open in Google Maps &middot; confirm the exact address on call</span>
            </span>
          </a>
        </div>

        <div className="divide-y divide-[#1D1B1A]/10 border-y border-[#1D1B1A]/10 lg:col-span-7">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-editorial text-xl text-[#1D1B1A] sm:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-[#A68449] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#5C544E] sm:text-base">{item.a}</p>
            </details>
          ))}
          <div className="py-6">
            <a
              href={getWhatsAppUrl('Hello Wed Stories Events! I have a question about decorating my event.')}
              target="_blank"
              rel="noopener noreferrer"
              data-whatsapp-cta="faq"
              className="inline-flex items-center gap-2 text-sm text-[#1D1B1A] underline decoration-[#C5A267] underline-offset-4 hover:text-[#A68449]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Something else? Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
