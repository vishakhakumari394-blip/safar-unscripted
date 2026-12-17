import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';

const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/sidharth.kumar.28n@jaipuria.ac.in';
export const TRAVELER_STORAGE_KEY = 'safar_unscripted_user';

export default function StudentAuthModal({ isOpen, onClose, onAuthenticate }) {
  const dialogRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Native <dialog> close + light-dismiss fallback for browsers lacking closedby="any"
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
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!trimmedPhone || trimmedPhone.length < 7) {
      setError('Please enter a valid phone / WhatsApp number.');
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          _subject: 'New Traveler Sign-In — Safar Unscripted',
          _template: 'table',
        }),
      });
    } catch {
      // Allow local sign-in state to persist even if offline or blocked in preview
    } finally {
      setIsSubmitting(false);
    }

    const travelerProfile = {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      verified: true,
    };

    try {
      localStorage.setItem(TRAVELER_STORAGE_KEY, JSON.stringify(travelerProfile));
    } catch {
      // Ignore storage quota issues cleanly
    }

    onAuthenticate(travelerProfile);
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="traveler-auth-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        {/* Top Header */}
        <div className="border-b border-[#FFFBF2]/15 bg-[#140E24] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/60">
                <User className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <div>
                <h1 id="traveler-auth-title" className="font-display text-xl font-bold text-[#FFFBF2]">
                  Sign In / Join
                </h1>
                <p className="text-xs text-[#D8D0E8]">
                  Open to solo travelers, friends, families &amp; explorers
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close sign in modal"
              className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#F59E0B]/35 bg-[#1F1736]/75 px-3.5 py-2.5 text-xs text-[#D8D0E8]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <span>
              No password needed — share your contact details for instant trip updates &amp; batch access.
            </span>
          </div>

          <div>
            <label
              htmlFor="traveler-name"
              className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
            >
              Full Name <span className="text-[#E11D74]">*</span>
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                aria-hidden="true"
              />
              <input
                id="traveler-name"
                type="text"
                autoFocus
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Verma"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="traveler-email"
              className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
            >
              Email Address <span className="text-[#E11D74]">*</span>
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                aria-hidden="true"
              />
              <input
                id="traveler-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="traveler-phone"
              className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
            >
              Phone / WhatsApp Number <span className="text-[#E11D74]">*</span>
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14B8A6]"
                aria-hidden="true"
              />
              <input
                id="traveler-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g., +91 98XXXXXXXX"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/15 px-3.5 py-2 text-xs font-medium text-[#F59E0B]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:from-[#E11D74] hover:to-[#FACC15] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending Details...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Join Safar Unscripted</span>
              </>
            )}
          </button>
        </form>
      </div>
    </dialog>
  );
}
