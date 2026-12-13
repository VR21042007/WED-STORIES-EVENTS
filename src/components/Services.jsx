import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { SERVICES } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';
import { prefillEnquiry } from './Enquiry';

const askUrl = (service) =>
  getWhatsAppUrl(
    `Hello Wed Stories Events! I visited your website and would love to know more about your ${service.title} services. Could you please share more details?`
  );

function Actions({ service, dark = false }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href="#enquiry"
        onClick={() => prefillEnquiry(service.eventType)}
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
          dark ? 'bg-[#FAF7F2] text-[#1D1B1A] hover:bg-[#DFC99B]' : 'bg-[#1D1B1A] text-[#FAF7F2] hover:bg-[#A68449]'
        }`}
      >
        Book this <ArrowRight className="h-3.5 w-3.5" />
      </a>
      <a
        href={askUrl(service)}
        target="_blank"
        rel="noopener noreferrer"
        data-whatsapp-cta={`service-link-${service.id}`}
        className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
          dark ? 'text-[#FAF7F2]/85 hover:text-[#FAF7F2]' : 'text-[#1D1B1A]/75 hover:text-[#A68449]'
        }`}
      >
        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
        Ask on WhatsApp
      </a>
    </div>
  );
}

function Tags({ tags, dark = false }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className={`rounded-full border px-3 py-1 text-[11px] ${
            dark ? 'border-[#FAF7F2]/25 text-[#FAF7F2]/85' : 'border-[#1D1B1A]/15 text-[#5C544E]'
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <section id="services" className="relative scroll-mt-16 bg-[#F3ECE1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
            <span className="h-px w-8 bg-[#C5A267]" />
            <span>Pick your occasion</span>
          </div>
          <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.08] text-[#1D1B1A] sm:text-6xl">
            What are we <span className="font-script text-[1.1em] text-[#A68449]">celebrating?</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Occasion list (accordion on phones) */}
          <div className="lg:col-span-5" role="tablist" aria-label="Occasions">
            {SERVICES.map((service, i) => {
              const isActive = i === active;
              return (
                <div key={service.id} className="border-b border-[#1D1B1A]/12">
                  <button
                    type="button"
                    role="tab"
                    id={`svc-tab-${service.id}`}
                    aria-selected={isActive}
                    aria-controls="svc-panel"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia('(min-width: 1024px)').matches && setActive(i)}
                    className="group flex w-full cursor-pointer items-center gap-5 py-5 text-left"
                  >
                    <span
                      className={`font-editorial text-sm italic transition-colors ${
                        isActive ? 'text-[#A68449]' : 'text-[#1D1B1A]/35'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`flex-1 font-editorial text-2xl transition-all duration-300 sm:text-3xl ${
                        isActive ? 'translate-x-1 text-[#1D1B1A]' : 'text-[#1D1B1A]/55 group-hover:text-[#1D1B1A]'
                      }`}
                    >
                      {service.title}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 lg:hidden ${
                        isActive ? 'rotate-45 text-[#A68449]' : 'text-[#1D1B1A]/40'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`hidden h-px bg-[#C5A267] transition-all duration-500 lg:block ${isActive ? 'w-12' : 'w-0'}`}
                    />
                  </button>

                  {/* phone panel */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-7">
                          <img
                            src={service.image}
                            alt={service.alt}
                            loading="lazy"
                            className="aspect-[4/3] w-full rounded-2xl object-cover"
                          />
                          <p className="mt-4 text-sm leading-relaxed text-[#5C544E]">{service.description}</p>
                          <div className="mt-4">
                            <Tags tags={service.tags} />
                          </div>
                          <div className="mt-5">
                            <Actions service={service} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* desktop showcase */}
          <div
            id="svc-panel"
            role="tabpanel"
            aria-labelledby={`svc-tab-${current.id}`}
            className="relative hidden overflow-hidden rounded-3xl bg-[#1D1B1A] lg:col-span-7 lg:block lg:min-h-[560px]"
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/25 to-transparent" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-x-0 bottom-0 p-9 text-[#FAF7F2]"
              >
                <p className="font-editorial text-4xl">{current.title}</p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#FAF7F2]/80">{current.description}</p>
                <div className="mt-5">
                  <Tags tags={current.tags} dark />
                </div>
                <div className="mt-6">
                  <Actions service={current} dark />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
