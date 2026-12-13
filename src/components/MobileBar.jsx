import { Phone } from 'lucide-react';
import { WHATSAPP_NUMBER, getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

// Phones only: Call + Chat always one thumb away.
export default function MobileBar({ visible = true }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[55] grid grid-cols-2 gap-2 border-t border-[#1D1B1A]/10 bg-[#FAF7F2]/95 px-3 pt-2 backdrop-blur-md transition-transform duration-500 sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <a
        href={`tel:+${WHATSAPP_NUMBER}`}
        className="flex items-center justify-center gap-2 rounded-full border border-[#1D1B1A]/80 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1D1B1A]"
      >
        <Phone className="h-4 w-4" /> Call
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-whatsapp-cta="mobile-bar"
        className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#0B2E17]"
      >
        <WhatsAppIcon className="h-4 w-4" /> Chat now
      </a>
    </div>
  );
}
