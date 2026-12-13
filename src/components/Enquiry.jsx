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
  WHATSAPP_MENU_WELCOME,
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

export default function Enquiry() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const quickWhatsAppUrl = getWhatsAppUrl();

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

    const personalizedMessage = buildEnquiryMessage(form);
    const whatsappUrl = getWhatsAppUrl(personalizedMessage);

    setErrors({});
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="enquiry"
      className="relative scroll-mt-20 bg-[#F7ECE8]/70 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Invitation & Direct WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#A68449]">
              <span className="h-px w-8 bg-[#C5A267]" />
              <span>Begin Your Story</span>
            </div>

            <h2 className="mt-5 font-editorial text-4xl font-light leading-[1.12] text-[#1D1B1A] sm:text-5xl lg:text-6xl">
              Let&apos;s Create Your{' '}
              <span className="italic font-normal text-[#A68449]">
                Perfect Celebration.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-[1.85] text-[#5C544E] sm:text-base">
              Share your vision, preferred date, and celebration style. Connect
              with us directly on WhatsApp or send your details through the
              form—we will respond personally to begin planning.
            </p>

            {/* Quick-Tap Interactive WhatsApp Menu */}
            <div className="mt-8 border border-[#1D1B1A]/10 bg-[#FAF7F2]/90 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#A68449]">
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>Instant WhatsApp Enquiry</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#1D1B1A]/85 sm:text-[13px]">
                {WHATSAPP_MENU_WELCOME}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {WHATSAPP_MENU_OPTIONS.map((option) => (
                  <a
                    key={option.id}
                    href={getMenuOptionWhatsAppUrl(option)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-whatsapp-cta={`contact-menu-${option.id}`}
                    className="group inline-flex items-center gap-1.5 border border-[#1D1B1A]/15 bg-[#FAF7F2] px-3 py-2 text-xs text-[#1D1B1A] transition-all duration-200 hover:border-[#1D1B1A] hover:bg-[#1D1B1A] hover:text-[#FAF7F2]"
                  >
                    <span>{option.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#A68449] transition-colors group-hover:text-[#DFC99B]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-whatsapp-cta="contact"
                className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#1D1B1A] border-b border-[#C5A267] pb-1 transition-colors hover:text-[#A68449]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#A68449]" />
                <span>Direct WhatsApp Chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <div className="flex items-center gap-2.5 text-sm text-[#5C544E]">
                <Phone className="h-4 w-4 text-[#A68449]" />
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="tracking-wide text-[#1D1B1A] hover:text-[#A68449] transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="border border-[#1D1B1A]/10 bg-[#FAF7F2] p-8 shadow-[0_24px_60px_rgba(29,27,26,0.05)] sm:p-12"
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] uppercase tracking-[0.24em] text-[#5C544E]"
                  >
                    Your Name <span className="text-[#A68449]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Full name"
                    className={`mt-2.5 w-full border-b bg-transparent py-3 text-sm text-[#1D1B1A] placeholder:text-[#5C544E]/45 focus:outline-none ${
                      errors.name
                        ? 'border-rose-700/70 focus:border-rose-700'
                        : 'border-[#1D1B1A]/20 focus:border-[#C5A267]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="mt-2 text-xs text-rose-800"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11px] uppercase tracking-[0.24em] text-[#5C544E]"
                  >
                    Phone Number <span className="text-[#A68449]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`mt-2.5 w-full border-b bg-transparent py-3 text-sm text-[#1D1B1A] placeholder:text-[#5C544E]/45 focus:outline-none ${
                      errors.phone
                        ? 'border-rose-700/70 focus:border-rose-700'
                        : 'border-[#1D1B1A]/20 focus:border-[#C5A267]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-2 text-xs text-rose-800"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-type"
                    className="block text-[11px] uppercase tracking-[0.24em] text-[#5C544E]"
                  >
                    Event Type <span className="text-[#A68449]">*</span>
                  </label>
                  <select
                    id="enquiry-type"
                    name="eventType"
                    required
                    aria-invalid={Boolean(errors.eventType)}
                    aria-describedby={
                      errors.eventType ? 'enquiry-type-error' : undefined
                    }
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                    className="mt-2.5 w-full border-b border-[#1D1B1A]/20 bg-transparent py-3 text-sm text-[#1D1B1A] focus:border-[#C5A267] focus:outline-none"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#FAF7F2]">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p
                      id="enquiry-type-error"
                      role="alert"
                      className="mt-2 text-xs text-rose-800"
                    >
                      {errors.eventType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-[11px] uppercase tracking-[0.24em] text-[#5C544E]"
                  >
                    Event Date <span className="text-[#A68449]">*</span>
                  </label>
                  <input
                    id="enquiry-date"
                    name="eventDate"
                    type="date"
                    required
                    aria-invalid={Boolean(errors.eventDate)}
                    aria-describedby={
                      errors.eventDate ? 'enquiry-date-error' : undefined
                    }
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    className={`mt-2.5 w-full border-b bg-transparent py-3 text-sm text-[#1D1B1A] focus:outline-none ${
                      errors.eventDate
                        ? 'border-rose-700/70 focus:border-rose-700'
                        : 'border-[#1D1B1A]/20 focus:border-[#C5A267]'
                    }`}
                  />
                  {errors.eventDate && (
                    <p
                      id="enquiry-date-error"
                      role="alert"
                      className="mt-2 text-xs text-rose-800"
                    >
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] uppercase tracking-[0.24em] text-[#5C544E]"
                  >
                    Message <span className="text-[#A68449]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={3}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'enquiry-message-error' : undefined
                    }
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us about your venue, expected guest count, or vision for the celebration..."
                    className={`mt-2.5 w-full resize-y border-b bg-transparent py-3 text-sm text-[#1D1B1A] placeholder:text-[#5C544E]/45 focus:outline-none ${
                      errors.message
                        ? 'border-rose-700/70 focus:border-rose-700'
                        : 'border-[#1D1B1A]/20 focus:border-[#C5A267]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="enquiry-message-error"
                      role="alert"
                      className="mt-2 text-xs text-rose-800"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[#5C544E]">
                  Submitting opens WhatsApp with your personalized enquiry
                  pre-filled for {BRAND.phoneDisplay}.
                </p>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2.5 border border-[#C5A267] bg-[#C5A267] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium text-[#1D1B1A] transition-all duration-300 hover:bg-[#1D1B1A] hover:border-[#1D1B1A] hover:text-[#FAF7F2] cursor-pointer"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 border border-[#C5A267]/40 bg-[#F3ECE1] p-4 text-xs text-[#1D1B1A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A68449]" />
                  <span>
                    Your personalized WhatsApp enquiry is ready. If WhatsApp did
                    not open automatically,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-whatsapp-cta="form-fallback"
                      className="font-medium underline text-[#A68449]"
                    >
                      open your pre-filled WhatsApp chat here
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
