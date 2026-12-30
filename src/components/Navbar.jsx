import { useEffect, useRef, useState } from 'react';
import { LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'explore-journeys', label: 'Explore 9 Journeys' },
  { id: 'community-hub', label: 'Community Hub', isCommunity: true },
  { id: 'why-us', label: 'Why Us' },
];

export default function Navbar({
  onNavigateSection,
  onGoHome,
  onOpenAuthModal,
  onOpenCommunity,
  studentUser,
  onLogout,
}) {
  const stickyRef = useRef(null);
  const [isStuck, setIsStuck] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(entry.intersectionRatio < 1);
      },
      { threshold: [1], rootMargin: '-1px 0px 0px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (link) => {
    setMobileMenuOpen(false);
    if (link.isCommunity) {
      onOpenCommunity?.();
      return;
    }
    onNavigateSection(link.id);
  };

  return (
    <div className="nav-anchor-wrapper">
      <header
        ref={stickyRef}
        className={`sticky-nav-container ${isStuck ? 'is-stuck' : ''}`}
      >
        <div className="sticky-nav-inner">
          <div className="heritage-strip" aria-hidden="true" />
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
            {/* Brand Logo + Tagline */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onGoHome();
              }}
              className="group flex cursor-pointer items-center gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
            >
              <img
                src="/logo.png"
                alt="Safar Unscripted"
                className="h-14 w-14 shrink-0 rounded-full border border-white/20 object-cover transition-transform duration-200 group-hover:scale-105 md:h-16 md:w-16"
              />
              <span className="flex flex-col">
                <span className="font-display text-lg font-extrabold tracking-tight text-[#FFFBF2] sm:text-xl">
                  Safar{' '}
                  <span className="font-accent-italic text-heritage-gradient font-bold">
                    Unscripted
                  </span>
                </span>
                <span className="text-[11px] font-medium tracking-wide text-[#D8D0E8]">
                  Beyond Destination Into Life
                </span>
              </span>
            </button>

            {/* Desktop Nav Links */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link)}
                  className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold text-[#D8D0E8] transition-colors hover:bg-[#1F1736]/75 hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop Auth CTA / User Pill */}
            <div className="hidden items-center gap-3 lg:flex">
              {studentUser ? (
                <div className="flex items-center gap-2 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 py-1.5 pr-2 pl-3 backdrop-blur-md">
                  <ShieldCheck className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <div className="text-xs leading-tight">
                    <p className="font-semibold text-[#FFFBF2]">Hi, {studentUser.name}</p>
                    <p className="text-[11px] font-medium text-[#F59E0B]">
                      {studentUser.phone || studentUser.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    title="Sign out"
                    aria-label="Sign out"
                    className="ml-1 cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-2.5 text-sm font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-all hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] active:scale-[0.99]"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span>Sign In / Join</span>
                </button>
              )}
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              {studentUser ? (
                <div className="flex items-center gap-1.5 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/80 px-3 py-1.5 text-xs font-semibold text-[#FFFBF2]">
                  <span>Hi, {studentUser.name.split(' ')[0]}</span>
                  <button
                    type="button"
                    onClick={onLogout}
                    aria-label="Sign out"
                    className="ml-1 cursor-pointer text-[#D8D0E8] hover:text-[#FACC15]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3.5 py-2 text-xs font-bold text-[#FFFBF2] shadow-sm shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign In / Join</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] transition-colors hover:bg-[#1F1736]"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="border-t border-[#FFFBF2]/15 bg-[#140E24]/95 px-4 py-4 shadow-xl backdrop-blur-xl lg:hidden">
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link)}
                    className="cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#FFFBF2] transition-colors hover:bg-[#1F1736]/75 hover:text-[#FACC15]"
                  >
                    {link.label}
                  </button>
                ))}
                {studentUser ? (
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] px-3.5 py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-[#FFFBF2]">Hi, {studentUser.name}</p>
                      <p className="text-xs text-[#F59E0B]">{studentUser.phone || studentUser.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={onLogout}
                      className="cursor-pointer rounded-lg border border-[#F59E0B]/35 px-3 py-1.5 text-xs font-semibold text-[#FFFBF2] hover:border-[#F59E0B]/60"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuthModal();
                    }}
                    className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
                  >
                    <User className="h-4 w-4" aria-hidden="true" />
                    <span>Sign In / Join</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
