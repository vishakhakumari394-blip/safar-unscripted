import { Compass, Mail, Phone, Quote, ShieldCheck } from 'lucide-react';
import { TRIPS } from '../data/tripsData';

export default function Footer({
  onSelectTrip,
  onNavigateSection,
  onOpenReviewsPage,
}) {
  return (
    <footer className="relative bg-[#140E24] text-[#D8D0E8]">
      <div className="heritage-strip" aria-hidden="true" />
      {/* Scenic Mountain Silhouette SVG Wave Divider */}
      <div className="-mt-px w-full overflow-hidden bg-[#140E24]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20"
        >
          <path
            d="M0,110 L0,76 L140,44 L260,72 L410,24 L560,68 L720,16 L880,62 L1040,28 L1200,70 L1340,38 L1440,60 L1440,110 Z"
            fill="#14B8A6"
            fillOpacity="0.22"
          />
          <path
            d="M0,110 L0,88 L190,58 L330,84 L500,42 L670,82 L840,34 L1010,78 L1170,46 L1320,82 L1440,62 L1440,110 Z"
            fill="#140E24"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8">
        {/* Brand Ethos Banner */}
        <div className="mb-12 overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 text-center backdrop-blur-xl">
          <div className="heritage-strip" aria-hidden="true" />
          <div className="px-6 py-6 sm:px-10">
            <Quote className="mx-auto h-5 w-5 text-[#FACC15]" aria-hidden="true" />
            <p className="font-display mx-auto mt-2 max-w-3xl text-base font-semibold italic text-[#FFFBF2] sm:text-lg">
              “Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is
              called the present.”
            </p>
            <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              Safar Unscripted • Beyond Destination Into Life
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24] text-[#F59E0B]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold text-[#FFFBF2]">
                  Safar Unscripted
                </p>
                <p className="text-xs font-medium text-[#F59E0B]">
                  Beyond Destination Into Life
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#D8D0E8]">
              9 student journeys with verified stays and peer cohorts.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#1F1736] px-3.5 py-1.5 text-xs font-semibold text-[#F59E0B]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>9 Verified Student Escapes</span>
            </div>
          </div>

          {/* All 9 Journeys Quick Links */}
          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFBF2] uppercase">
              All 9 Curated Destinations
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {TRIPS.map((trip) => (
                <li key={trip.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTrip(trip.id)}
                    className="cursor-pointer text-left text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                  >
                    {trip.title} ({trip.duration})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Student Desk */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFBF2] uppercase">
              Platform &amp; Student Desk
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#D8D0E8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('plan-your-trip')}
                  className="cursor-pointer text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                >
                  4-Step Trip Recommender Wizard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReviewsPage}
                  className="cursor-pointer text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                >
                  Verified Student Stories &amp; Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('campus-groups')}
                  className="cursor-pointer text-[#D8D0E8] transition-colors hover:text-[#FACC15]"
                >
                  Campus Groups
                </button>
              </li>
              <li className="flex items-center gap-2 pt-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>campus@safarunscripted.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>+91 98100 00000 (24×7 Helpline)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FFFBF2]/15 pt-6 text-xs text-[#D8D0E8] sm:flex-row">
          <p>© {new Date().getFullYear()} Safar Unscripted. Campus-first travel collective.</p>
          <p>Zero hidden costs • Strict 9-destination catalog</p>
        </div>
      </div>
    </footer>
  );
}
