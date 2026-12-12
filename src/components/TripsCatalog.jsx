import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Mountain,
  Star,
} from 'lucide-react';
import { CATEGORY_TABS, TRIPS } from '../data/tripsData';
import { getCategoryTheme, getTripHeritageTheme } from '../data/heritageTheme';
import EditorialMotionBackdrop from './EditorialMotionBackdrop';
import SafeImage from './SafeImage';
import SectionTitle from './SectionTitle';

function getDiscountedPrice(trip, travellers) {
  let discount = 0;
  for (const tier of trip.groupDiscounts) {
    if (travellers >= tier.minSize && tier.discountPerPerson > discount) {
      discount = tier.discountPerPerson;
    }
  }
  return {
    finalPrice: trip.basePrice - discount,
    discount,
  };
}

export default function TripsCatalog({
  trips,
  activeCategory,
  onSelectCategory,
  travellers,
  onSelectTrip,
  onResetFilters,
}) {
  const getCategoryCount = (tabId) => {
    if (tabId === 'all') return TRIPS.length;
    return TRIPS.filter((t) => t.category === tabId).length;
  };

  return (
    <section
      id="explore-journeys"
      className="bg-editorial-forest relative overflow-hidden border-b border-[#FFFBF2]/15 py-16 sm:py-22"
    >
      <EditorialMotionBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="9 Curated Expeditions"
          lead="Explore 9"
          accent="Journeys"
          subtitle="Pick a vibe or tap any destination to explore routes & pricing."
          className="text-3xl sm:text-4xl"
        />

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter journeys by category"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            const count = getCategoryCount(tab.id);
            const catTheme = getCategoryTheme(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold backdrop-blur-xl transition-all ${
                  isActive ? catTheme.pillActive : catTheme.pillIdle
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    isActive ? catTheme.badgeCountActive : catTheme.badgeCountIdle
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 9-Trip Grid */}
        {trips.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#F59E0B]/40 bg-[#1F1736]/75 p-10 text-center backdrop-blur-xl">
            <Mountain className="mx-auto h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
            <h3 className="font-display mt-3 text-xl font-bold text-[#FFFBF2]">
              No journeys match those exact filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#D8D0E8]">
              Reset filters to explore all 9 destinations.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-6 py-2.5 text-sm font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:brightness-110"
            >
              Show All 9 Journeys
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip, index) => {
              const { finalPrice, discount } = getDiscountedPrice(trip, travellers);
              const tripTheme = getTripHeritageTheme(trip.id);
              const catTheme = getCategoryTheme(trip.category);

              return (
                <motion.article
                  key={trip.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
                  className={`group flex flex-col overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${tripTheme.hoverGlow}`}
                >
                  {/* 3px Decorative Jewel Strip */}
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full shrink-0"
                    style={{ backgroundImage: tripTheme.stripGradient }}
                  />

                  {/* Card Image with Smooth Zoom */}
                  <div className="relative h-56 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectTrip(trip.id)}
                      className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                      aria-label={`View full itinerary for ${trip.title}`}
                    >
                      <SafeImage
                        src={trip.heroImage}
                        alt={`${trip.title} — ${trip.subtitle}`}
                        loading="lazy"
                        width="1400"
                        height="900"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#140E24] via-[#140E24]/35 to-transparent"
                        aria-hidden="true"
                      />
                    </button>

                    {/* Top Category Tag & Rating */}
                    <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur-xs ${
                          catTheme.cardTag || tripTheme.badgeClass
                        }`}
                      >
                        {trip.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/80 px-2.5 py-1 text-xs font-bold text-[#FFFBF2] backdrop-blur-xs">
                        <Star
                          className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]"
                          aria-hidden="true"
                        />
                        {trip.rating}
                      </span>
                    </div>

                    {/* Bottom Title */}
                    <div className="pointer-events-none absolute right-4 bottom-3.5 left-4">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-[#FFFBF2] sm:text-2xl">
                        {trip.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#D8D0E8]">{trip.subtitle}</p>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFFBF2]/15 bg-[#140E24]/70 px-2.5 py-1.5 text-xs font-bold text-[#FFFBF2]">
                        <Clock className="h-3.5 w-3.5" style={{ color: tripTheme.primary }} aria-hidden="true" />
                        {trip.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFFBF2]/15 bg-[#140E24]/60 px-2.5 py-1.5 text-xs font-bold text-[#D8D0E8]">
                        <Mountain className="h-3.5 w-3.5" style={{ color: tripTheme.secondary }} aria-hidden="true" />
                        {trip.scopeBadge}
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-1.5 text-xs text-[#D8D0E8]">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E11D74]" aria-hidden="true" />
                        <span>
                          Start / Base: <strong className="text-[#FFFBF2]">{trip.basecamp}</strong>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                        <span>
                          Best Season: <strong className="text-[#FFFBF2]">{trip.bestSeason}</strong>
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span className="line-clamp-1">{trip.transparencyCard.verifiedStay}</span>
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#FFFBF2]/15 pt-4">
                      <div className="pt-1">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-xl font-extrabold text-[#FFFBF2]">
                            ₹{finalPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] font-medium text-[#D8D0E8]/75 line-through">
                            ₹{trip.originalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="text-[11px] font-semibold text-[#FACC15]">
                          {discount > 0
                            ? `₹${discount} squad off • All-inclusive`
                            : 'Transparent starting price'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectTrip(trip.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-2.5 text-xs font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/25 transition-all hover:brightness-110 active:scale-[0.99]"
                      >
                        <span>View Full Itinerary</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
