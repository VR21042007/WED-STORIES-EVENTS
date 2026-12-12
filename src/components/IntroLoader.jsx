import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BRAND } from '../data/content';

const WORDS = ['WED', 'STORIES', 'EVENTS'];

export default function IntroLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 1550);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-label="Loading Wed Stories Events"
      role="status"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141210] px-6 text-[#FAF7F2]"
    >
      {/* Subtle center vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,162,103,0.06)_0%,transparent_60%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Staggered editorial brand reveal */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6">
          {WORDS.map((word, index) => (
            <span key={word} className="overflow-hidden py-1">
              <motion.span
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.78,
                  delay: 0.1 + index * 0.11,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block font-editorial text-3xl font-light tracking-[0.28em] text-[#FAF7F2] sm:text-5xl"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Hairline expansion */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 h-px w-28 origin-center bg-[#DFC99B]/55"
        />

        {/* Quiet subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-[10px] uppercase tracking-[0.38em] text-[#DFC99B]"
        >
          {BRAND.tagline}
        </motion.p>
      </div>
    </motion.div>
  );
}
