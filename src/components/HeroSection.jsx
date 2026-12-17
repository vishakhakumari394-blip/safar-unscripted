import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  Calendar,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  Search,
  Users,
  X,
} from 'lucide-react';
import { HERO_SLIDES, TRIPS } from '../data/tripsData';
import EditorialStampBadge from './EditorialStampBadge';
import SafeImage from './SafeImage';

export default function HeroSection({
  filters,
  onFilterChange,
  onResetFilters,
  onSearchSubmit,
  matchingCount,
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.12]);
  const subY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];
  const hasActiveFilter =
    filters.destinationId !== 'all' ||
    filters.selectedDate !== '' ||
    filters.travellers !== 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#140E24]"
    >
      {/* Full-Screen Scroll-Zoom + Ken Burns Crossfade Backdrop */}
      <motion.div
        style={{ scale: photoScale }}
        className="pointer-events-none absolute inset-0 origin-center will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.label}
              fetchPriority={slideIndex === 0 ? 'high' : undefined}
              width="2000"
              height="1200"
              className="animate-ken-burns h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Atmospheric Midnight Indigo-Plum & Jewel-Tone Gradient Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#140E24]/80 via-[#1F1736]/45 to-[#140E24]/95"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_20%_25%,rgba(225,29,116,0.16),transparent_42%),radial-gradient(circle_at_80%_30%,rgba(20,184,166,0.15),transparent_42%),radial-gradient(circle_at_50%_80%,rgba(245,158,11,0.14),transparent_45%)]"
        aria-hidden="true"
      />

      {/* Top Editorial Indicator + Rotating Stamp Badge */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start justify-between px-4 pt-6 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#FFFBF2] uppercase backdrop-blur-xl">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74]" aria-hidden="true" />
          9 Verified Curated Journeys
        </span>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-3 py-1.5 backdrop-blur-xl">
            <span className="hidden text-[11px] font-semibold text-[#D8D0E8] sm:inline">
              {currentSlide.label}
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Hero slide switcher">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show hero scene: ${s.label}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    idx === slideIndex
                      ? 'w-5 bg-gradient-to-r from-[#F59E0B] to-[#E11D74]'
                      : 'w-2 bg-[#FFFBF2]/35 hover:brightness-110'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Rotating Circular Editorial Stamp Badge */}
          <div className="hidden sm:block">
            <EditorialStampBadge />
          </div>
        </div>
      </div>

      {/* Center Kinetic Masked Display Headline */}
      <motion.div
        style={{ y: headlineY, opacity: headlineOpacity }}
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 py-8 text-center sm:px-6 lg:px-8"
      >
        <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-[#FFFBF2] drop-shadow-xl sm:text-7xl md:text-8xl">
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              Beyond Destination
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-accent-italic text-heritage-gradient inline-block font-bold"
            >
              Into Life
            </motion.span>
          </span>
        </h1>

        <motion.p
          style={{ y: subY }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-5 max-w-xl text-base font-medium tracking-wide text-[#D8D0E8] sm:text-xl"
        >
          9 curated Himalayan &amp; heritage escapes. Zero hidden costs.
        </motion.p>
      </motion.div>

      {/* Bottom Floating Dark Frosted Search Card with 3px Heritage Strip */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8">
        <form
          onSubmit={handleSubmit}
          aria-label="Search the 9 curated journeys"
          className="overflow-hidden rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 shadow-2xl shadow-[#140E24]/70 backdrop-blur-xl sm:rounded-3xl"
        >
          <div className="heritage-strip" aria-hidden="true" />
          <div className="p-3 sm:p-3.5">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:items-center">
            {/* Destination Dropdown (Strictly 9 Locations) */}
            <div className="flex items-center gap-3 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-4 py-2.5 transition focus-within:border-[#14B8A6] md:col-span-4">
              <MapPin className="h-5 w-5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="hero-destination"
                  className="block text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase"
                >
                  Destination (9)
                </label>
                <select
                  id="hero-destination"
                  value={filters.destinationId}
                  onChange={(e) => onFilterChange({ destinationId: e.target.value })}
                  className="w-full cursor-pointer bg-transparent text-sm font-bold text-[#FFFBF2] focus:outline-none"
                >
                  <option value="all" className="bg-[#140E24] text-[#FFFBF2]">
                    All 9 Destinations
                  </option>
                  {TRIPS.map((trip) => (
                    <option key={trip.id} value={trip.id} className="bg-[#140E24] text-[#FFFBF2]">
                      {trip.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date Picker */}
            <div className="flex items-center gap-3 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-4 py-2.5 transition focus-within:border-[#F59E0B] md:col-span-3">
              <Calendar className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="hero-date"
                  className="block text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase"
                >
                  Date
                </label>
                <input
                  id="hero-date"
                  type="date"
                  value={filters.selectedDate}
                  onChange={(e) => onFilterChange({ selectedDate: e.target.value })}
                  className="w-full cursor-pointer bg-transparent text-sm font-bold text-[#FFFBF2] [color-scheme:dark] focus:outline-none"
                />
              </div>
            </div>

            {/* Travellers Counter */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-4 py-2 md:col-span-3">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <span className="block text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase">
                    Group Size
                  </span>
                  <span className="text-sm font-bold text-[#FFFBF2]">
                    {filters.travellers} {filters.travellers === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onFilterChange({ travellers: Math.max(1, filters.travellers - 1) })
                  }
                  aria-label="Decrease travellers count"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] transition-colors hover:bg-[#1F1736]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onFilterChange({ travellers: Math.min(20, filters.travellers + 1) })
                  }
                  aria-label="Increase travellers count"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] transition-colors hover:bg-[#1F1736]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Submit Button (Blush CTA) */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-3.5 text-sm font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-all hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24] active:scale-[0.98]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Explore</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#D8D0E8]">
            <span>
              <strong className="text-[#F59E0B]">{matchingCount}/9</strong> journeys ready
              {filters.travellers >= 2 && (
                <span className="ml-2 inline-flex items-center rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2.5 py-0.5 font-semibold text-[#FFFBF2]">
                  Group rate unlocked
                </span>
              )}
            </span>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#F59E0B] hover:text-[#FFFBF2]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
          </div>
        </form>

        {/* Floating Scroll Down Cue */}
        <div className="mt-4 flex justify-center">
          <motion.button
            type="button"
            onClick={onSearchSubmit}
            aria-label="Scroll to 9 journeys"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold tracking-widest text-[#D8D0E8] uppercase hover:text-[#FACC15]"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
