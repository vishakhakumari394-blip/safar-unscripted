import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  Calendar,
  Check,
  Compass,
  Expand,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  GEAR_RENTAL_CATALOGS,
  TRIP_TRUST_MODULES,
  TRIPS,
  USD_RATE,
} from '../data/tripsData';
import { getDestinationTheme } from '../data/destinationThemes';
import { getTripHeritageTheme } from '../data/heritageTheme';
import BookingConfirmModal from './BookingConfirmModal';
import EditorialStampBadge from './EditorialStampBadge';
import GalleryLightboxModal from './GalleryLightboxModal';
import HeritageCharacterStage from './HeritageCharacterStage';
import ItineraryFlipCarousel from './ItineraryFlipCarousel';
import LogisticsGlassModal from './LogisticsGlassModal';
import PreTripReadinessModule from './PreTripReadinessModule';
import RouteProgressionVisualizer from './RouteProgressionVisualizer';
import SafeImage from './SafeImage';
import ScrollTrailBar from './ScrollTrailBar';
import SectionTitle from './SectionTitle';
import SlideOverDrawer from './SlideOverDrawer';
import TibetanPrayerFlags from './TibetanPrayerFlags';
import TripTransparencyModule from './TripTransparencyModule';
import VisualGaugesStrip from './VisualGaugesStrip';

const JUMP_TABS = [
  { id: 'sec-overview', label: 'Overview' },
  { id: 'sec-quick-facts', label: 'Trip Pulse' },
  { id: 'sec-route-itinerary', label: 'Route & Itinerary' },
  { id: 'sec-transparency', label: 'Transparency' },
  { id: 'sec-gear-packing', label: 'Gear Vault' },
  { id: 'sec-readiness', label: 'Meetup' },
  { id: 'sec-reviews', label: 'Reviews' },
];

function formatMoney(inrAmount, currency) {
  if (currency === 'USD') {
    const usd = Math.round(inrAmount / USD_RATE);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
}

function DestinationHeritageBackdrop({ destTheme, heroImage, tripTitle }) {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Low-Opacity Blurred Scenic Photo Shining Through Gradient */}
      <SafeImage
        src={heroImage}
        alt=""
        width="1600"
        height="1000"
        className="h-full w-full scale-105 object-cover opacity-20 blur-sm mix-blend-overlay"
      />

      {/* 2. Subtle Region-Matched Inline SVG Heritage Pattern */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]">
        <defs>
          {destTheme.pattern === 'mandala' && (
            <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
              <circle cx="36" cy="36" r="24" fill="none" stroke="#FFFBF2" strokeWidth="1.2" />
              <circle cx="36" cy="36" r="11" fill="none" stroke="#FFFBF2" strokeWidth="1" />
              <polygon
                points="36,4 68,36 36,68 4,36"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="1"
              />
              <circle cx="36" cy="36" r="2.5" fill="#FFFBF2" />
            </pattern>
          )}
          {destTheme.pattern === 'contour' && (
            <pattern id={patternId} width="140" height="90" patternUnits="userSpaceOnUse">
              <path
                d="M0 30 Q35 6 70 30 T140 30"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="1.2"
              />
              <path
                d="M0 62 Q35 38 70 62 T140 62"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="1.1"
              />
              <path
                d="M0 84 Q35 66 70 84 T140 84"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="0.9"
              />
            </pattern>
          )}
          {destTheme.pattern === 'weave' && (
            <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M0 28 L28 0 L56 28 L28 56 Z"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="1.2"
              />
              <path
                d="M14 28 L28 14 L42 28 L28 42 Z"
                fill="none"
                stroke="#FFFBF2"
                strokeWidth="0.9"
              />
              <path
                d="M0 0 L12 12 M56 0 L44 12 M0 56 L12 44 M56 56 L44 44"
                stroke="#FFFBF2"
                strokeWidth="1"
              />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* 3. Two Large Slow-Drifting Colorful Radial Glow Orbs */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, 40, -25, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: `radial-gradient(circle, ${destTheme.orb1} 0%, transparent 68%)`,
        }}
        className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -55, 35, 0],
          y: [0, -45, 25, 0],
          scale: [1.05, 0.94, 1.1, 1.05],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: `radial-gradient(circle, ${destTheme.orb2} 0%, transparent 68%)`,
        }}
        className="absolute right-[-140px] bottom-[-120px] h-[560px] w-[560px] rounded-full opacity-35 blur-3xl"
      />
    </div>
  );
}

export default function TripDetailPage({
  trip,
  initialTravellers = 1,
  studentUser,
  onBackHome,
  onSelectTrip,
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isLogisticsOpen, setIsLogisticsOpen] = useState(false);
  const [isGearDrawerOpen, setIsGearDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('sec-overview');
  const [currency, setCurrency] = useState('INR');
  const [womenOnlyFilter, setWomenOnlyFilter] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState(trip.batches[0].id);
  const [travellers, setTravellers] = useState(Math.max(1, initialTravellers));
  const [addTransport, setAddTransport] = useState(false);
  const [addGearRental, setAddGearRental] = useState(false);
  const [selectedRentalIds, setSelectedRentalIds] = useState(() => new Set());
  const [checkedGear, setCheckedGear] = useState(() => new Set());
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPhotoScale = useTransform(heroScrollProgress, [0, 1], [1, 1.15]);
  const heroTitleY = useTransform(heroScrollProgress, [0, 1], [0, -70]);
  const heroTitleOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.25]);

  // Animated Polaroid / Scrapbook Collage parallax offsets
  const overviewRef = useRef(null);
  const { scrollYProgress: overviewScroll } = useScroll({
    target: overviewRef,
    offset: ['start end', 'end start'],
  });
  const polaroidY0 = useTransform(overviewScroll, [0, 1], [16, -16]);
  const polaroidY1 = useTransform(overviewScroll, [0, 1], [-12, 14]);
  const polaroidY2 = useTransform(overviewScroll, [0, 1], [22, -20]);
  const polaroidParallax = [polaroidY0, polaroidY1, polaroidY2];

  const trustData = TRIP_TRUST_MODULES[trip.id];
  const destTheme = getDestinationTheme(trip.id);
  const heritageTheme = getTripHeritageTheme(trip.id);
  const rentalCatalog = GEAR_RENTAL_CATALOGS[trustData.gearCatalogKey] || [];
  const activeImage = trip.gallery[activeImageIndex] || trip.heroImage;

  const visibleBatches = useMemo(() => {
    if (!womenOnlyFilter) return trip.batches;
    const filtered = trip.batches.filter((b) => b.womenOnly);
    return filtered.length > 0 ? filtered : trip.batches;
  }, [trip.batches, womenOnlyFilter]);

  useEffect(() => {
    setActiveImageIndex(0);
    setIsLightboxOpen(false);
    setIsLogisticsOpen(false);
    setIsGearDrawerOpen(false);
    setActiveTab('sec-overview');
    setWomenOnlyFilter(false);
    setSelectedBatchId(trip.batches[0].id);
    setAddTransport(false);
    setAddGearRental(false);
    setSelectedRentalIds(new Set());
    setCheckedGear(new Set());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [trip]);

  useEffect(() => {
    if (!visibleBatches.some((b) => b.id === selectedBatchId)) {
      setSelectedBatchId(visibleBatches[0].id);
    }
  }, [visibleBatches, selectedBatchId]);

  const selectedBatch =
    visibleBatches.find((b) => b.id === selectedBatchId) || visibleBatches[0];

  let discountPerPerson = 0;
  for (const tier of trip.groupDiscounts) {
    if (travellers >= tier.minSize && tier.discountPerPerson > discountPerPerson) {
      discountPerPerson = tier.discountPerPerson;
    }
  }

  const selectedRentalItems = rentalCatalog.filter((r) => selectedRentalIds.has(r.id));
  const tableRentalPerPerson = selectedRentalItems.reduce((sum, r) => sum + r.rentalCharge, 0);
  const tableDepositPerPerson = selectedRentalItems.reduce((sum, r) => sum + r.deposit, 0);

  const basePerPerson = trip.basePrice - discountPerPerson;
  const transportAddOnPerPerson = addTransport ? trip.addOns.transport.price : 0;
  const gearBundlePerPerson = addGearRental ? trip.addOns.gearRental.price : 0;
  const totalAddOnsPerPerson =
    transportAddOnPerPerson + gearBundlePerPerson + tableRentalPerPerson;
  const preTaxPerPerson = basePerPerson + totalAddOnsPerPerson;
  const gstPerPerson = Math.round(preTaxPerPerson * 0.05);
  const totalPerPerson = preTaxPerPerson + gstPerPerson;
  const grandTotal = totalPerPerson * travellers;
  const totalRefundableDeposit = tableDepositPerPerson * travellers;

  const addonsList = [];
  if (addTransport) addonsList.push(trip.addOns.transport.label);
  if (addGearRental) addonsList.push(trip.addOns.gearRental.label);
  for (const item of selectedRentalItems) {
    addonsList.push(`${item.item} Rental`);
  }

  const toggleRentalItem = (rentalId) => {
    setSelectedRentalIds((prev) => {
      const next = new Set(prev);
      if (next.has(rentalId)) next.delete(rentalId);
      else next.add(rentalId);
      return next;
    });
  };

  const toggleGearItem = (item) => {
    setCheckedGear((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  };

  useEffect(() => {
    const sections = JUMP_TABS.map((t) => document.getElementById(t.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [trip.id]);

  const handleJumpTo = (sectionId) => {
    setActiveTab(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`trip-heritage-scope relative min-h-screen overflow-x-clip ${destTheme.bgGradient} pb-28 text-[#FFFBF2] lg:pb-20`}
    >
      {/* Airy Translucent Glass Override for Child Cards on Trip Detail Page */}
      <style>{`
        .trip-heritage-scope :where(section, div, blockquote, li, label)[class*="bg-[#1F1736]"],
        .trip-heritage-scope :where(section, div, blockquote, li, label)[class*="bg-[#140E24]"] {
          background-color: rgba(0, 0, 0, 0.25) !important;
          backdrop-filter: blur(12px);
          border-color: rgba(255, 255, 255, 0.2) !important;
        }
      `}</style>

      <ScrollTrailBar />

      {/* Lively Destination Scenic Photo + Inline SVG Heritage Pattern + Drifting Glow Orbs */}
      <DestinationHeritageBackdrop
        destTheme={destTheme}
        heroImage={trip.heroImage}
        tripTitle={trip.title}
      />

      {/* Top Breadcrumb & Quick Journey Switcher */}
      <div className="relative z-10 border-b border-white/20 bg-black/25 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#FACC15] transition-colors hover:text-[#FFFBF2]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All 9 Journeys</span>
            </button>
            <span className="text-white/60">/</span>
            <span className="font-bold text-[#FFFBF2]">{trip.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="switch-journey" className="text-xs font-semibold text-[#FACC15]">
              Switch:
            </label>
            <select
              id="switch-journey"
              value={trip.id}
              onChange={(e) => onSelectTrip(e.target.value)}
              className="cursor-pointer rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-bold text-[#FFFBF2] backdrop-blur-md focus:border-[#FACC15] focus:outline-none"
            >
              {TRIPS.map((t) => (
                <option key={t.id} value={t.id} className="bg-[#140E24] text-[#FFFBF2]">
                  {t.title} ({t.duration})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 100vh Cinematic Scroll-Zoom Trip Hero Banner */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82dvh] w-full flex-col justify-between overflow-hidden"
      >
        <TibetanPrayerFlags tripId={trip.id} />

        <motion.div
          style={{ scale: heroPhotoScale }}
          className="pointer-events-none absolute inset-0 origin-center will-change-transform"
        >
          <SafeImage
            src={activeImage}
            alt={`${trip.title} landscape`}
            fetchPriority="high"
            width="1600"
            height="1000"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
          aria-hidden="true"
        />

        {/* Rotating Circular Editorial Stamp Badge in Hero Corner */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-end px-4 pt-8 sm:px-6 lg:px-8">
          <div className="hidden sm:block">
            <EditorialStampBadge />
          </div>
        </div>

        <motion.div
          style={{ y: heroTitleY, opacity: heroTitleOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl text-[#FFFBF2]">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${heritageTheme.badgeClass}`}>
                  {trip.category}
                </span>
                <span
                  className={`rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`}
                >
                  {trip.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs font-bold text-[#FFFBF2] shadow-xl backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
                  {trip.rating} ({trip.reviewCount})
                </span>
              </div>

              {/* Kinetic Masked Hero Title */}
              <h1 className="font-display mt-4 overflow-hidden text-5xl leading-[0.95] font-extrabold tracking-tight text-[#FFFBF2] drop-shadow-lg sm:text-7xl">
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {trip.title}
                </motion.span>
              </h1>
              <div className="mt-3 overflow-hidden">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base font-medium text-[#FFFBF2]/90 sm:text-xl"
                >
                  {trip.subtitle}
                </motion.p>
              </div>
            </div>

            {/* Thumbnail Switcher + Expand Lightbox */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/20 bg-black/25 p-2 shadow-xl backdrop-blur-md">
              {trip.gallery.slice(0, 4).map((thumb, idx) => (
                <button
                  key={thumb}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View photo ${idx + 1} of ${trip.title}`}
                  className={`h-12 w-16 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    activeImageIndex === idx
                      ? 'scale-105 border-[#FACC15]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={thumb}
                    alt={`${trip.title} view ${idx + 1}`}
                    width="160"
                    height="120"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Open photo gallery lightbox"
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r transition hover:brightness-110 ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`}
              >
                <Expand className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Two-Column Body */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-8 lg:flex-row">
          {/* LEFT COLUMN (68%) */}
          <div className="w-full space-y-10 lg:w-[68%]">
            {/* Sticky Horizontal Jump Tabs */}
            <div className="sticky top-[73px] z-35 -mx-2 rounded-2xl border border-white/20 bg-black/25 px-3 py-2 shadow-xl backdrop-blur-md sm:mx-0">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
                {JUMP_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleJumpTo(tab.id)}
                      className={`shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                        isActive
                          ? `bg-gradient-to-r shadow-md ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`
                          : 'text-[#FFFBF2]/85 hover:bg-black/25 hover:text-[#FFFBF2]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1. SPLIT MAGAZINE OVERVIEW + ANIMATED POLAROID SCRAPBOOK COLLAGE */}
            <section
              id="sec-overview"
              ref={overviewRef}
              className="scroll-mt-36 rounded-3xl border border-white/20 bg-black/25 p-6 text-[#FFFBF2] shadow-xl backdrop-blur-md sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <SectionTitle
                    eyebrow={`${trip.bestSeason} · ${trip.basecamp}`}
                    lead="Journey"
                    accent="Overview"
                    subtitle={`${trip.scopeLabel}: ${trip.scopeValue}`}
                  />

                  <div className="mt-5 flex flex-wrap gap-2">
                    {trip.highlights.slice(0, 4).map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3.5 py-1.5 text-xs font-bold text-[#FACC15] backdrop-blur-md"
                      >
                        <Check className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Polaroid / Scrapbook Collage (Multi-Speed Parallax + Hover Fan) */}
                <div className="group relative flex h-64 items-center justify-center md:col-span-6">
                  {trip.gallery.slice(0, 3).map((imgUrl, idx) => {
                    const rotateClass =
                      idx === 0
                        ? '-rotate-7 -translate-x-10 group-hover:-rotate-12 group-hover:-translate-x-14'
                        : idx === 1
                          ? 'rotate-2 z-10 group-hover:scale-105'
                          : 'rotate-8 translate-x-10 group-hover:rotate-14 group-hover:translate-x-14';
                    const captions = ['Scenic Frame', trip.title, trip.duration];
                    return (
                      <motion.button
                        key={imgUrl}
                        type="button"
                        style={{ y: polaroidParallax[idx] }}
                        onClick={() => {
                          setActiveImageIndex(idx);
                          setIsLightboxOpen(true);
                        }}
                        aria-label={`Open ${trip.title} scrapbook photo ${idx + 1}`}
                        className={`absolute w-36 cursor-pointer rounded-lg border border-[#F59E0B]/35 bg-[#FFFBF2] p-2 pb-5 text-left shadow-2xl transition-all duration-500 ${rotateClass}`}
                      >
                        {/* Champagne Gold Washi Tape Accent */}
                        <span
                          aria-hidden="true"
                          className="absolute -top-2.5 left-1/2 h-3.5 w-11 -translate-x-1/2 -rotate-3 rounded-xs bg-[#F59E0B]/80 shadow-xs"
                        />
                        <div className="h-32 w-full overflow-hidden rounded-sm bg-[#140E24]">
                          <SafeImage
                            src={imgUrl}
                            alt={`${trip.title} scrapbook ${idx + 1}`}
                            width="320"
                            height="320"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="font-accent-italic mt-1.5 block truncate text-center text-[10px] font-bold text-[#140E24]">
                          {captions[idx]}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 2. FOUR ANIMATED SVG VISUAL GAUGES */}
            <VisualGaugesStrip
              trip={trip}
              trustData={trustData}
              onOpenLogistics={() => setIsLogisticsOpen(true)}
            />

            {/* 3. ROUTE ELEVATION RIDGE & 3D FLIP-CARDS ITINERARY CAROUSEL */}
            <div id="sec-route-itinerary" className="scroll-mt-36 space-y-6">
              <RouteProgressionVisualizer progression={trip.routeProgression} />
              <ItineraryFlipCarousel trip={trip} />
            </div>

            {/* 4. DRAWER-BACKED TRANSPARENCY VAULT */}
            <TripTransparencyModule
              trip={trip}
              trustData={trustData}
              currency={currency}
            />

            {/* 5. GEAR VAULT SUMMARY CARD */}
            <section
              id="sec-gear-packing"
              className="relative scroll-mt-36 overflow-hidden rounded-3xl border border-white/20 bg-black/25 p-6 text-[#FFFBF2] shadow-xl backdrop-blur-md sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <SectionTitle
                  eyebrow={
                    trustData.gearCatalogKey === 'high-altitude'
                      ? 'High-Altitude Rentals'
                      : 'Essential Gear'
                  }
                  lead="Gear"
                  accent="Vault"
                  subtitle="Rent verified equipment at zero markup."
                />

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setIsGearDrawerOpen(true)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-gradient-to-r px-5 py-2.5 text-xs font-extrabold shadow-md transition hover:brightness-110 sm:self-auto ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`}
                >
                  <span>Configure Gear &amp; Packing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-white/20 bg-black/25 p-4 text-center shadow-xl backdrop-blur-md">
                  <Backpack className="mx-auto h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                  <p className="font-display mt-2 text-2xl font-extrabold text-[#FFFBF2]">
                    {selectedRentalItems.length}
                  </p>
                  <p className="text-[11px] font-bold text-[#FACC15] uppercase">Gear Rented</p>
                </div>

                <div className="rounded-2xl border border-white/20 bg-black/25 p-4 text-center shadow-xl backdrop-blur-md">
                  <ShieldCheck className="mx-auto h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                  <p className="font-display mt-2 text-2xl font-extrabold text-[#FFFBF2]">
                    {formatMoney(tableRentalPerPerson, currency)}
                  </p>
                  <p className="text-[11px] font-bold text-[#FACC15] uppercase">Rental / Person</p>
                </div>

                <div className="rounded-2xl border border-white/20 bg-black/25 p-4 text-center shadow-xl backdrop-blur-md">
                  <Check className="mx-auto h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                  <p className="font-display mt-2 text-2xl font-extrabold text-[#FFFBF2]">
                    {checkedGear.size}/{trip.packingChecklist.length}
                  </p>
                  <p className="text-[11px] font-bold text-[#FACC15] uppercase">Packed</p>
                </div>
              </div>
            </section>

            {/* 6. PRE-TRIP CAMPUS MEETUP & READINESS CHECK */}
            <PreTripReadinessModule
              trip={trip}
              trustData={trustData}
              studentUser={studentUser}
            />

            {/* 7. VERIFIED STUDENT STORIES */}
            <section
              id="sec-reviews"
              className="scroll-mt-36 rounded-3xl border border-white/20 bg-black/25 p-6 text-[#FFFBF2] shadow-xl backdrop-blur-md sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <SectionTitle lead="Student" accent="Stories" />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/25 px-3.5 py-1.5 text-xs font-bold text-[#FACC15] backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
                  {trip.rating} Verified
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {trip.reviews.map((rev, idx) => (
                  <motion.blockquote
                    key={rev.student}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="flex flex-col justify-between rounded-2xl border border-white/20 bg-black/25 p-5 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40"
                  >
                    <div>
                      <Quote className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                      <p className="mt-2.5 text-sm leading-relaxed text-[#FFFBF2]/90">“{rev.quote}”</p>
                    </div>
                    <footer className="mt-4 border-t border-white/20 pt-3 text-xs">
                      <p className="font-bold text-[#FFFBF2]">{rev.student}</p>
                      <p className="text-[#FFFBF2]/75">
                        {rev.college} • {rev.batch}
                      </p>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (32%) — Airy Translucent Glass Sticky Booking Calculator */}
          <aside
            id="booking-calculator-card"
            className="w-full scroll-mt-24 lg:sticky lg:top-24 lg:w-[32%]"
          >
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-black/25 text-[#FFFBF2] shadow-xl backdrop-blur-md">
              <div
                aria-hidden="true"
                className="h-[3px] w-full"
                style={{ backgroundImage: heritageTheme.stripGradient }}
              />
              <div className="p-6">
              {/* Top Currency Toggle & Scope Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/20 pb-4">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${heritageTheme.badgeClass}`}>
                  <Compass className="h-3.5 w-3.5" style={{ color: heritageTheme.primary }} aria-hidden="true" />
                  {trip.scopeTypeBadge}
                </span>

                <div
                  role="group"
                  aria-label="Select display currency"
                  className="inline-flex rounded-full border border-white/20 bg-black/25 p-0.5 text-xs font-bold backdrop-blur-md"
                >
                  <button
                    type="button"
                    onClick={() => setCurrency('INR')}
                    className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                      currency === 'INR'
                        ? `bg-gradient-to-r ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`
                        : 'text-[#FFFBF2]/80 hover:text-[#FFFBF2]'
                    }`}
                  >
                    INR ₹
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                      currency === 'USD'
                        ? `bg-gradient-to-r ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`
                        : 'text-[#FFFBF2]/80 hover:text-[#FFFBF2]'
                    }`}
                  >
                    USD $
                  </button>
                </div>
              </div>

              {/* Base Price Display */}
              <div className="mt-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-[#FFFBF2]">
                    {formatMoney(basePerPerson, currency)}
                  </span>
                  <span className="text-xs font-bold text-[#FACC15]">+ 5% GST / person</span>
                </div>
                <p className="mt-0.5 text-xs text-[#FFFBF2]/80">
                  Was <span className="line-through">{formatMoney(trip.originalPrice, currency)}</span> •{' '}
                  {discountPerPerson > 0
                    ? `-${formatMoney(discountPerPerson, currency)} squad discount`
                    : 'Zero hidden fees'}
                </p>
              </div>

              {/* Women-Only Batch Toggle */}
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/20 bg-black/25 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-xs font-bold text-[#FFFBF2]">Women-Only Batch</p>
                  <p className="text-[11px] text-[#FFFBF2]/75">Female lead &amp; cohort</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={womenOnlyFilter}
                  aria-label="Filter for Women-Only Batches"
                  onClick={() => setWomenOnlyFilter((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-white/20 transition-colors ${
                    womenOnlyFilter ? 'bg-[#F59E0B]' : 'bg-black/40'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full shadow-xs transition-transform ${
                      womenOnlyFilter
                        ? 'translate-x-6 bg-[#140E24]'
                        : 'translate-x-1 bg-[#FFFBF2]'
                    }`}
                  />
                </button>
              </div>

              {/* Selectable Batch Dates Dropdown */}
              <div className="mt-4">
                <label
                  htmlFor="batch-select"
                  className="block text-xs font-bold tracking-wider text-[#FACC15] uppercase"
                >
                  Batch Date
                </label>
                <div className="relative mt-1.5">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <select
                    id="batch-select"
                    value={selectedBatch.id}
                    onChange={(e) => setSelectedBatchId(e.target.value)}
                    className="w-full cursor-pointer rounded-xl border border-white/20 bg-black/30 py-2.5 pr-3 pl-10 text-xs font-bold text-[#FFFBF2] backdrop-blur-md focus:border-[#FACC15] focus:outline-none"
                  >
                    {visibleBatches.map((batch) => (
                      <option key={batch.id} value={batch.id} className="bg-[#140E24] text-[#FFFBF2]">
                        {batch.dates} • {batch.spotsLeft}/{batch.totalSpots} Spots Left
                        {batch.womenOnly ? ' (Women-Only)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#FFFBF2]/90">
                    <Users className="mr-1 inline h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                    {selectedBatch.campusTag}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/25 px-2 py-0.5 font-bold text-[#FACC15]">
                    {selectedBatch.spotsLeft}/{selectedBatch.totalSpots} Left
                  </span>
                </div>
              </div>

              {/* Travellers Counter */}
              <div className="mt-4">
                <span className="block text-xs font-bold tracking-wider text-[#FACC15] uppercase">
                  Travellers
                </span>
                <div className="mt-1.5 flex items-center justify-between rounded-xl border border-white/20 bg-black/25 px-4 py-2 backdrop-blur-md">
                  <span className="text-sm font-bold text-[#FFFBF2]">
                    {travellers} {travellers === 1 ? 'Student' : 'Students'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTravellers((c) => Math.max(1, c - 1))}
                      aria-label="Decrease travellers"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/30 font-bold text-[#FFFBF2] hover:bg-black/45"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravellers((c) => Math.min(trip.maxTravellers, c + 1))}
                      aria-label="Increase travellers"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/30 font-bold text-[#FFFBF2] hover:bg-black/45"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional Add-On Checkboxes */}
              <div className="mt-4 space-y-2">
                <span className="block text-xs font-bold tracking-wider text-[#FACC15] uppercase">
                  Add-Ons
                </span>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/20 bg-black/25 p-3 backdrop-blur-md transition-colors hover:border-white/40">
                  <input
                    type="checkbox"
                    checked={addTransport}
                    onChange={(e) => setAddTransport(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#E11D74]"
                  />
                  <div className="min-w-0 flex-1 text-xs">
                    <div className="flex items-center justify-between gap-2 font-bold text-[#FFFBF2]">
                      <span>{trip.addOns.transport.label}</span>
                      <span className="shrink-0 text-[#FACC15]">
                        +{formatMoney(trip.addOns.transport.price, currency)}
                      </span>
                    </div>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/20 bg-black/25 p-3 backdrop-blur-md transition-colors hover:border-white/40">
                  <input
                    type="checkbox"
                    checked={addGearRental}
                    onChange={(e) => setAddGearRental(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#E11D74]"
                  />
                  <div className="min-w-0 flex-1 text-xs">
                    <div className="flex items-center justify-between gap-2 font-bold text-[#FFFBF2]">
                      <span>{trip.addOns.gearRental.label}</span>
                      <span className="shrink-0 text-[#FACC15]">
                        +{formatMoney(trip.addOns.gearRental.price, currency)}
                      </span>
                    </div>
                  </div>
                </label>
              </div>

              {/* Exact Out-of-Pocket Total Summary */}
              <div className="mt-5 space-y-2 rounded-2xl border border-white/20 bg-black/25 p-4 text-xs backdrop-blur-md">
                <div className="flex justify-between text-[#FFFBF2]/80">
                  <span>
                    Base ({formatMoney(basePerPerson, currency)} × {travellers})
                  </span>
                  <span className="font-semibold text-[#FFFBF2]">
                    {formatMoney(basePerPerson * travellers, currency)}
                  </span>
                </div>
                {(addTransport || addGearRental) && (
                  <div className="flex justify-between text-[#FFFBF2]/80">
                    <span>Add-Ons (× {travellers})</span>
                    <span className="font-semibold text-[#FFFBF2]">
                      {formatMoney((transportAddOnPerPerson + gearBundlePerPerson) * travellers, currency)}
                    </span>
                  </div>
                )}
                {selectedRentalItems.length > 0 && (
                  <div className="flex justify-between text-[#FFFBF2]/80">
                    <span>Gear Rentals ({selectedRentalItems.length})</span>
                    <span className="font-semibold text-[#FFFBF2]">
                      {formatMoney(tableRentalPerPerson * travellers, currency)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#FFFBF2]/80">
                  <span>5% GST</span>
                  <span className="font-semibold text-[#FFFBF2]">
                    {formatMoney(gstPerPerson * travellers, currency)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/20 pt-2 text-sm font-extrabold text-[#FFFBF2]">
                  <span>Total Out-of-Pocket</span>
                  <span className="text-[#FACC15]">{formatMoney(grandTotal, currency)}</span>
                </div>
                {totalRefundableDeposit > 0 && (
                  <div className="flex justify-between pt-1 text-[11px] font-semibold text-[#FACC15]">
                    <span>Refundable Deposit (at Base)</span>
                    <span>{formatMoney(totalRefundableDeposit, currency)}</span>
                  </div>
                )}
              </div>

              {/* Reserve Spot CTA */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setIsBookingModalOpen(true)}
                className={`mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3.5 text-sm font-bold shadow-lg transition-all hover:brightness-110 ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Reserve My Spot</span>
              </motion.button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#FFFBF2]/80">
                <ShieldCheck className="h-3.5 w-3.5" style={{ color: heritageTheme.primary }} aria-hidden="true" />
                <span>48-hr free seat hold</span>
              </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Fixed Bottom Mobile Booking Bar with 3px Heritage Strip */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/20 bg-black/45 text-[#FFFBF2] shadow-xl backdrop-blur-md lg:hidden">
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{ backgroundImage: heritageTheme.stripGradient }}
        />
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold text-[#D8D0E8]">
              Total ({travellers} {travellers === 1 ? 'Student' : 'Students'} • GST incl.)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-extrabold text-[#FFFBF2]">
                {formatMoney(grandTotal, currency)}
              </span>
              <button
                type="button"
                onClick={() => {
                  const card = document.getElementById('booking-calculator-card');
                  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="cursor-pointer text-[11px] font-bold underline"
                style={{ color: heritageTheme.primary }}
              >
                Configure
              </button>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsBookingModalOpen(true)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r px-5 py-3 text-sm font-bold shadow-md transition-all hover:brightness-110 ${heritageTheme.ctaGradient} ${heritageTheme.ctaText}`}
          >
            <span>Book Now</span>
          </motion.button>
        </div>
      </div>

      {/* GEAR & PACKING SLIDE-OVER DRAWER */}
      <SlideOverDrawer
        isOpen={isGearDrawerOpen}
        onClose={() => setIsGearDrawerOpen(false)}
        eyebrow="Rental & Packing Vault"
        title={`${trip.title} — Gear & Checklist`}
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-extrabold tracking-wider text-[#F59E0B] uppercase">
              Equipment Rentals (Syncs to Booking Total)
            </h4>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#FFFBF2]/15">
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead className="bg-[#140E24] text-[10px] font-bold tracking-wider text-[#F59E0B] uppercase">
                  <tr>
                    <th className="px-3.5 py-3">Item</th>
                    <th className="px-3.5 py-3 text-right">Rent</th>
                    <th className="px-3.5 py-3 text-right">Deposit</th>
                    <th className="px-3.5 py-3 text-center">Add</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F59E0B]/15 bg-[#140E24]">
                  {rentalCatalog.map((row) => {
                    const isChecked = selectedRentalIds.has(row.id);
                    return (
                      <tr key={row.id} className={isChecked ? 'bg-[#1F1736]/75' : ''}>
                        <td className="px-3.5 py-3">
                          <div className="font-bold text-[#FFFBF2]">{row.item}</div>
                          <div className="text-[11px] text-[#D8D0E8]">{row.spec}</div>
                        </td>
                        <td className="px-3.5 py-3 text-right font-extrabold text-[#F59E0B]">
                          {formatMoney(row.rentalCharge, currency)}
                        </td>
                        <td className="px-3.5 py-3 text-right text-[#F59E0B]">
                          {formatMoney(row.deposit, currency)}
                        </td>
                        <td className="px-3.5 py-3 text-center">
                          <label className="inline-flex cursor-pointer items-center gap-1.5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleRentalItem(row.id)}
                              aria-label={`Add ${row.item} to booking`}
                              className="h-4 w-4 accent-[#E11D74]"
                            />
                          </label>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold tracking-wider text-[#F59E0B] uppercase">
                Personal Packing Checklist
              </h4>
              <span className="text-xs font-bold text-[#F59E0B]">
                {checkedGear.size}/{trip.packingChecklist.length} packed
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {trip.packingChecklist.map((gear) => {
                const checked = checkedGear.has(gear);
                return (
                  <li key={gear}>
                    <button
                      type="button"
                      onClick={() => toggleGearItem(gear)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        checked
                          ? 'border-[#F59E0B]/35 bg-[#1F1736]/75 text-[#F59E0B] line-through'
                          : 'border-[#FFFBF2]/15 bg-[#140E24]/65 text-[#FFFBF2] hover:border-[#F59E0B]/50'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2]'
                            : 'border-[#F59E0B]/35 bg-transparent'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                      <span>{gear}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </SlideOverDrawer>

      {/* Animated Pixar/3D-Clay Heritage Character Stage */}
      <HeritageCharacterStage tripId={trip.id} />

      {/* Frosted Glass All 12 Logistics Modal */}
      <LogisticsGlassModal
        isOpen={isLogisticsOpen}
        onClose={() => setIsLogisticsOpen(false)}
        trip={trip}
      />

      {/* Booking Confirmation Modal */}
      <BookingConfirmModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        studentUser={studentUser}
        bookingSummary={{
          tripTitle: trip.title,
          batchDates: selectedBatch.dates,
          womenOnly: selectedBatch.womenOnly,
          travellers,
          scopeTypeBadge: trip.scopeTypeBadge,
          addonsList,
          formattedTotal: formatMoney(grandTotal, currency),
        }}
      />

      {/* Photo Gallery Lightbox Modal */}
      <GalleryLightboxModal
        isOpen={isLightboxOpen}
        images={trip.gallery}
        activeIndex={activeImageIndex}
        title={trip.title}
        onChangeIndex={(idx) => setActiveImageIndex(idx)}
        onClose={() => setIsLightboxOpen(false)}
      />
    </div>
  );
}
