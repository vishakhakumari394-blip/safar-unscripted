import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, LogOut, ShieldCheck, User, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

function GoogleIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function StudentAuthModal({
  isOpen,
  onClose,
  studentUser = null,
  onLogout,
}) {
  const dialogRef = useRef(null);
  const [formError, setFormError] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setFormError('');
      setIsGoogleLoading(false);
      setIsSigningOut(false);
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

  const handleGoogleSignIn = async () => {
    setFormError('');
    setIsGoogleLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) {
        console.error('Supabase Google OAuth error:', error);
        setFormError(error.message || 'Could not start Google sign-in.');
        setIsGoogleLoading(false);
      }
    } catch (err) {
      console.error('Supabase Google OAuth exception:', err);
      setFormError(err?.message || 'Network error while connecting to Google.');
      setIsGoogleLoading(false);
    }
  };

  const handleSignOut = async () => {
    setFormError('');
    setIsSigningOut(true);
    try {
      await onLogout?.();
    } catch (err) {
      console.error('Supabase sign out exception:', err);
      setFormError(err?.message || 'Could not sign out.');
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="traveler-auth-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        <div className="heritage-strip" aria-hidden="true" />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close sign in modal"
          className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#140E24]/70 hover:text-[#FFFBF2]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {studentUser ? (
          <div className="px-6 py-8 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/40 bg-[#10B981]/15 shadow-lg">
              <ShieldCheck className="h-7 w-7 text-[#10B981]" aria-hidden="true" />
            </div>

            <h1
              id="traveler-auth-title"
              className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#FFFBF2]"
            >
              Signed in as {studentUser.name}
            </h1>

            {studentUser.email && (
              <p className="mt-1.5 text-xs font-medium text-[#14B8A6]">{studentUser.email}</p>
            )}

            <p className="mt-2 text-xs leading-relaxed text-[#D8D0E8]">
              Your Google account is active across bookings, enquiries, and community lounges.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#10B981] px-5 py-3 text-sm font-bold text-[#140E24] shadow-lg transition-all hover:brightness-110 active:scale-[0.99]"
              >
                Continue Exploring
              </button>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFFBF2]/20 bg-[#140E24]/70 px-5 py-2.5 text-xs font-bold text-[#D8D0E8] transition-colors hover:border-[#E11D74]/60 hover:text-[#FFFBF2] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSigningOut ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Signing out...</span>
                  </>
                ) : (
                  <>
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Sign Out</span>
                  </>
                )}
              </button>
            </div>

            {formError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFBF2]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="px-6 py-8 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F59E0B]/35 bg-[#140E24] shadow-lg">
              <User className="h-6 w-6 text-[#F59E0B]" aria-hidden="true" />
            </div>

            <h1
              id="traveler-auth-title"
              className="font-display mt-4 text-2xl font-extrabold tracking-tight text-[#FFFBF2]"
            >
              Welcome to Safar Unscripted
            </h1>

            <p className="mt-2 text-xs leading-relaxed text-[#D8D0E8]">
              One-tap sign in for solo travelers, friends, families &amp; explorers
            </p>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#FFFBF2]/25 bg-[#FFFBF2] px-5 py-3.5 text-sm font-bold text-[#140E24] shadow-lg transition-all hover:bg-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGoogleLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin text-[#140E24]" aria-hidden="true" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {formError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFBF2]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#D8D0E8]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>
                By continuing, you agree to our{' '}
                <a
                  href="/privacy.html"
                  className="font-semibold text-[#14B8A6] underline underline-offset-2 hover:text-[#FACC15]"
                >
                  Privacy Policy
                </a>
              </span>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
