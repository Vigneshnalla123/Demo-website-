import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { buildWhatsAppUrl, isValidEmail, isValidPhone } from '../utils/formatters';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export function Contact() {
  const { config } = useRestaurant();

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{
    subject: string;
    body: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): ContactErrors => {
    const nextErrors: ContactErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(form.phone)) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = `Website Enquiry from ${form.name.trim()} — ${config.brand.name}`;
    const body = [
      `Hello ${config.brand.name},`,
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n');

    setPreparedDraft({ subject, body });
    setCopied(false);
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    config.contact.whatsappNumber,
    `Hello ${config.brand.name}, I would like to connect with your hospitality team.`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-brand-ivory text-brand-charcoal py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold-deep mb-3">
            {config.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-tight text-brand-charcoal mb-3"
            style={{ textWrap: 'balance' }}
          >
            {config.contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
            {config.contact.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Location, Hours, Directions, Direct Contact & Social */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-white border border-brand-beige p-6 sm:p-8 space-y-6">
              {/* Address & Directions */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-brand-gold-deep">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Location & Directions</span>
                </div>

                <address className="not-italic text-base text-brand-charcoal leading-relaxed">
                  {config.contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="block text-sm text-brand-charcoal/65 mt-0.5">
                    {config.contact.cityCountry}
                  </span>
                </address>

                <a
                  href={config.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center gap-2 px-5 py-2.5 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Opening Hours */}
              <div className="pt-6 border-t border-brand-beige space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-brand-gold-deep">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>Opening Hours</span>
                </div>
                <dl className="space-y-2 text-sm">
                  {config.contact.openingHours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <dt className="font-medium text-brand-charcoal">{entry.days}</dt>
                      <dd className="text-brand-charcoal/75 tabular-nums">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Direct Channels */}
              <div className="pt-6 border-t border-brand-beige space-y-3 text-sm">
                <a
                  href={`tel:${config.contact.phoneRaw}`}
                  className="flex items-center gap-3 text-brand-charcoal hover:text-brand-gold-deep transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-gold-deep shrink-0" aria-hidden="true" />
                  <span>{config.contact.phoneDisplay}</span>
                </a>

                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex items-center gap-3 text-brand-charcoal hover:text-brand-gold-deep transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-brand-gold-deep shrink-0" aria-hidden="true" />
                  <span>{config.contact.email}</span>
                </a>

                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-brand-charcoal hover:text-brand-gold-deep transition-colors"
                >
                  <MessageCircle
                    className="w-4 h-4 text-brand-gold-deep shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Concierge Desk</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-brand-beige flex flex-wrap items-center gap-5 text-xs font-semibold tracking-wider uppercase">
                <a
                  href={config.contact.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-charcoal hover:text-brand-gold-deep transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>{config.contact.social.instagramHandle}</span>
                </a>

                <a
                  href={config.contact.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-charcoal hover:text-brand-gold-deep transition-colors"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                  <span>{config.contact.social.facebookHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form with Honest Demo Handoff */}
          <div className="lg:col-span-7 bg-brand-white border border-brand-beige p-6 sm:p-10">
            <div className="mb-6 pb-5 border-b border-brand-beige">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-charcoal mb-2">
                Send a Hospitality Enquiry
              </h3>
              <p className="text-xs text-brand-charcoal/70 leading-relaxed">
                {config.contact.formNotice}
              </p>
            </div>

            {preparedDraft ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div>
                  <h4 className="font-editorial text-2xl font-medium text-brand-charcoal">
                    Message Validated & Ready to Send
                  </h4>
                  <p className="text-sm text-brand-charcoal/75 mt-1">
                    Because this static showcase does not run a live mail server, your
                    message has not been auto-emailed. Choose your preferred channel below
                    to send it directly:
                  </p>
                </div>

                <pre className="bg-brand-ivory border border-brand-beige p-4 sm:p-5 text-xs sm:text-sm text-brand-charcoal whitespace-pre-wrap font-sans leading-relaxed">
                  {preparedDraft.body}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${config.contact.email}?subject=${encodeURIComponent(
                      preparedDraft.subject
                    )}&body=${encodeURIComponent(preparedDraft.body)}`}
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
                  >
                    <Mail className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(config.contact.whatsappNumber, preparedDraft.body)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 border border-brand-charcoal text-brand-charcoal text-xs font-semibold tracking-wider uppercase hover:bg-brand-ivory transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase text-brand-charcoal/80 hover:text-brand-charcoal"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedDraft(null)}
                    className="min-h-12 px-3 py-3 text-xs font-semibold text-brand-gold-deep underline underline-offset-4"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Full name"
                      className="w-full min-h-11 px-4 py-2.5 bg-brand-ivory/45 border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 98200 00000"
                      className="w-full min-h-11 px-4 py-2.5 bg-brand-ivory/45 border border-brand-beige text-sm text-brand-charcoal tabular-nums focus:outline-none focus:border-brand-charcoal"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="w-full min-h-11 px-4 py-2.5 bg-brand-ivory/45 border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Private dining inquiry, dietary question, feedback, or event details..."
                    className="w-full px-4 py-2.5 bg-brand-ivory/45 border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="min-h-12 px-7 py-3.5 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold-deep"
                >
                  Prepare Enquiry Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
