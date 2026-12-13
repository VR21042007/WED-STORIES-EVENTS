import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { BRAND, TRUST_FACTS } from '../data/content';

export default function TrustBand() {
  return (
    <section aria-label="About the team" className="relative bg-[#141210] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-4 lg:px-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#FAF7F2]/10 bg-[#FAF7F2]/10 lg:grid-cols-4">
          {TRUST_FACTS.map((fact, i) => (
            <motion.div
              key={fact.value}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-[#1A1715] p-5 sm:p-6"
            >
              <p className="font-editorial text-2xl leading-tight text-[#DFC99B] sm:text-3xl">{fact.value}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/75 sm:text-sm">{fact.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#FAF7F2]/50">
          <span>Source: public Instagram bios of</span>
          <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#DFC99B]">
            <Instagram className="h-3.5 w-3.5" /> {BRAND.instagramHandle}
          </a>
          <a href={BRAND.parentInstagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#DFC99B]">
            <Instagram className="h-3.5 w-3.5" /> {BRAND.parentInstagramHandle}
          </a>
        </p>
      </div>
    </section>
  );
}
