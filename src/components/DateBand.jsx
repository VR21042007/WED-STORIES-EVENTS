import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart } from 'lucide-react';
import { EVENT_TYPES } from '../data/content';
import { getWhatsAppUrl } from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const todayISO = () => new Date().toISOString().slice(0, 10);

function daysUntil(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((target - now) / 86400000);
}

function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export default function DateBand() {
  const [date, setDate] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[1]);
  const days = useMemo(() => daysUntil(date), [date]);

  const url = date
    ? getWhatsAppUrl(
        `Hello Wed Stories Events! Is ${prettyDate(date)} available for ${eventType}? I found you on your website.`
      )
    : null;

  return (
    <section aria-labelledby="date-check-title" className="relative overflow-hidden bg-[#4A0F1A] text-[#FAF7F2]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 38px, rgba(0,0,0,0.35) 38px 76px)' }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#DFC99B]">Check your date</p>
          <h2 id="date-check-title" className="mt-3 font-editorial text-4xl font-light leading-[1.05] sm:text-6xl">
            Is your day <span className="font-script text-[1.15em] text-[#F7D9A8]">still free?</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
            Pick your date and the occasion. We open WhatsApp with the question already written, so
            you only press send.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-[#DFC99B]/35 bg-[#FAF7F2] p-5 text-[#1D1B1A] shadow-[0_30px_70px_rgba(0,0,0,0.35)] sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-[11px] uppercase tracking-[0.22em] text-[#5C544E]">
                Your date
                <input
                  type="date"
                  min={todayISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-2 block w-full min-w-0 rounded-lg border border-[#1D1B1A]/15 bg-white px-3 py-3 text-sm normal-case tracking-normal text-[#1D1B1A] focus:border-[#C5A267] focus:outline-none"
                />
              </label>
              <label className="block text-[11px] uppercase tracking-[0.22em] text-[#5C544E]">
                Occasion
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-2 block w-full min-w-0 rounded-lg border border-[#1D1B1A]/15 bg-white px-3 py-3 text-sm normal-case tracking-normal text-[#1D1B1A] focus:border-[#C5A267] focus:outline-none"
                >
                  {EVENT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-5 flex min-h-[3.5rem] items-center gap-3 rounded-xl bg-[#F3ECE1] px-4 py-3" aria-live="polite">
              <CalendarHeart className="h-5 w-5 shrink-0 text-[#A68449]" />
              <p className="text-sm text-[#1D1B1A]">
                {days === null && 'Choose a date to see how many days you have left.'}
                {days === 0 && 'That is today! Message now for a quick check.'}
                {days > 0 && (
                  <>
                    <span className="font-editorial text-2xl text-[#4A0F1A]">{days}</span> days to go.
                    Stage dates go first, so ask early.
                  </>
                )}
                {days < 0 && 'That date has passed. Please pick an upcoming one.'}
              </p>
            </div>

            <a
              href={url && days >= 0 ? url : undefined}
              aria-disabled={!url || days < 0}
              target="_blank"
              rel="noopener noreferrer"
              data-whatsapp-cta="date-check"
              onClick={(e) => (!url || days < 0) && e.preventDefault()}
              className={`mt-5 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] transition-all ${
                url && days >= 0
                  ? 'bg-[#25D366] text-[#0B2E17] shadow-[0_10px_26px_rgba(37,211,102,0.3)] hover:-translate-y-0.5'
                  : 'cursor-not-allowed bg-[#1D1B1A]/10 text-[#1D1B1A]/40'
              }`}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Check availability on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
