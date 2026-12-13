import { motion } from 'framer-motion';
import { PILLARS } from '../data/content';

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative bg-[#1D1B1A] py-20 text-[#FAF7F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#DFC99B]">
              <span className="h-px w-8 bg-[#C5A267]" />
              <span>Why Choose Us</span>
            </div>

            <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.12] sm:text-5xl lg:text-6xl">
              The Art of{' '}
              <span className="italic font-normal text-[#DFC99B]">
                Unforgettable
              </span>{' '}
              Celebrations.
            </h2>

            <p className="mt-6 text-sm leading-[1.85] text-[#FAF7F2]/75 sm:text-base">
              True luxury lives in how a celebration feels—effortless for the
              couple, immersive for every guest, and faithful to the story being
              honored.
            </p>
          </motion.div>

          {/* Right Editorial Storytelling Sequence */}
          <div className="lg:col-span-7 divide-y divide-[#FAF7F2]/12 border-y border-[#FAF7F2]/12">
            {PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid grid-cols-1 gap-4 py-10 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-editorial text-2xl italic text-[#C5A267] sm:col-span-2">
                  {pillar.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-editorial text-3xl font-light text-[#FAF7F2] transition-colors duration-300 group-hover:text-[#DFC99B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/70 sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
