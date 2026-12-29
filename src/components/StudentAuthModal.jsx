import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MailCheck,
  Phone,
  User,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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

function formatAuthErrorMessage(err) {
  const raw = (err?.message || '').trim();
  const lower = raw.toLowerCase();

  if (lower.includes('email not confirmed')) {
    return 'Please verify your email address before logging in. Check your Inbox and Spam folder for the verification link.';
  }
  if (lower.includes('invalid login credentials')) {
    return 'Incorrect email or password, or no account exists with this email.';
  }
  if (lower.includes('user already registered')) {
    return 'An account with this email already exists. Try logging in instead.';
  }
  if (lower.includes('rate limit')) {
    return 'Too many attempts. Please wait a minute and try again.';
  }
  return raw || 'Authentication failed. Please try again.';
}

export default function StudentAuthModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState('');
  const [resendMessage, setResendMessage] = useState('');
  const [resendError, setResendError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setFieldErrors({});
      setFormError('');
      setResendMessage('');
      setResendError('');
      setIsGoogleLoading(false);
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

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFieldErrors({});
    setFormError('');
    setResendMessage('');
    setResendError('');
    setPendingVerificationEmail('');
  };

  const handleGoogleSignIn = async () => {
    setFormError('');
    setResendError('');
    setResendMessage('');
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

  const handleSignUp = async (e) => {
    e.preventDefault();
    setFormError('');
    setResendError('');
    setResendMessage('');
    const errors = {};

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim().replace(/\s+/g, '');
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      errors.fullName = 'Full name is required.';
    }
    if (!INDIAN_PHONE_REGEX.test(trimmedPhone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }
    if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: {
            full_name: trimmedName,
            phone: trimmedPhone,
          },
          emailRedirectTo: window.location.origin,
        },
      });

      console.log('Supabase signUp response:', { data, error });

      if (error) {
        setFormError(error.message || 'Sign up failed. Please try again.');
        return;
      }

      if (data?.user?.identities?.length === 0) {
        setFormError('An account with this email already exists. Try logging in instead.');
        return;
      }

      if (data?.session) {
        dialogRef.current?.close();
        return;
      }

      setPendingVerificationEmail(trimmedEmail);
    } catch (err) {
      console.error('Supabase signUp exception:', err);
      setFormError(err?.message || 'Network error while creating account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogIn = async (e) => {
    e.preventDefault();
    setFormError('');
    setResendError('');
    setResendMessage('');
    const errors = {};

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter your registered email address.';
    }
    if (!password) {
      errors.password = 'Enter your password.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setFormError(formatAuthErrorMessage(error));
        return;
      }

      dialogRef.current?.close();
    } catch (err) {
      setFormError(err?.message || 'Network error while logging in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    const targetEmail = (pendingVerificationEmail || email).trim();
    if (!targetEmail) return;
    setResendError('');
    setResendMessage('');

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: targetEmail,
      options: { emailRedirectTo: window.location.origin },
    });

    if (error) {
      console.error('Supabase resend verification error:', error);
      setResendError(error.message || 'Could not resend verification email.');
    } else {
      setResendMessage(`Verification link re-sent to ${targetEmail}. Check Inbox & Spam.`);
    }
  };

  const showResendButton =
    mode === 'login' && formError.toLowerCase().includes('verify your email');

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
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#1F1736]">
                <User className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <div>
                <h1 id="traveler-auth-title" className="font-display text-xl font-bold text-[#FFFBF2]">
                  {pendingVerificationEmail
                    ? 'Verify Your Email'
                    : mode === 'signup'
                      ? 'Join Safar Unscripted'
                      : 'Sign In'}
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

          {!pendingVerificationEmail && (
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-[#1F1736]/80 p-1">
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'signup'
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-sm'
                    : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
                }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'login'
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-sm'
                    : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
                }`}
              >
                Log In
              </button>
            </div>
          )}
        </div>

        {/* Email Verification Confirmation View */}
        {pendingVerificationEmail ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/35 bg-[#10B981]/15 text-[#10B981]">
              <MailCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#FFFBF2]">
                Check your inbox to verify
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#D8D0E8]">
                We sent a verification link to{' '}
                <strong className="text-[#FACC15]">{pendingVerificationEmail}</strong>.
                Please open your email (and check your <strong className="text-[#FFFBF2]">Spam folder</strong>)
                and click the link before logging in.
              </p>
            </div>

            {resendError && (
              <div className="flex items-start gap-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFBF2]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>{resendError}</span>
              </div>
            )}

            {resendMessage && (
              <p className="rounded-xl border border-[#14B8A6]/40 bg-[#14B8A6]/15 px-3 py-2 text-xs font-medium text-[#14B8A6]">
                {resendMessage}
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
              <button
                type="button"
                onClick={handleResendVerification}
                className="flex-1 cursor-pointer rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] py-2.5 text-xs font-bold text-[#FFFBF2] transition hover:border-[#F59E0B]"
              >
                Resend Email
              </button>
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] py-2.5 text-xs font-bold text-[#FFFBF2] shadow-md transition hover:brightness-110"
              >
                Go to Log In
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            {/* Prominent Continue with Google CTA */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSubmitting || isGoogleLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#FFFBF2]/25 bg-[#FFFBF2] px-4 py-3 text-sm font-bold text-[#140E24] shadow-md transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGoogleLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#140E24]" aria-hidden="true" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            <div className="my-4 flex items-center gap-3" aria-hidden="true">
              <div className="h-px flex-1 bg-[#FFFBF2]/15" />
              <span className="text-[11px] font-semibold tracking-wider text-[#D8D0E8] uppercase">
                or
              </span>
              <div className="h-px flex-1 bg-[#FFFBF2]/15" />
            </div>

            {mode === 'signup' ? (
              /* Sign Up Form */
              <form onSubmit={handleSignUp} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="signup-name"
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
                      id="signup-name"
                      type="text"
                      autoFocus
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Ananya Verma"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
                  >
                    Phone Number (10-digit Indian mobile) <span className="text-[#E11D74]">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14B8A6]"
                      aria-hidden="true"
                    />
                    <input
                      id="signup-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="e.g., 9876543210"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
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
                      id="signup-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-password"
                    className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
                  >
                    Password (min 6 characters) <span className="text-[#E11D74]">*</span>
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-10 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#D8D0E8] hover:text-[#FFFBF2]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {formError && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-xs font-medium text-[#FFFBF2]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || isGoogleLoading}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Create Account</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Log In Form */
              <form onSubmit={handleLogIn} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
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
                      id="login-email"
                      type="email"
                      autoFocus
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-3.5 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block text-xs font-semibold text-[#D8D0E8]"
                  >
                    Password <span className="text-[#E11D74]">*</span>
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Your password"
                      className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 py-2.5 pr-10 pl-10 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#D8D0E8] hover:text-[#FFFBF2]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1 text-[11px] font-semibold text-[#FACC15]">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {formError && (
                  <div className="space-y-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-xs font-medium text-[#FFFBF2]">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                    {showResendButton && (
                      <button
                        type="button"
                        onClick={handleResendVerification}
                        className="cursor-pointer text-[11px] font-bold text-[#FACC15] underline hover:text-[#FFFBF2]"
                      >
                        Resend verification email
                      </button>
                    )}
                  </div>
                )}

                {resendError && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#E11D74]/45 bg-[#E11D74]/15 px-3.5 py-2.5 text-xs font-medium text-[#FFFBF2]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                    <span>{resendError}</span>
                  </div>
                )}

                {resendMessage && (
                  <p className="rounded-xl border border-[#14B8A6]/40 bg-[#14B8A6]/15 px-3 py-2 text-xs font-medium text-[#14B8A6]">
                    {resendMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || isGoogleLoading}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Log In</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
