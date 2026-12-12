import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, GraduationCap, Lock, Mail, School, ShieldCheck, X } from 'lucide-react';

export default function StudentAuthModal({ isOpen, onClose, onAuthenticate }) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid college or student email address.');
      return;
    }

    if (mode === 'signup' && (!name.trim() || !college.trim())) {
      setError('Please enter your full name and college/university name.');
      return;
    }

    if (password.length < 4) {
      setError('Please enter at least 4 characters for your password.');
      return;
    }

    const derivedName =
      name.trim() ||
      trimmedEmail
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const derivedCollege = college.trim() || 'Verified Campus Student';

    onAuthenticate({
      name: derivedName,
      email: trimmedEmail,
      college: derivedCollege,
      verified: true,
    });
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="student-auth-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        {/* Top Pine Header */}
        <div className="border-b border-[#FFFBF2]/15 bg-[#140E24] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/60">
                <GraduationCap className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <div>
                <h1 id="student-auth-title" className="font-display text-xl font-bold text-[#FFFBF2]">
                  {mode === 'signup' ? 'Student Sign Up' : 'Welcome Back, Trekker'}
                </h1>
                <p className="text-xs text-[#D8D0E8]">
                  Instant college verification • Zero spam • Peer batch access
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close student login modal"
              className="rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Mode Toggle */}
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-[#140E24]/65 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mode === 'signup'
                  ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-xs'
                  : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
              }`}
            >
              New Student Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-xs'
                  : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
              }`}
            >
              Student Login
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#F59E0B]/35 bg-[#1F1736]/75 px-3.5 py-2.5 text-xs text-[#D8D0E8]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <span>
              Use your <strong className="text-[#FFFBF2]">.edu / .ac.in</strong> email to unlock
              student group pricing.
            </span>
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label
                  htmlFor="student-name"
                  className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
                >
                  Full Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ananya Verma"
                  className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-college"
                  className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
                >
                  College / University
                </label>
                <div className="relative">
                  <School
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                    aria-hidden="true"
                  />
                  <input
                    id="student-college"
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g., Delhi University / IIT Roorkee"
                    className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="student-email"
              className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
            >
              College Email ID
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                aria-hidden="true"
              />
              <input
                id="student-email"
                type="email"
                autoFocus={mode === 'login'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.ac.in"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="student-password"
              className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                aria-hidden="true"
              />
              <input
                id="student-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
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
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:from-[#E11D74] hover:to-[#FACC15]"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {mode === 'signup' ? 'Verify & Create Student Account' : 'Sign In to Student Portal'}
            </span>
          </button>

          <p className="text-center text-[11px] text-[#D8D0E8]">
            Demo instant sign-in: enter any email (e.g., <code>rohan@iitd.ac.in</code>) to preview
            verified status.
          </p>
        </form>
      </div>
    </dialog>
  );
}
