import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BRAND } from '../data/content';

const DURATION_MS = 3500;
const EASE = [0.76, 0, 0.24, 1];

// Velvet folds drawn with repeating gradients so no image needs to load.
const CURTAIN_BG =
  'repeating-linear-gradient(90deg, #4A0F1A 0px, #6E1828 22px, #8C2236 38px, #6E1828 54px, #4A0F1A 76px)';

function Curtain({ side }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: 0, skewY: 0 }}
      animate={{ x: isLeft ? '-102%' : '102%', skewY: isLeft ? -2 : 2 }}
      transition={{ duration: 1.5, delay: 1.55, ease: EASE }}
      className={`absolute top-0 bottom-0 w-1/2 ${isLeft ? 'left-0 origin-top-left' : 'right-0 origin-top-right'}`}
      style={{ backgroundImage: CURTAIN_BG }}
    >
      {/* soft shadow where the two halves meet */}
      <div
        className={`absolute inset-y-0 w-24 ${isLeft ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'} from-black/45 to-transparent`}
      />
      {/* gold fringe along the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(90deg,#DFC99B_0px,#DFC99B_3px,#A68449_3px,#A68449_6px)] opacity-90" />
      {/* tie-back tassel */}
      <div
        className={`absolute top-[46%] h-16 w-2 rounded-full bg-gradient-to-b from-[#F1DDAE] to-[#A68449] ${isLeft ? 'right-10' : 'left-10'}`}
      />
    </motion.div>
  );
}

export default function IntroLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        delay: `${1.6 + (i % 6) * 0.22}s`,
        duration: `${2.6 + (i % 4) * 0.5}s`,
        drift: `${(i % 2 ? 1 : -1) * (20 + (i % 5) * 12)}px`,
        size: 8 + (i % 3) * 4,
        color: i % 3 === 0 ? '#F3B7C4' : i % 3 === 1 ? '#E2496A' : '#F7D9A8',
      })),
    []
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const skip = () => {
    document.body.style.overflow = '';
    onComplete();
  };

  return (
    <motion.div
      aria-label="Opening Wed Stories Events. Tap to skip."
      role="button"
      tabIndex={0}
      onClick={skip}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') && skip()}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-[#141210]"
    >
      {/* the lit stage waiting behind the curtains */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,214,150,0.35)_0%,rgba(20,18,16,0.95)_62%)]"
      />

      <Curtain side="left" />
      <Curtain side="right" />

      {/* pelmet with the name, like a stage valance */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: '-110%' }}
        transition={{ duration: 0.9, delay: 2.75, ease: EASE }}
        className="absolute inset-x-0 top-0 z-10 flex h-[26vh] flex-col items-center justify-end bg-[linear-gradient(180deg,#3A0B14_0%,#5C1422_100%)] pb-6 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
      >
        <div className="absolute inset-x-0 bottom-0 h-2 bg-[#C5A267]" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="px-4 text-center font-editorial text-2xl font-light tracking-[0.3em] text-[#F7EBD3] sm:text-4xl"
        >
          {BRAND.name}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-2 text-[10px] uppercase tracking-[0.38em] text-[#DFC99B]"
        >
          Your stage is ready
        </motion.p>
      </motion.div>

      {petals.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="petal pointer-events-none absolute top-0 z-20 rounded-[60%_0_60%_0]"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            '--drift': p.drift,
            animation: `petal-fall ${p.duration} ${p.delay} ease-in both`,
          }}
        />
      ))}

      <span className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-[#FAF7F2]/55">
        Tap to skip
      </span>
    </motion.div>
  );
}
