import React, { useEffect, useState } from 'react';
import { CalendarCheck, Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import {
  buildWhatsAppUrl,
  getMaxIsoDate,
  getTodayIsoDate,
  isValidEmail,
  isValidPhone,
} from '../utils/formatters';

interface ReservationFormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

type ReservationErrors = Partial<Record<keyof ReservationFormState, string>>;

export function Reservation() {
  const { config, prefilledReservationNote, setPrefilledReservationNote } = useRestaurant();

  const today = getTodayIsoDate();
  const maxDate = getMaxIsoDate(config.reservation.advanceBookingDays);

  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    email: '',
    date: today,
    time: config.reservation.timeSlots[3] ?? config.reservation.timeSlots[0],
    guests: '2',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefilledReservationNote) return;
    setForm((prev) => ({
      ...prev,
      specialRequests: prefilledReservationNote,
    }));
    setSubmittedMessage(null);
    setPrefilledReservationNote('');
  }, [prefilledReservationNote, setPrefilledReservationNote]);

  const validate = (): ReservationErrors => {
    const nextErrors: ReservationErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidPhone(form.phone)) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.date) {
      nextErrors.date = 'Select a reservation date.';
    } else if (form.date < today) {
      nextErrors.date = 'Reservation date cannot be in the past.';
    } else if (form.date > maxDate) {
      nextErrors.date = `Reservations are open up to ${config.reservation.advanceBookingDays} days ahead.`;
    }
    if (!form.time) {
      nextErrors.time = 'Select a preferred seating time.';
    }
    const guestsCount = Number(form.guests);
    if (!guestsCount || guestsCount < 1 || guestsCount > config.reservation.maxPartySize) {
      nextErrors.guests = `Select between 1 and ${config.reservation.maxPartySize} guests.`;
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const messageLines = [
      `Hello ${config.brand.name},`,
      `I would like to request a table reservation:`,
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Email: ${form.email.trim()}`,
      `• Date: ${form.date}`,
      `• Seating Time: ${form.time}`,
      `• Party Size: ${form.guests} ${Number(form.guests) === 1 ? 'Guest' : 'Guests'}`,
      form.specialRequests.trim()
        ? `• Special Requests: ${form.specialRequests.trim()}`
        : null,
      '',
      'Please let me know if this table is available and confirmed.',
    ].filter(Boolean);

    setSubmittedMessage(messageLines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = submittedMessage
    ? buildWhatsAppUrl(config.contact.whatsappNumber, submittedMessage)
    : buildWhatsAppUrl(
        config.contact.whatsappNumber,
        `Hello ${config.brand.name}, I would like to enquire about reserving a table.`
      );

  return (
    <section
      id="reservations"
      aria-labelledby="reservation-heading"
      className="bg-brand-white text-brand-charcoal py-20 md:py-28 border-b border-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Policy & Concierge Notes */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold-deep mb-3">
                {config.reservation.eyebrow}
              </p>
              <h2
                id="reservation-heading"
                className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-tight text-brand-charcoal mb-4"
                style={{ textWrap: 'balance' }}
              >
                {config.reservation.heading}
              </h2>
              <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-8">
                {config.reservation.intro}
              </p>

              <div className="border-t border-brand-beige pt-6 space-y-3">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-brand-charcoal">
                  Dining Room Notes
                </h3>
                <ul className="space-y-2.5 text-sm text-brand-charcoal/75 leading-relaxed">
                  {config.reservation.seatingPolicy.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-brand-gold-deep font-editorial text-base leading-snug">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-brand-ivory border border-brand-beige p-5 text-xs text-brand-charcoal/80 leading-relaxed space-y-3">
              <p>{config.reservation.confirmationNotice}</p>
              <div className="pt-2 border-t border-brand-beige flex flex-wrap items-center justify-between gap-3">
                <span className="font-medium text-brand-charcoal tabular-nums">
                  Desk: {config.contact.phoneDisplay}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-gold-deep hover:text-brand-charcoal"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Direct WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Reservation Form / Generated Request Preview */}
          <div className="lg:col-span-7 bg-brand-ivory border border-brand-beige p-6 sm:p-10">
            {submittedMessage ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CalendarCheck
                    className="w-6 h-6 text-brand-gold-deep shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial text-3xl font-medium text-brand-charcoal">
                      Reservation Request Prepared
                    </h3>
                    <p className="text-sm text-brand-charcoal/75 mt-1">
                      Please send the formatted message below via WhatsApp. Your table
                      is pending until confirmed directly by our hospitality desk.
                    </p>
                  </div>
                </div>

                <pre className="bg-brand-white border border-brand-beige p-4 sm:p-5 text-xs sm:text-sm text-brand-charcoal whitespace-pre-wrap font-sans leading-relaxed tabular-nums">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3 border border-brand-charcoal/30 bg-brand-white text-brand-charcoal text-xs font-semibold tracking-wider uppercase hover:border-brand-charcoal transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                        <span>Copied Request</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="min-h-12 px-4 py-3 text-xs font-semibold tracking-wider uppercase text-brand-charcoal/75 hover:text-brand-charcoal underline underline-offset-4"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="e.g. Aarav Kapoor"
                      className="w-full min-h-11 px-4 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 98200 00000"
                      className="w-full min-h-11 px-4 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal tabular-nums focus:outline-none focus:border-brand-charcoal"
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
                    htmlFor="res-email"
                    className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="guest@example.com"
                    className="w-full min-h-11 px-4 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      min={today}
                      max={maxDate}
                      value={form.date}
                      onChange={(e) => {
                        setForm({ ...form, date: e.target.value });
                        if (errors.date) setErrors({ ...errors, date: undefined });
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="w-full min-h-11 px-3.5 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal tabular-nums focus:outline-none focus:border-brand-charcoal"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Seating Time *
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => {
                        setForm({ ...form, time: e.target.value });
                        if (errors.time) setErrors({ ...errors, time: undefined });
                      }}
                      aria-invalid={Boolean(errors.time)}
                      className="w-full min-h-11 px-3.5 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal tabular-nums focus:outline-none focus:border-brand-charcoal"
                    >
                      {config.reservation.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.time}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                    >
                      Guests *
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => {
                        setForm({ ...form, guests: e.target.value });
                        if (errors.guests) setErrors({ ...errors, guests: undefined });
                      }}
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full min-h-11 px-3.5 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal tabular-nums focus:outline-none focus:border-brand-charcoal"
                    >
                      {Array.from(
                        { length: config.reservation.maxPartySize },
                        (_, idx) => idx + 1
                      ).map((num) => (
                        <option key={num} value={String(num)}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-requests"
                    className="block text-xs font-semibold tracking-wider uppercase text-brand-charcoal mb-2"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={form.specialRequests}
                    onChange={(e) =>
                      setForm({ ...form, specialRequests: e.target.value })
                    }
                    placeholder="Dietary preferences, anniversary celebration, seating preference..."
                    className="w-full px-4 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="min-h-12 px-7 py-3.5 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 hover:bg-brand-gold-deep transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold-deep"
                  >
                    Prepare Reservation Request
                  </button>

                  <span className="text-xs text-brand-charcoal/65">
                    Pending restaurant confirmation via WhatsApp or phone
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
