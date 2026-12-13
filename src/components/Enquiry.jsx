import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { BRAND, EVENT_TYPES } from '../data/content';
import {
  buildEnquiryMessage,
  getMenuOptionWhatsAppUrl,
  getWhatsAppUrl,
  validateEnquiryForm,
  WHATSAPP_MENU_OPTIONS,
  WHATSAPP_NUMBER,
} from '../config/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const PREFILL_EVENT = 'wse:prefill-enquiry';

// "Book this" buttons call this; the form picks the event type and focuses the name field.
export function prefillEnquiry(eventType) {
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { eventType } }));
}

const INITIAL_FORM = {
  name: '',
  phone: '',
  eventType: EVENT_TYPES[0],
  eventDate: '',
  message: '',
};

// Inline "fill in the blank" field that sits inside the invitation sentence.
const blank =
  'mx-1 inline-block min-w-0 border-0 border-b-2 bg-transparent px-1 py-0.5 text-center font-editorial text-[1.15em] text-[#4A0F1A] placeholder:text-[#A68449]/55 focus:outline-none';

function Blank({ id, error, className = '', as: Tag = 'input', ...props }) {
  return (
    <Tag
      id={id}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`${blank} ${error ? 'border-rose-700' : 'border-[#C5A267]/60 focus:border-[#4A0F1A]'} ${className}`}
      {...props}
    />
  );
}

export default function Enquiry() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    const onPrefill = (e) => {
      const eventType = e.detail?.eventType;
      if (!EVENT_TYPES.includes(eventType)) return;
      setForm((prev) => ({ ...prev, eventType }));
      window.setTimeout(() => document.getElementById('enquiry-name')?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submittedUrl) setSubmittedUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors: validationErrors } = validateEnquiryForm(form);
    if (!valid) {
      setErrors(validationErrors);
      setSubmittedUrl('');
      return;
    }
    const whatsappUrl = getWhatsAppUrl(buildEnquiryMessage(form));
    setErrors({});
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const preview = buildEnquiryMessage({
    name: form.name || '…',
    phone: form.phone || '…',
    eventType: form.eventType,
    eventDate: form.eventDate || '…',
    message: form.message || '…',
  });

  const errorList = Object.entries(errors);

  return (
    <section id="enquiry" className="relative scroll-mt-16 overflow-hidden bg-[#F3ECE1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
            <span className="h-px w-8 bg-[#C5A267]" />
            <span>Your enquiry</span>
          </div>
          <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.08] text-[#1D1B1A] sm:text-6xl">
            Fill the card. <span className="font-script text-[1.1em] text-[#A68449]">We&apos;ll reply.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* The invitation card */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28, rotate: -0.6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[28px] bg-[#FFFDF8] p-3 shadow-[0_30px_80px_rgba(74,15,26,0.14)] lg:col-span-7"
          >
            <div className="relative rounded-[22px] border border-[#C5A267]/70 p-6 outline outline-1 outline-offset-[-8px] outline-[#C5A267]/35 sm:p-10">
              {['left-3 top-3', 'right-3 top-3 rotate-90', 'right-3 bottom-3 rotate-180', 'left-3 bottom-3 -rotate-90'].map((pos) => (
                <svg key={pos} aria-hidden="true" viewBox="0 0 24 24" className={`absolute h-6 w-6 text-[#C5A267] ${pos}`}>
                  <path d="M2 22V8a6 6 0 0 1 6-6h14" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="8" cy="8" r="1.6" fill="currentColor" />
                </svg>
              ))}

              <p className="text-center font-script text-3xl text-[#A68449] sm:text-4xl">Wed Stories</p>
              <p className="mt-1 text-center text-[10px] uppercase tracking-[0.34em] text-[#5C544E]">
                request for a stage
              </p>

              <div className="mt-8 font-editorial text-xl leading-[2.3] text-[#1D1B1A] sm:text-2xl sm:leading-[2.4]">
                <label htmlFor="enquiry-name">Namaste, I&apos;m</label>
                <Blank
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  placeholder="your name"
                  value={form.name}
                  error={errors.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="w-[11rem] sm:w-[13rem]"
                />
                <label htmlFor="enquiry-type">and we&apos;re planning a</label>
                <Blank
                  as="select"
                  id="enquiry-type"
                  name="eventType"
                  value={form.eventType}
                  error={errors.eventType}
                  onChange={(e) => updateField('eventType', e.target.value)}
                  className="w-full cursor-pointer sm:w-auto sm:max-w-full"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Blank>
                <label htmlFor="enquiry-date">on</label>
                <Blank
                  id="enquiry-date"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  error={errors.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className="w-[12.5rem] cursor-pointer"
                />
                .
                <label htmlFor="enquiry-message" className="mt-2 block">
                  A little about it:
                </label>
                <Blank
                  as="textarea"
                  id="enquiry-message"
                  name="message"
                  rows={2}
                  placeholder="venue, guest count, colours you love…"
                  value={form.message}
                  error={errors.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className="!mx-0 block w-full resize-none !text-left text-lg"
                />
                <label htmlFor="enquiry-phone">Reach me on</label>
                <Blank
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  error={errors.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-[11.5rem]"
                />
                .
              </div>

              {errorList.length > 0 && (
                <ul role="alert" className="mt-4 space-y-1 text-xs text-rose-800">
                  {errorList.map(([field, msg]) => (
                    <li key={field} id={`enquiry-${field === 'eventType' ? 'type' : field === 'eventDate' ? 'date' : field}-error`}>
                      {msg}
                    </li>
                  ))}
                </ul>
              )}

              <button
                type="submit"
                className="mt-8 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#0B2E17] shadow-[0_12px_30px_rgba(37,211,102,0.3)] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send on WhatsApp
              </button>

              {submittedUrl && (
                <div role="status" className="mt-5 flex items-start gap-3 rounded-xl bg-[#F3ECE1] p-4 text-xs text-[#1D1B1A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68449]" />
                  <span>
                    Your message is ready. If WhatsApp did not open,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-whatsapp-cta="form-fallback"
                      className="font-medium text-[#A68449] underline"
                    >
                      open it here
                    </a>
                    .
                  </span>
                </div>
              )}
            </div>
          </motion.form>

          {/* Live WhatsApp preview + quick options */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <div className="flex items-center gap-3 bg-[#075E54] px-5 py-3.5 text-white">
                <img src={BRAND.logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-white/40" />
                <div>
                  <p className="text-sm">{BRAND.name}</p>
                  <p className="text-[11px] text-white/70">This is what they&apos;ll receive</p>
                </div>
              </div>
              <div className="bg-[#ECE5DD] p-4">
                <div className="ml-auto max-w-[92%] whitespace-pre-line rounded-xl rounded-tr-sm bg-[#DCF8C6] px-4 py-3 text-[13px] leading-relaxed text-[#1D1B1A] shadow-sm">
                  {preview}
                </div>
              </div>
            </div>

            <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-[#A68449]">Or tap one quick message</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {WHATSAPP_MENU_OPTIONS.map((option) => (
                <a
                  key={option.id}
                  href={getMenuOptionWhatsAppUrl(option)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-whatsapp-cta={`contact-menu-${option.id}`}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#1D1B1A]/15 bg-[#FFFDF8] px-3.5 py-2 text-xs text-[#1D1B1A] transition-all duration-200 hover:border-[#075E54] hover:bg-[#075E54] hover:text-white"
                >
                  {option.label}
                  <ArrowUpRight className="h-3 w-3 text-[#A68449] group-hover:text-white/80" />
                </a>
              ))}
            </div>

            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="mt-8 inline-flex items-center gap-3 font-editorial text-2xl text-[#1D1B1A] transition-colors hover:text-[#A68449]"
            >
              <Phone className="h-5 w-5 text-[#A68449]" />
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
