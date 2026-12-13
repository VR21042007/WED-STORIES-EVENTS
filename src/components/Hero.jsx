import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_IMAGE, STAGE_MOODS } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

// Fairy-light strands hang across the top of the frame as catenary-like curves.
// Points are in % of the hero box: [x0, y0, sag, x1, y1, bulbCount].
const STRANDS = [
  [-2, 7, 13, 52, 5, 13],
  [48, 5, 12, 102, 8, 13],
  [-2, 15, 9, 102, 14, 22],
];

function bulbsFor([x0, y0, sag, x1, y1, count]) {
  const cx = (x0 + x1) / 2;
  const cy = Math.max(y0, y1) + sag;
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1;
    return { x, y };
  });
}

const BEAMS = [
  { left: '14%', from: '-18deg', to: '-6deg', delay: '0s' },
  { left: '50%', from: '-5deg', to: '5deg', delay: '-2.4s' },
  { left: '86%', from: '6deg', to: '18deg', delay: '-1.2s' },
];

export default function Hero({ ready = true }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [lit, setLit] = useState(false);
  const [moodId, setMoodId] = useState(STAGE_MOODS[0].id);
  const mood = STAGE_MOODS.find((m) => m.id === moodId) ?? STAGE_MOODS[0];

  const bulbs = useMemo(
    () => STRANDS.flatMap((strand, s) => bulbsFor(strand).map((b, i) => ({ ...b, key: `${s}-${i}`, i }))),
    []
  );

  // The house lights come on by themselves once the curtains have opened.
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion) {
      setLit(true);
      return;
    }
    const t = window.setTimeout(() => setLit(true), 650);
    return () => window.clearTimeout(t);
  }, [ready, prefersReducedMotion]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const moodMessage = `Hello Wed Stories Events! I saw your website and I'd love a ${mood.label.toLowerCase()} stage for my celebration. Could you share ideas and availability?`;

  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#141210] pb-[9.5rem] pt-32 sm:items-center sm:pb-16"
    >
      {/* The stage photo: starts as a dark hall, lights up on the switch */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          decoding="async"
          fetchpriority="high"
          className="h-full w-full object-cover object-center transition-[filter,transform] duration-[1600ms] ease-out"
          style={{
            filter: lit ? 'brightness(1) saturate(1.05)' : 'brightness(0.16) saturate(0.25)',
            transform: lit ? 'scale(1)' : 'scale(1.05)',
          }}
        />

        {/* mood tint */}
        <div
          aria-hidden="true"
          className="absolute inset-0 mix-blend-soft-light transition-[opacity,background-color] duration-700"
          style={{ backgroundColor: `rgba(${mood.tint},0.55)`, opacity: lit ? 1 : 0 }}
        />

        {/* sweeping spotlights */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: lit ? 1 : 0 }}
        >
          {BEAMS.map((b) => (
            <span
              key={b.left}
              className="stage-beam absolute -top-6 h-[95%] w-[34vw] max-w-[420px] -translate-x-1/2 origin-top mix-blend-screen"
              style={{
                left: b.left,
                clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)',
                background: `linear-gradient(180deg, rgba(${mood.beam},0.55) 0%, rgba(${mood.beam},0.12) 55%, transparent 100%)`,
                '--beam-from': b.from,
                '--beam-to': b.to,
                animation: `beam-sway 7s ${b.delay} ease-in-out infinite`,
              }}
            />
          ))}
        </div>

        {/* fairy lights */}
        <div aria-hidden="true" className="absolute inset-0">
          {bulbs.map((b) => (
            <span
              key={b.key}
              className="stage-bulb absolute h-1.5 w-1.5 -translate-x-1/2 rounded-full sm:h-2 sm:w-2"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                background: lit ? '#FFE7B0' : '#3B3328',
                boxShadow: lit ? '0 0 10px 3px rgba(255,214,140,0.75)' : 'none',
                transition: `background 0.3s ${b.i * 45}ms, box-shadow 0.3s ${b.i * 45}ms`,
                animation: lit ? `bulb-twinkle ${2.4 + (b.i % 5) * 0.4}s ${(b.i % 7) * 0.3}s ease-in-out infinite` : 'none',
              }}
            />
          ))}
        </div>

        {/* legibility grade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/45 to-[#141210]/30 sm:bg-gradient-to-r sm:from-[#141210]/88 sm:via-[#141210]/45 sm:to-transparent"
        />
        <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 text-[#FAF7F2] lg:px-12"
      >
        <div className="max-w-2xl">
          <motion.p {...fade(0.05)} className="text-[11px] uppercase tracking-[0.34em] text-[#EFE3CE]">
            {BRAND.name} &middot; Palakkad
          </motion.p>

          <h1 className="mt-4 font-editorial text-[3.1rem] font-light leading-[0.98] tracking-[-0.01em] sm:text-7xl lg:text-[6.2rem]">
            <motion.span {...fade(0.15)} className="block">
              Your story.
            </motion.span>
            <motion.span {...fade(0.3)} className="block">
              Our{' '}
              <span
                className="font-script text-[1.12em] font-normal leading-none transition-colors duration-700"
                style={{ color: lit ? `rgb(${mood.beam})` : '#EFE3CE' }}
              >
                stage.
              </span>
            </motion.span>
          </h1>

          <motion.p {...fade(0.45)} className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF7F2]/80 sm:text-base">
            Wedding stage decoration, lighting and event planning in Kuzhalmannam, Palakkad.
            The decor team of {BRAND.parentName}.
          </motion.p>

          {/* Signature control: light the stage in your colour */}
          <motion.div
            {...fade(0.6)}
            className="mt-7 inline-flex max-w-full flex-col gap-3 rounded-2xl border border-[#FAF7F2]/15 bg-[#141210]/55 p-3.5 backdrop-blur-md sm:p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#DFC99B]">
                Light the stage
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={lit}
                aria-label="Stage lights"
                onClick={() => setLit((v) => !v)}
                className={`relative h-7 w-[52px] shrink-0 cursor-pointer rounded-full transition-colors duration-300 ${
                  lit ? 'bg-[#C5A267]' : 'bg-[#FAF7F2]/20'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-[#FAF7F2] shadow transition-all duration-300 ${
                    lit ? 'left-[27px] shadow-[0_0_12px_rgba(255,220,150,0.9)]' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Stage colour mood">
              {STAGE_MOODS.map((m) => {
                const active = m.id === moodId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setMoodId(m.id);
                      setLit(true);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all duration-300 ${
                      active
                        ? 'border-[#FAF7F2]/80 bg-[#FAF7F2]/15 text-[#FAF7F2]'
                        : 'border-[#FAF7F2]/20 text-[#FAF7F2]/70 hover:border-[#FAF7F2]/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full"
                      style={{ background: `rgb(${m.tint})`, boxShadow: `0 0 8px rgb(${m.beam})` }}
                    />
                    {m.label}
                  </button>
                );
              })}
            </div>
            <a
              href={getWhatsAppUrl(moodMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-whatsapp-cta={`hero-mood-${mood.id}`}
              className="group inline-flex items-center gap-2 text-xs text-[#EFE3CE] underline-offset-4 hover:underline"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
              Ask for a {mood.label.toLowerCase()} stage
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Desktop-only actions: on phones the bottom bar covers Call and WhatsApp */}
          <motion.div {...fade(0.75)} className="mt-8 hidden items-center gap-6 sm:flex">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-whatsapp-cta="hero"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#0B2E17] shadow-[0_10px_30px_rgba(37,211,102,0.3)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Plan on WhatsApp
            </a>
            <a
              href="#stories"
              className="border-b border-[#FAF7F2]/40 pb-1 text-xs uppercase tracking-[0.24em] text-[#FAF7F2]/85 transition-colors hover:border-[#FAF7F2] hover:text-[#FAF7F2]"
            >
              See their stages
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
