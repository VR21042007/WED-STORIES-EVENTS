import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';
import { prefillEnquiry } from './Enquiry';

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 bg-[#F3ECE1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-[#1D1B1A]/12 pb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
              <span className="h-px w-8 bg-[#C5A267]" />
              <span>Our Services</span>
            </div>
            <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.12] text-[#1D1B1A] sm:text-5xl lg:text-6xl">
              Curated Celebrations,{' '}
              <span className="italic font-normal text-[#A68449]">
                Thoughtfully Designed.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C544E] sm:text-base">
            From bespoke floral architecture to complete event orchestration,
            every service is tailored to reflect your story with poise and
            precision.
          </p>
        </motion.div>

        {/* Editorial Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.8,
                delay: (index % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden bg-[#E7DEC9] aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1B1A]/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                <span className="absolute left-5 top-5 font-editorial text-sm tracking-[0.2em] text-[#FAF7F2]/90">
                  {service.number}
                </span>
              </div>

              <div className="mt-6 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-editorial text-2xl font-normal text-[#1D1B1A] transition-colors duration-300 group-hover:text-[#A68449] sm:text-3xl">
                      {service.title}
                    </h3>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Wed Stories Events! I visited your website and would love to know more about your ${service.title} services. Could you please share more details?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-whatsapp-cta={`service-${service.id}`}
                      aria-label={`Enquire about ${service.title} on WhatsApp`}
                      className="mt-1.5 text-[#5C544E] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A68449]"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C544E]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href="#enquiry"
                    onClick={() => prefillEnquiry(service.eventType)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D1B1A] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#A68449]"
                  >
                    Book this <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello Wed Stories Events! I visited your website and would love to know more about your ${service.title} services. Could you please share more details?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-whatsapp-cta={`service-link-${service.id}`}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#1D1B1A]/75 transition-colors duration-300 hover:text-[#A68449]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>Ask on WhatsApp</span>
                  </a>
                  <div className="mt-4 h-px w-full bg-[#1D1B1A]/10 overflow-hidden">
                    <div className="h-full w-0 bg-[#C5A267] transition-all duration-500 ease-out group-hover:w-full" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Section-level WhatsApp Enquiry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#1D1B1A]/12 pt-10 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-editorial text-2xl font-light text-[#1D1B1A] sm:text-3xl">
              Planning something bespoke?
            </p>
            <p className="mt-1 text-sm text-[#5C544E]">
              Speak directly with our planning team to tailor any service to your celebration.
            </p>
          </div>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp-cta="services"
            className="group inline-flex shrink-0 items-center gap-3 border border-[#1D1B1A] bg-[#1D1B1A] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#A68449] hover:border-[#A68449]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#DFC99B] transition-colors group-hover:text-[#FAF7F2]" />
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
