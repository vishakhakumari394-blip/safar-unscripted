import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  GraduationCap,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

export default function BookingConfirmModal({
  isOpen,
  onClose,
  bookingSummary,
  studentUser,
}) {
  const dialogRef = useRef(null);
  const [fullName, setFullName] = useState(studentUser?.name || '');
  const [collegeName, setCollegeName] = useState(studentUser?.college || '');
  const [email, setEmail] = useState(studentUser?.email || '');
  const [phone, setPhone] = useState('');
  const [confirmedRef, setConfirmedRef] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (studentUser) {
      setFullName((prev) => prev || studentUser.name);
      setCollegeName((prev) => prev || studentUser.college);
      setEmail((prev) => prev || studentUser.email);
    }
  }, [studentUser]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setConfirmedRef('');
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  const handleConfirm = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !collegeName.trim() || !email.includes('@')) {
      setError('Please enter your name, college name, and valid student email.');
      return;
    }

    const code = `SU-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setConfirmedRef(code);
  };

  if (!bookingSummary) return null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="booking-modal-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        <div className="border-b border-[#FFFBF2]/15 bg-[#140E24] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/60">
                <GraduationCap className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </span>
              <div>
                <h1 id="booking-modal-title" className="font-display text-lg font-extrabold text-[#FFFBF2]">
                  {confirmedRef ? 'Spot Reserved!' : `Reserve Spot — ${bookingSummary.tripTitle}`}
                </h1>
                <p className="text-xs text-[#D8D0E8]">
                  {bookingSummary.batchDates} • {bookingSummary.travellers}{' '}
                  {bookingSummary.travellers === 1 ? 'Student' : 'Students'}
                  {bookingSummary.womenOnly ? ' • Women-Only Batch' : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close booking confirmation modal"
              className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Transparent Cost Summary */}
          <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/75 p-4 text-xs">
            <div className="flex items-center justify-between font-semibold text-[#D8D0E8]">
              <span>Scope</span>
              <span className="text-[#F59E0B]">{bookingSummary.scopeTypeBadge}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[#D8D0E8]">
              <span>Selected Add-ons</span>
              <span className="font-semibold text-[#FFFBF2]">
                {bookingSummary.addonsList.length > 0
                  ? bookingSummary.addonsList.join(', ')
                  : 'None'}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#FFFBF2]/15 pt-2.5 text-sm font-extrabold text-[#FFFBF2]">
              <span>All-Inclusive Total (incl. 5% GST)</span>
              <span className="text-[#F59E0B]">{bookingSummary.formattedTotal}</span>
            </div>
          </div>

          {confirmedRef ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#1F1736]/75 p-4 text-sm text-[#FFFBF2]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Reservation Reference: {confirmedRef}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">
                      Held <strong>{bookingSummary.travellers}</strong>{' '}
                      {bookingSummary.travellers === 1 ? 'spot' : 'spots'} for{' '}
                      <strong className="text-[#FFFBF2]">{fullName}</strong> ({collegeName}). Your
                      transparency sheet and cohort invite have been sent to{' '}
                      <strong className="text-[#F59E0B]">{email}</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] hover:from-[#E11D74] hover:to-[#FACC15]"
              >
                Done &amp; Return to Itinerary
              </button>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="book-name"
                  className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
                >
                  Student Full Name
                </label>
                <input
                  id="book-name"
                  type="text"
                  autoFocus
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Rohan Kulkarni"
                  className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="book-college"
                    className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
                  >
                    College / University
                  </label>
                  <input
                    id="book-college"
                    type="text"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g., IIT Delhi / DU"
                    className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="book-phone"
                    className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="book-email"
                  className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
                >
                  College Email ID
                </label>
                <input
                  id="book-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.ac.in"
                  className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/15 px-3 py-2 text-xs font-medium text-[#F59E0B]">
                  {error}
                </p>
              )}

              <div className="flex items-center gap-2 text-[11px] text-[#F59E0B]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Free 48-hour seat hold • 100% exam-reschedule protection</span>
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md hover:from-[#E11D74] hover:to-[#FACC15]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Confirm Free Spot Hold ({bookingSummary.formattedTotal})</span>
              </button>
            </form>
          )}

          {/* Need Help / Direct Student Desk */}
          <div className="mt-5 rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/80 p-3.5 text-xs">
            <p className="font-bold text-[#FFFBF2]">Need help? Call or WhatsApp us</p>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              <a
                href="tel:+917903079042"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/40 bg-[#14B8A6]/15 px-3 py-1.5 font-semibold text-[#14B8A6] transition-colors hover:bg-[#14B8A6]/25"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+91 7903079042</span>
              </a>
              <a
                href="https://wa.me/917903079042?text=Hi%20Safar%20Unscripted!%20I%20want%20to%20enquire%20about%20a%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-3 py-1.5 font-bold text-[#140E24] transition-all hover:brightness-110"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:sidharth.kumar.28n@jaipuria.ac.in"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D8D0E8] hover:text-[#FACC15]"
              >
                <Mail className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span className="break-all">sidharth.kumar.28n@jaipuria.ac.in</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
