import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/content';

export default function Navbar({ ready = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryLinks = NAV_LINKS.filter((link) => link.href !== '#enquiry');

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? 'bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#1D1B1A]/10 py-3.5 shadow-[0_8px_30px_rgba(29,27,26,0.05)]'
          : 'bg-transparent border-b border-transparent py-7'
      }`}
    >
      <p className="absolute inset-x-0 top-0 bg-[#C5A267] px-4 py-1 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-[#1D1B1A]">
        <span className="hidden sm:inline">Preview for Wed Stories Events &middot; </span>
        Demo &middot; not the live site
      </p>
      <div className="mx-auto mt-5 flex max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 focus:outline-none"
          aria-label={BRAND.name}
        >
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className={`rounded-full object-cover transition-all duration-500 ${
              scrolled
                ? 'h-9 w-9 ring-1 ring-[#1D1B1A]/15'
                : 'h-10 w-10 ring-1 ring-[#FAF7F2]/35'
            }`}
          />
          <div className="flex flex-col">
            <span
              className={`font-editorial text-base sm:text-lg tracking-[0.26em] font-normal transition-colors duration-500 ${
                scrolled ? 'text-[#1D1B1A]' : 'text-[#FAF7F2]'
              }`}
            >
              {BRAND.name}
            </span>
          </div>
        </a>

        {/* Minimal Editorial Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
          {primaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-[11px] uppercase tracking-[0.24em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                scrolled
                  ? 'text-[#1D1B1A]/75 hover:text-[#1D1B1A] after:bg-[#C5A267]'
                  : 'text-[#FAF7F2]/80 hover:text-[#FAF7F2] after:bg-[#DFC99B]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#enquiry"
            className={`border px-5 py-2 text-[11px] uppercase tracking-[0.24em] transition-all duration-500 ${
              scrolled
                ? 'border-[#1D1B1A]/80 bg-[#1D1B1A] text-[#FAF7F2] hover:bg-transparent hover:text-[#1D1B1A]'
                : 'border-[#FAF7F2]/40 bg-transparent text-[#FAF7F2] hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10'
            }`}
          >
            Enquire
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className={`inline-flex items-center justify-center p-2 transition-colors md:hidden ${
            scrolled ? 'text-[#1D1B1A]' : 'text-[#FAF7F2]'
          }`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#1D1B1A]/10 bg-[#FAF7F2]/98 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col px-6 py-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[#1D1B1A]/8 py-3.5 text-xs uppercase tracking-[0.24em] text-[#1D1B1A]/85 last:border-none"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
