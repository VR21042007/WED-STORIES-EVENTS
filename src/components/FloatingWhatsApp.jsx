import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { BRAND } from '../data/content';
import {
  getMenuOptionWhatsAppUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_MENU_OPTIONS,
  WHATSAPP_MENU_WELCOME,
} from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp({ visible = true }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-[60] flex flex-col items-end sm:bottom-7 sm:right-7"
    >
      {/* Interactive WhatsApp Enquiry Menu Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="WhatsApp Enquiry Menu"
            data-whatsapp-menu="floating-panel"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3.5 w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-2xl border border-[#C6A66B]/40 bg-[#F5EFE5] shadow-[0_24px_64px_rgba(73,58,50,0.22)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-[#493A32] px-5 py-4 text-[#F5EFE5]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={BRAND.logo}
                    alt={BRAND.name}
                    className="h-10 w-10 rounded-full object-cover ring-1 ring-[#C6A66B]/65"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#C6A66B] ring-2 ring-[#493A32]"
                  />
                </div>
                <div>
                  <p className="font-editorial text-base tracking-[0.16em] text-[#F5EFE5]">
                    {BRAND.name}
                  </p>
                  <p className="text-[11px] tracking-wide text-[#D9C8B5]">
                    WhatsApp Concierge &middot; {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp enquiry menu"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#D9C8B5]/80 transition-colors hover:bg-[#F5EFE5]/10 hover:text-[#F5EFE5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Conversation Body */}
            <div className="max-h-[66vh] overflow-y-auto bg-[#F5EFE5] px-4 py-4">
              {/* Welcome Chat Bubble */}
              <div className="rounded-xl rounded-tl-xs border border-[#D9C8B5]/65 bg-[#FFFDFA] px-4 py-3.5 text-[13px] leading-relaxed text-[#493A32] shadow-[0_2px_10px_rgba(73,58,50,0.05)]">
                <p>{WHATSAPP_MENU_WELCOME}</p>
              </div>

              {/* Selectable Category Options */}
              <div className="mt-3 space-y-1.5" role="list">
                {WHATSAPP_MENU_OPTIONS.map((option, idx) => (
                  <a
                    key={option.id}
                    href={getMenuOptionWhatsAppUrl(option)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-whatsapp-cta={`menu-${option.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-[#C6A66B]/45 bg-[#FFFDFA] px-3.5 py-2.5 text-left text-[#493A32] transition-all duration-200 hover:border-[#C6A66B] hover:bg-[#493A32] hover:text-[#F5EFE5]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-editorial text-xs italic text-[#C6A66B] group-hover:text-[#D9C8B5]">
                        0{idx + 1}
                      </span>
                      <span className="text-[13px] font-normal tracking-wide">
                        {option.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C6A66B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D9C8B5]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Subtle Footer Hint */}
            <div className="border-t border-[#D9C8B5]/60 bg-[#FFFDFA] px-4 py-2.5 text-center text-[10px] tracking-wide text-[#493A32]/70">
              Tap an option to open WhatsApp with your enquiry pre-filled.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={
          open
            ? 'Close WhatsApp enquiry menu'
            : 'Open WhatsApp enquiry menu for Wed Stories Events'
        }
        aria-expanded={open}
        data-whatsapp-cta="floating"
        initial={{ opacity: 0, y: 18, scale: 0.92 }}
        animate={
          visible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 18, scale: 0.92 }
        }
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#493A32]/95 px-4 py-3 text-[#F5EFE5] shadow-[0_14px_34px_rgba(73,58,50,0.28)] ring-1 ring-[#C6A66B]/60 backdrop-blur-md transition-colors duration-300 hover:bg-[#3A2E27] hover:ring-[#C6A66B] sm:px-5 sm:py-3.5 cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5 text-[#D9C8B5]" />
        ) : (
          <WhatsAppIcon className="h-5 w-5 text-[#C6A66B] transition-transform duration-300 group-hover:scale-110" />
        )}
        <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#F5EFE5]/95 sm:inline">
          {open ? 'Close' : 'WhatsApp'}
        </span>
      </motion.button>
    </div>
  );
}
