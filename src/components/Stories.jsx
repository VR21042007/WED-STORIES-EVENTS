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
    <section
      id="stories"
      className="relative bg-[#FAF7F2] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
              <span className="h-px w-8 bg-[#C5A267]" />
              <span>Our Wedding Stories</span>
            </div>
            <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.12] text-[#1D1B1A] sm:text-5xl lg:text-6xl">
              An Editorial Look at{' '}
              <span className="italic font-normal text-[#A68449]">
                Our Recent Work.
              </span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter wedding stories by category"
            className="flex flex-wrap gap-2"
          >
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
                  className={`px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${
                    isActive
                      ? 'border-[#1D1B1A] bg-[#1D1B1A] text-[#FAF7F2]'
                      : 'border-[#1D1B1A]/15 bg-transparent text-[#5C544E] hover:border-[#C5A267] hover:text-[#1D1B1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Large Editorial Masonry-style Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8"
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
                className={`group relative overflow-hidden bg-[#EFE6D8] ${
                  activeCategory === 'All' ? story.span : 'md:col-span-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A267]"
                  aria-label={`View ${story.title} in full screen`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      activeCategory === 'All' ? story.aspect : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={story.image}
                      alt={story.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D1B1A]/75 via-[#1D1B1A]/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                    {/* Hover expand badge */}
                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#1D1B1A] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>

                    {/* Caption overlay */}
                    <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2]">
                      <span className="text-[10px] uppercase tracking-[0.28em] text-[#DFC99B]">
                        {story.category} &mdash; {story.subtitle}
                      </span>
                      <h3 className="mt-1.5 font-editorial text-2xl font-normal leading-snug sm:text-3xl">
                        {story.title}
                      </h3>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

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
