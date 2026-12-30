import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  ENQUIRY_EMAIL,
  ENQUIRY_WHATSAPP_DISPLAY,
  FORMSUBMIT_ENDPOINT,
} from '../config/contact';
import { TRIPS } from '../data/tripsData';

function resolveInitialTripId(bookingSummary) {
  if (!bookingSummary) return TRIPS[0]?.id || 'spiti';
  const match = TRIPS.find(
    (t) =>
      t.id === bookingSummary.tripId || t.title === bookingSummary.tripTitle
  );
  return match ? match.id : TRIPS[0]?.id || 'spiti';
}

function getDefaultName(user, studentUser) {
  return (
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    studentUser?.name ||
    ''
  );
}

function getDefaultEmail(user, studentUser) {
  return user?.email || studentUser?.email || '';
}

export default function BookingConfirmModal({
  isOpen,
  onClose,
  bookingSummary,
  user = null,
  studentUser = null,
}) {
  const dialogRef = useRef(null);

  const [fullName, setFullName] = useState(() => getDefaultName(user, studentUser));
  const [email, setEmail] = useState(() => getDefaultEmail(user, studentUser));
  const [phone, setPhone] = useState('');
  const [selectedTripId, setSelectedTripId] = useState(() =>
    resolveInitialTripId(bookingSummary)
  );
  const [travelers, setTravelers] = useState('1');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setFullName(getDefaultName(user, studentUser));
      setEmail(getDefaultEmail(user, studentUser));
      setPhone(studentUser?.phone || '');
      setSelectedTripId(resolveInitialTripId(bookingSummary));
      setTravelers('1');
      setPreferredDate('');
      setNotes('');
      setHoneypot('');
      setFormError('');
      setIsSubmitting(false);
      setSubmittedState(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, user, studentUser, bookingSummary]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  };

  const selectedTrip =
    TRIPS.find((t) => t.id === selectedTripId) || TRIPS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim()) {
      // Silently ignore spam honeypot triggers without calling external endpoints
      return;
    }

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedTravelers = travelers.trim();
    const trimmedDate = preferredDate.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !trimmedEmail) {
      setFormError('Please enter your full name and email address.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    const tripTitle = selectedTrip?.title || 'Safar Unscripted Trip';
    const subject = `New Safar Unscripted Enquiry — ${tripTitle}`;

    const messageLines = [
      `Hi Safar Unscripted! I want to enquire about a trip.`,
      `Destination: ${tripTitle}`,
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      trimmedPhone ? `Phone / WhatsApp: ${trimmedPhone}` : null,
      trimmedTravelers ? `Group Size: ${trimmedTravelers}` : null,
      trimmedDate ? `Preferred Dates / Month: ${trimmedDate}` : null,
      trimmedNotes ? `Notes: ${trimmedNotes}` : null,
    ].filter(Boolean);

    const formattedMessage = messageLines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    const mailtoUrl = buildMailtoUrl(subject, formattedMessage);

    let emailSent = false;
    let emailError = '';

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone || 'Not provided',
          destination: tripTitle,
          travelers: trimmedTravelers || 'Not specified',
          preferred_date: trimmedDate || 'Flexible',
          message: trimmedNotes || 'No additional notes',
          _subject: subject,
          _replyto: trimmedEmail,
          _template: 'table',
          _honey: honeypot,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (
        response.ok &&
        payload?.success !== false &&
        payload?.success !== 'false'
      ) {
        emailSent = true;
      } else {
        emailError =
          payload?.message ||
          `Email delivery returned status ${response.status}. Please use WhatsApp or Email App below.`;
      }
    } catch (err) {
      emailError =
        err?.message ||
        'Could not send email automatically (network or ad blocker). Please use WhatsApp or Open in Email App below.';
    } finally {
      setIsSubmitting(false);
    }

    setSubmittedState({
      tripTitle,
      fullName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      travelers: trimmedTravelers,
      preferredDate: trimmedDate,
      notes: trimmedNotes,
      formattedMessage,
      whatsappUrl,
      mailtoUrl,
      emailSent,
      emailError,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={() => onClose()}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
      className="m-auto max-h-[90vh] w-[92%] max-w-lg overflow-y-auto rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] p-0 text-[#FFFBF2] shadow-2xl backdrop:bg-[#140E24]/80 backdrop:backdrop-blur-md open:animate-in open:fade-in open:zoom-in-95"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#FFFBF2]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#E11D74] to-[#F59E0B] text-[#FFFBF2] shadow-sm">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="enquiry-modal-title"
                className="font-display text-lg font-extrabold text-[#FFFBF2]"
              >
                {submittedState ? 'Enquiry Summary Ready' : 'Quick Trip Enquiry'}
              </h2>
              <p className="text-xs font-medium text-[#D8D0E8]">
                Direct reply via Email &amp; WhatsApp • Zero spam
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#140E24] hover:text-[#FFFBF2]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submittedState ? (
          <div className="mt-6 space-y-4">
            {submittedState.emailSent ? (
              <div className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/15 p-4 text-center">
                <CheckCircle2
                  className="mx-auto h-9 w-9 text-[#10B981]"
                  aria-hidden="true"
                />
                <p className="font-display mt-2 text-base font-bold text-[#FFFBF2]">
                  Email sent for {submittedState.tripTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">
                  Your enquiry has been emailed directly to{' '}
                  <strong className="text-[#FFFBF2]">{ENQUIRY_EMAIL}</strong>.
                  You can also ping us on WhatsApp below for an instant chat.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#F59E0B]/45 bg-[#F59E0B]/15 p-4 text-left">
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#FFFBF2]">
                      Background email couldn&apos;t complete
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">
                      {submittedState.emailError}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Enquiry Summary Preview */}
            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/75 p-4 text-xs text-[#D8D0E8]">
              <p className="font-bold tracking-wider text-[#14B8A6] uppercase">
                Summary ({submittedState.tripTitle})
              </p>
              <dl className="mt-2 space-y-1">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#D8D0E8]/75">Name:</dt>
                  <dd className="font-semibold text-[#FFFBF2]">{submittedState.fullName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#D8D0E8]/75">Email:</dt>
                  <dd className="font-semibold text-[#FFFBF2]">{submittedState.email}</dd>
                </div>
                {submittedState.phone && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#D8D0E8]/75">Phone:</dt>
                    <dd className="font-semibold text-[#FFFBF2]">{submittedState.phone}</dd>
                  </div>
                )}
                {(submittedState.travelers || submittedState.preferredDate) && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#D8D0E8]/75">Group / Dates:</dt>
                    <dd className="font-semibold text-[#FFFBF2]">
                      {[submittedState.travelers && `${submittedState.travelers} travelers`, submittedState.preferredDate]
                        .filter(Boolean)
                        .join(' • ')}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* One-tap WhatsApp + Email App Actions */}
            <div className="space-y-2.5">
              <a
                href={submittedState.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-5 py-3 text-sm font-extrabold text-[#140E24] shadow-md transition-all hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp ({ENQUIRY_WHATSAPP_DISPLAY})</span>
              </a>

              <a
                href={submittedState.mailtoUrl}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-5 py-2.5 text-xs font-bold text-[#FFFBF2] transition-colors hover:border-[#F59E0B] hover:text-[#FACC15]"
              >
                <Mail className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Open in Email App</span>
              </a>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSubmittedState(null)}
                className="flex-1 cursor-pointer rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] py-2.5 text-xs font-bold text-[#FFFBF2] transition-colors hover:border-[#F59E0B]"
              >
                Edit Enquiry
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] py-2.5 text-xs font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {/* Hidden Spam Honeypot */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label
                htmlFor="enquiry-trip"
                className="mb-1 block text-xs font-bold text-[#FFFBF2]"
              >
                Destination / Trip <span className="text-[#E11D74]">*</span>
              </label>
              <select
                id="enquiry-trip"
                value={selectedTripId}
                onChange={(e) => setSelectedTripId(e.target.value)}
                className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] outline-none focus:border-[#F59E0B]"
              >
                {TRIPS.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#1F1736]">
                    {t.title} ({t.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="mb-1 block text-xs font-bold text-[#FFFBF2]"
                >
                  Full Name <span className="text-[#E11D74]">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-email"
                  className="mb-1 block text-xs font-bold text-[#FFFBF2]"
                >
                  Email Address <span className="text-[#E11D74]">*</span>
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-1 block text-xs font-bold text-[#FFFBF2]"
              >
                Phone / WhatsApp Number{' '}
                <span className="font-normal text-[#D8D0E8]">(Optional)</span>
              </label>
              <input
                id="enquiry-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="enquiry-travelers"
                  className="mb-1 block text-xs font-bold text-[#FFFBF2]"
                >
                  Group Size{' '}
                  <span className="font-normal text-[#D8D0E8]">(Optional)</span>
                </label>
                <input
                  id="enquiry-travelers"
                  type="text"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  placeholder="e.g. 2 friends"
                  className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-dates"
                  className="mb-1 block text-xs font-bold text-[#FFFBF2]"
                >
                  Preferred Dates / Month{' '}
                  <span className="font-normal text-[#D8D0E8]">(Optional)</span>
                </label>
                <input
                  id="enquiry-dates"
                  type="text"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  placeholder="e.g. May 14 or June"
                  className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-notes"
                className="mb-1 block text-xs font-bold text-[#FFFBF2]"
              >
                Notes / Message{' '}
                <span className="font-normal text-[#D8D0E8]">(Optional)</span>
              </label>
              <textarea
                id="enquiry-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Pickup city, private batch question, or gear request..."
                className="w-full resize-none rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
              />
            </div>

            {formError && (
              <p className="rounded-xl border border-[#E11D74]/40 bg-[#E11D74]/15 px-3 py-2 text-xs font-semibold text-[#FFFBF2]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] py-3.5 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#FFFBF2]/10 pt-3 text-[11px] text-[#D8D0E8]">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                <a
                  href={`tel:${ENQUIRY_WHATSAPP_DISPLAY.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1 hover:text-[#FACC15]"
                >
                  <Phone className="h-3 w-3 text-[#14B8A6]" aria-hidden="true" />
                  <span>{ENQUIRY_WHATSAPP_DISPLAY}</span>
                </a>
              </span>
              <a
                href={`mailto:${ENQUIRY_EMAIL}`}
                className="hover:text-[#FACC15]"
              >
                {ENQUIRY_EMAIL}
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
