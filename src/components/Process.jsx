import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

// A string of lights: the wire fills as you scroll and each bulb switches on in turn.
export default function Process() {
  const ref = useRef(null);
  const [litCount, setLitCount] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setLitCount(Math.min(PROCESS_STEPS.length, Math.floor(v * PROCESS_STEPS.length + 0.35)));
  });

  return (
    <section id="process" ref={ref} className="relative scroll-mt-16 bg-[#1D1B1A] py-20 text-[#FAF7F2] sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#DFC99B]">
            <span className="h-px w-8 bg-[#C5A267]" />
            <span>How it comes together</span>
          </div>
          <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.08] sm:text-6xl">
            From one photo to <span className="font-script text-[1.1em] text-[#F1DDAE]">lights on.</span>
          </h2>
        </div>

        <div className="relative mt-14">
          {/* wire: vertical on phones, horizontal on desktop */}
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-[#FAF7F2]/12 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[11px] lg:h-px lg:w-auto" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-[#F1DDAE] to-[#C5A267] lg:hidden"
          />
          <motion.div
            style={{ scaleX: fill }}
            className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-gradient-to-r from-[#F1DDAE] to-[#C5A267] lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, i) => {
              const on = i < litCount;
              return (
                <li key={step.title} className="relative pl-12 lg:pl-0 lg:pt-14">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500"
                    style={{
                      borderColor: on ? '#F1DDAE' : 'rgba(250,247,242,0.2)',
                      background: on ? '#FFE7B0' : '#1D1B1A',
                      boxShadow: on ? '0 0 22px 6px rgba(255,214,140,0.55)' : 'none',
                    }}
                  />
                  <p className={`font-editorial text-sm italic transition-colors duration-500 ${on ? 'text-[#DFC99B]' : 'text-[#FAF7F2]/35'}`}>
                    Step {i + 1}
                  </p>
                  <h3 className={`mt-1 font-editorial text-3xl font-light transition-colors duration-500 ${on ? 'text-[#FAF7F2]' : 'text-[#FAF7F2]/45'}`}>
                    {step.title}
                  </h3>
                  <p className={`mt-2 max-w-xs text-sm leading-relaxed transition-colors duration-500 ${on ? 'text-[#FAF7F2]/75' : 'text-[#FAF7F2]/35'}`}>
                    {step.text}
                  </p>
                  {step.image && (
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      className="mt-4 aspect-[4/3] w-full max-w-xs rounded-xl object-cover transition-[filter] duration-700"
                      style={{ filter: on ? 'none' : 'brightness(0.3) saturate(0.3)' }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#FAF7F2]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#FAF7F2]/45">Typical flow. Exact steps and timing are confirmed on call.</p>
          <a
            href={getWhatsAppUrl('Hello Wed Stories Events! I have a stage idea and a photo to share. Could we start planning?')}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-cta="process"
            className="inline-flex items-center gap-2.5 self-start rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#0B2E17] transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Start with step 1
          </a>
        </div>
      </div>
    </section>
  );
}
