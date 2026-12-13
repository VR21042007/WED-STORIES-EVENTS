import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { CLOSING_IMAGE } from '../data/content';
import { WHATSAPP_NUMBER, getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden bg-[#141210] text-[#FAF7F2]">
      <motion.img
        src={CLOSING_IMAGE.src}
        alt={CLOSING_IMAGE.alt}
        loading="lazy"
        initial={{ filter: 'brightness(0.15)', scale: 1.08 }}
        whileInView={{ filter: 'brightness(0.62)', scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/30 to-[#141210]/50" />
      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col items-center justify-end px-6 pb-20 pt-32 text-center sm:justify-center sm:pb-24">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#DFC99B]">Your aisle is waiting</p>
        <h2 id="closing-title" className="mt-4 font-editorial text-5xl font-light leading-[1.02] sm:text-7xl lg:text-8xl">
          Walk in.
          <span className="block font-script text-[1.1em] text-[#F1DDAE]">Lights on.</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#FAF7F2]/80 sm:text-base">
          Send your date and one photo you love. The team will take it from there.
        </p>
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-cta="closing"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#0B2E17] shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat on WhatsApp
          </a>
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/45 px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10"
          >
            <Phone className="h-4 w-4" />
            Call now
          </a>
        </div>
      </div>
    </section>
  );
}
