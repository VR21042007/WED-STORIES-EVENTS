import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { STORIES, STORY_CATEGORIES } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Stories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? STORIES
      : STORIES.filter((item) => item.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="stories" className="relative scroll-mt-16 overflow-hidden bg-[#141210] pb-20 pt-8 text-[#FAF7F2] sm:pb-28 sm:pt-12 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#DFC99B]">
              <span className="h-px w-8 bg-[#C5A267]" />
              <span>Their work</span>
            </div>
            <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.08] sm:text-6xl">
              Stages they&apos;ve <span className="font-script text-[1.1em] text-[#F1DDAE]">lit up.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF7F2]/65">
              Each photo switches on as you reach it. Tap one to see it full screen, or ask for the same look.
            </p>
          </div>

          <div role="tablist" aria-label="Filter stages by category" className="flex flex-wrap gap-2">
            {STORY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs tracking-[0.08em] transition-all duration-300 ${
                    isActive
                      ? 'border-[#DFC99B] bg-[#DFC99B] text-[#141210]'
                      : 'border-[#FAF7F2]/20 text-[#FAF7F2]/70 hover:border-[#DFC99B]/60 hover:text-[#FAF7F2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Swipe strip on phones, mosaic on desktop */}
      <motion.div
        layout
        className="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:pb-0 lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((story, idx) => (
            <motion.figure
              key={story.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative w-[82vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-2xl bg-[#1F1B18] md:w-auto md:max-w-none ${
                activeCategory === 'All' ? story.span : 'md:col-span-6'
              }`}
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="block w-full cursor-zoom-in text-left md:h-full"
                aria-label={`View ${story.title} in full screen`}
              >
                <div className={`relative overflow-hidden md:h-full ${activeCategory === 'All' ? story.aspect : 'aspect-[4/3]'} max-md:aspect-[4/5]`}>
                  <motion.img
                    src={story.image}
                    alt={story.alt}
                    loading="lazy"
                    initial={{ filter: 'brightness(0.22) saturate(0.3)' }}
                    whileInView={{ filter: 'brightness(1) saturate(1.05)' }}
                    viewport={{ once: true, amount: 0.55 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/10 to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#1D1B1A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 pb-16 sm:p-6 sm:pb-16">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#DFC99B]">
                      {story.category} &middot; {story.subtitle}
                    </span>
                    <h3 className="mt-1.5 font-editorial text-2xl leading-snug sm:text-[1.7rem]">{story.title}</h3>
                  </figcaption>
                </div>
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hello Wed Stories Events! I loved the "${story.title}" (${story.subtitle}) on your website and would love something similar for my event.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-cta={`story-${story.id}`}
                className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#FAF7F2]/95 px-4 py-2 text-[11px] font-medium text-[#1D1B1A] transition-colors hover:bg-[#25D366] sm:left-6"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#128C4A]" />
                Want this look?
              </a>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-3 px-6 text-center text-[11px] text-[#FAF7F2]/45 md:hidden">Swipe for more &rarr;</p>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1B1A]/95 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#DFC99B] hover:text-[#DFC99B]"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-4 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#DFC99B] hover:text-[#DFC99B] sm:left-8"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next photograph"
                  className="absolute right-4 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#DFC99B] hover:text-[#DFC99B] sm:right-8"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[74vh] w-auto max-w-full object-contain shadow-2xl"
              />
              <div className="mt-5 text-center text-[#FAF7F2]">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#DFC99B]">
                  {activeItem.category} &middot; {activeItem.subtitle}
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-light sm:text-3xl">
                  {activeItem.title}
                </h3>
                <div className="mt-3 flex items-center justify-center gap-5">
                  <span className="text-xs text-[#FAF7F2]/60">
                    {lightboxIndex + 1} / {filtered.length}
                  </span>
                  <span className="h-3 w-px bg-[#FAF7F2]/25" />
                  <a
                    href={getWhatsAppUrl(
                      `Hello Wed Stories Events! I loved the "${activeItem.title}" (${activeItem.subtitle}) from your portfolio and would love to know more about creating something similar.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-whatsapp-cta="lightbox"
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#DFC99B] transition-colors hover:text-[#FAF7F2]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>Enquire About This Style</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
