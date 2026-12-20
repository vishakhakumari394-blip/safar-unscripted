import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { TRIPS } from '../data/tripsData';

const WHATSAPP_NUMBER = '917903079042';
const DISPLAY_PHONE = '+91 7903079042';
const OFFICIAL_EMAIL = 'sidharth.kumar.28n@jaipuria.ac.in';

function resolveInitialTripId(bookingSummary) {
  if (!bookingSummary) return TRIPS[0]?.id || 'spiti';
  const match = TRIPS.find(
    (t) =>
      t.id === bookingSummary.tripId || t.title === bookingSummary.tripTitle
  );
  return match ? match.id : TRIPS[0]?.id || 'spiti';
}

export default function BookingConfirmModal({
  isOpen,
  onClose,
  bookingSummary,
  studentUser,
}) {
  const dialogRef = useRef(null);
  const [fullName, setFullName] = useState(studentUser?.name || '');
  const [phone, setPhone] = useState('');
  const [selectedTripId, setSelectedTripId] = useState(() =>
    resolveInitialTripId(bookingSummary)
  );
  const [groupAndMonth, setGroupAndMonth] = useState('');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setFullName(studentUser?.name || '');
      setPhone(studentUser?.phone || '');
      setSelectedTripId(resolveInitialTripId(bookingSummary));
      setGroupAndMonth('');
      setError('');
      setWhatsappUrl('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, studentUser, bookingSummary]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  };

  const selectedTrip =
    TRIPS.find((t) => t.id === selectedTripId) || TRIPS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedDetails = groupAndMonth.trim();

    if (!trimmedName || !trimmedPhone) {
      setError('Please enter your full name and phone / WhatsApp number.');
      return;
    }

    setError('');
    const lines = [
      'Hi Safar Unscripted! I want to enquire about a trip.',
      `Name: ${trimmedName}`,
      `Phone / WhatsApp: ${trimmedPhone}`,
      `Destination: ${selectedTrip?.title || 'Safar Unscripted Trip'}`,
      `Group Size / Preferred Month: ${trimmedDetails || 'Not specified'}`,
    ];
    const message = lines.join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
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
      className="m-auto w-[92%] max-w-lg rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] p-0 text-[#FFFBF2] shadow-2xl backdrop:bg-[#140E24]/80 backdrop:backdrop-blur-md open:animate-in open:fade-in open:zoom-in-95"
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
                {whatsappUrl ? 'Enquiry Ready on WhatsApp!' : 'Quick Trip Enquiry'}
              </h2>
              <p className="text-xs font-medium text-[#D8D0E8]">
                Direct WhatsApp reply from our trip team • Zero spam
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#140E24] hover:text-[#FFFBF2]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {whatsappUrl ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/15 p-5 text-center">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-[#10B981]"
                aria-hidden="true"
              />
              <p className="mt-2 font-display text-base font-bold text-[#FFFBF2]">
                WhatsApp chat opened for {selectedTrip?.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">
                If WhatsApp didn&apos;t open automatically because popups were
                blocked, tap the button or contact details below.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-5 py-3 text-sm font-bold text-[#140E24] shadow-md transition-all hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open WhatsApp ({DISPLAY_PHONE})</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/70 p-4 text-xs text-[#D8D0E8]">
              <p className="font-semibold text-[#FFFBF2]">
                Direct Contact Fallback
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${WHATSAPP_NUMBER.startsWith('91') ? `+${WHATSAPP_NUMBER}` : WHATSAPP_NUMBER}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFFBF2] hover:text-[#FACC15]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#14B8A6]" aria-hidden="true" />
                  <span>{DISPLAY_PHONE}</span>
                </a>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFFBF2] hover:text-[#FACC15]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setWhatsappUrl('')}
                className="flex-1 cursor-pointer rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] py-3 text-xs font-bold text-[#FFFBF2] transition-colors hover:border-[#F59E0B]"
              >
                Edit Enquiry
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] py-3 text-xs font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-1 block text-xs font-bold text-[#FFFBF2]"
              >
                Phone / WhatsApp Number <span className="text-[#E11D74]">*</span>
              </label>
              <input
                id="enquiry-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXXXXXXX"
                className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
              />
            </div>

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

            <div>
              <label
                htmlFor="enquiry-group-month"
                className="mb-1 block text-xs font-bold text-[#FFFBF2]"
              >
                Group Size / Preferred Month{' '}
                <span className="font-normal text-[#D8D0E8]">(Optional)</span>
              </label>
              <input
                id="enquiry-group-month"
                type="text"
                value={groupAndMonth}
                onChange={(e) => setGroupAndMonth(e.target.value)}
                placeholder="e.g. 3 friends, May"
                className="w-full rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3.5 py-2.5 text-sm font-medium text-[#FFFBF2] placeholder-[#D8D0E8]/60 outline-none focus:border-[#F59E0B]"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-[#E11D74]/40 bg-[#E11D74]/15 px-3 py-2 text-xs font-semibold text-[#FFFBF2]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] py-3.5 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Enquiry on WhatsApp</span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#FFFBF2]/10 pt-3 text-[11px] text-[#D8D0E8]">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                <span>Opens WhatsApp ({DISPLAY_PHONE})</span>
              </span>
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="hover:text-[#FACC15]"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
