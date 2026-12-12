import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_IMAGE } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const HEADLINE_LINES = [
  {
    words: ['Every', 'Love', 'Story', 'Deserves', 'a'],
    accent: false,
  },
  {
    words: ['Beautiful', 'Beginning.'],
    accent: true,
  },
];

export default function Hero({ ready = true }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Film-like depth & dissolve on scroll into the next section
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  let wordIndex = 0;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] min-h-[680px] items-center justify-center overflow-hidden bg-[#141210]"
    >
      {/* Full-Screen Cinematic Wedding Frame */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          decoding="async"
          initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.72 }}
          animate={
            ready
              ? { scale: 1, opacity: 1 }
              : { scale: 1.06, opacity: 0.72 }
          }
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-center"
        />

        {/* Multi-layer Cinematic Dark Grade for Effortless Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141210]/72 via-[#141210]/42 to-[#141210]/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,18,16,0.22)_0%,rgba(20,18,16,0.68)_100%)]"
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0"
        />
      </motion.div>

      {/* Center Editorial Film Title Composition */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto max-w-5xl px-6 text-center text-[#FAF7F2] pt-12"
      >
        {/* Elegant Brand Title Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-4"
        >
          <span className="h-px w-8 sm:w-12 bg-[#FAF7F2]/35" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#EFE3CE]">
            {BRAND.name}
          </span>
          <span className="h-px w-8 sm:w-12 bg-[#FAF7F2]/35" />
        </motion.div>

        {/* Staggered Masked Editorial Headline Reveal */}
        <h1
          aria-label="Every Love Story Deserves a Beautiful Beginning."
          className="font-editorial text-4xl font-light leading-[1.08] tracking-[-0.01em] text-[#FAF7F2] sm:text-6xl lg:text-[5.25rem]"
        >
          {HEADLINE_LINES.map((line, lineIdx) => (
            <span
              key={lineIdx}
              aria-hidden="true"
              className={`block ${
                line.accent ? 'italic font-normal text-[#EFE3CE] mt-1 sm:mt-2' : ''
              }`}
            >
              {line.words.map((word) => {
                const currentIdx = wordIndex++;
                return (
                  <span
                    key={`${word}-${currentIdx}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.26em] last:mr-0"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion ? false : { y: '115%', opacity: 0 }
                      }
                      animate={
                        ready
                          ? { y: '0%', opacity: 1 }
                          : { y: '115%', opacity: 0 }
                      }
                      transition={{
                        duration: 1.05,
                        delay: 0.22 + currentIdx * 0.075,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        {/* Restrained Single-Line Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-lg text-sm font-light leading-relaxed tracking-[0.04em] text-[#FAF7F2]/78 sm:text-[15px]"
        >
          We turn your wedding dreams into unforgettable celebrations.
        </motion.p>

        {/* Restrained, Luxury-Minimal Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.95, delay: 1.02, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10"
        >
          <a
            href="#stories"
            className="border border-[#FAF7F2]/55 bg-[#FAF7F2]/8 backdrop-blur-xs px-8 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#FAF7F2] transition-all duration-500 hover:border-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#141210]"
          >
            Explore Our Stories
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-cta="hero"
            aria-label="Plan Your Wedding via WhatsApp"
            className="group inline-flex items-center gap-2.5 border-b border-[#FAF7F2]/35 pb-1.5 text-[11px] uppercase tracking-[0.26em] text-[#EFE3CE] transition-all duration-300 hover:border-[#EFE3CE] hover:text-[#FAF7F2]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#DFC99B]" />
            <span>Plan Your Wedding</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>

      {/* Subtle Filmic Scroll Thread */}
      <motion.a
        href="#services"
        style={prefersReducedMotion ? undefined : { opacity: scrollHintOpacity }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.35, duration: 1 }}
        aria-label="Scroll to Our Services"
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-3 text-[#FAF7F2]/65 hover:text-[#EFE3CE] transition-colors"
      >
        <span className="text-[9px] uppercase tracking-[0.36em]">Scroll</span>
        <span className="relative block h-11 w-px overflow-hidden bg-[#FAF7F2]/20">
          {!prefersReducedMotion && (
            <motion.span
              animate={{ y: ['-100%', '220%'] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#EFE3CE] to-transparent"
            />
          )}
        </span>
      </motion.a>

      {/* Smooth Atmospheric Bridge into Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#141210] via-[#141210]/45 to-transparent"
      />
    </section>
  );
}
