import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Clock,
  Footprints,
  Mountain,
  RotateCw,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import SafeImage from './SafeImage';
import SectionTitle from './SectionTitle';

function FlipDayCard({ item, photoSrc }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const dayLabel = `DAY ${String(item.day).padStart(2, '0')}`;

  return (
    <div className="perspective-1000 h-[430px] w-[290px] shrink-0 snap-start sm:w-[325px]">
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${dayLabel}: ${item.title}. Click to flip for highlights.`}
        onClick={() => setIsFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 210, damping: 23 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full cursor-pointer rounded-3xl shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
      >
        {/* FRONT FACE */}
        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#FFFBF2]">
          <SafeImage
            src={photoSrc}
            alt={item.title}
            width="700"
            height="900"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#140E24] via-[#140E24]/45 to-[#140E24]/25"
          />

          {/* Huge Day Watermark */}
          <div className="pointer-events-none absolute top-4 right-5 left-5 flex items-start justify-between">
            <span className="font-display text-5xl leading-none font-black tracking-tighter text-[#FFFBF2]/25 select-none sm:text-6xl">
              {dayLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FFFBF2] backdrop-blur-md">
              <RotateCw className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
              Flip
            </span>
          </div>

          {/* Bottom Title + 3 Tiny Metric Icon Badges */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <span className="inline-block rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#FFFBF2] uppercase">
              Day {item.day}
            </span>
            <h3 className="font-display mt-2 text-xl leading-snug font-extrabold text-[#FFFBF2]">
              {item.title}
            </h3>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-2.5 py-1 text-[11px] font-bold text-[#FFFBF2] backdrop-blur-md">
                <Mountain className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                {item.altitudeOrStop}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-2.5 py-1 text-[11px] font-bold text-[#FFFBF2] backdrop-blur-md">
                <Footprints className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                {item.distanceKm} km
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-2.5 py-1 text-[11px] font-bold text-[#FFFBF2] backdrop-blur-md">
                <Clock className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                {item.estimatedTimeHrs} hrs
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE (Warm Frosted Charcoal, Rotated 180deg) */}
        <div
          style={{ transform: 'rotateY(180deg)' }}
          className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F59E0B]/35 bg-[#140E24]/95 p-5 text-[#FFFBF2] backdrop-blur-xl"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#FFFBF2]/15 pb-3">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#F59E0B] uppercase">
                  {dayLabel} Highlights
                </span>
                <h4 className="font-display line-clamp-1 text-base font-extrabold text-[#FFFBF2]">
                  {item.title}
                </h4>
              </div>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F59E0B]/35 bg-[#140E24]/60 text-[#F59E0B]">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {item.highlights.slice(0, 3).map((hl) => (
                <li key={hl} className="flex items-start gap-2 text-xs font-medium text-[#D8D0E8]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-[#FFFBF2]/15 pt-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/55 px-3 py-2 text-[11px]">
              <BedDouble className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <span className="truncate font-semibold text-[#FFFBF2]">{item.stay}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/55 px-3 py-2 text-[11px]">
              <Utensils className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <span className="truncate font-semibold text-[#FFFBF2]">{item.meals}</span>
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-[#F59E0B]/35 bg-[#1F1736]/75 px-3 py-2 text-[11px] text-[#D8D0E8]">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <span className="line-clamp-2 font-medium">{item.restPacingNote}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ItineraryFlipCarousel({ trip }) {
  const scrollRef = useRef(null);
  const photos = [trip.heroImage, ...(trip.gallery || [])].filter(Boolean);

  const handleScroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="sec-itinerary"
      className="rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionTitle
          eyebrow={`${trip.itinerary.length} Interactive Days`}
          lead="Daily"
          accent="Itinerary"
          subtitle="Swipe cards and tap any day to flip details."
        />

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleScroll(-1)}
            aria-label="Scroll itinerary left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFFBF2]/15 bg-[#140E24]/60 text-[#FFFBF2] shadow-sm backdrop-blur-md transition hover:border-[#F59E0B] hover:text-[#FACC15]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll(1)}
            aria-label="Scroll itinerary right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFFBF2]/15 bg-[#140E24]/60 text-[#FFFBF2] shadow-sm backdrop-blur-md transition hover:border-[#F59E0B] hover:text-[#FACC15]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Swipeable Carousel */}
      <div
        ref={scrollRef}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {trip.itinerary.map((item, idx) => (
          <FlipDayCard
            key={item.day}
            item={item}
            photoSrc={photos[idx % photos.length]}
          />
        ))}
      </div>
    </section>
  );
}
