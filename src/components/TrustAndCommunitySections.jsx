import {
  Activity,
  BadgeCheck,
  HeartHandshake,
  Home,
  Receipt,
  UserPlus,
  Users,
} from 'lucide-react';
import { CAMPUS_COMMUNITIES } from '../data/tripsData';
import EditorialMotionBackdrop from './EditorialMotionBackdrop';
import PlanTripWizard from './PlanTripWizard';
import SectionTitle from './SectionTitle';

export default function TrustAndCommunitySections({
  onSelectTrip,
  onOpenCommunity,
}) {
  return (
    <>
      {/* 4-Step Custom Recommender Wizard (#plan-your-trip) */}
      <PlanTripWizard onSelectTrip={onSelectTrip} />

      {/* Traveler Groups */}
      <section
        id="campus-groups"
        className="bg-editorial-forest relative overflow-hidden border-t border-[#FFFBF2]/15 py-16 sm:py-22"
      >
        <EditorialMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Traveler Squads"
              lead="Verified Travel"
              accent="Groups"
              subtitle="Open to solo travelers, friends, families & explorers across our 9 journeys."
              className="text-3xl sm:text-4xl"
            />
            <button
              type="button"
              onClick={() => onOpenCommunity('sar-pass-trek')}
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-2.5 text-sm font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24] sm:self-auto"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Join Community Hub</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_COMMUNITIES.map((group) => (
              <div
                key={group.college}
                className="flex flex-col justify-between rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-2.5 py-0.5 text-[11px] font-bold text-[#F59E0B]">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified
                    </span>
                    <span className="text-xs font-semibold text-[#D8D0E8]">{group.members}</span>
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold text-[#FFFBF2]">
                    {group.college}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#D8D0E8]">{group.note}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#FFFBF2]/15 pt-3 text-xs">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectTrip(group.tripId)}
                      className="cursor-pointer text-left font-bold text-[#F59E0B] hover:text-[#FACC15]"
                    >
                      {group.nextBatch} →
                    </button>
                    <p className="mt-0.5 text-[#D8D0E8]">Lead: {group.captain}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCommunity(group.tripId)}
                    className="shrink-0 cursor-pointer rounded-lg border border-[#14B8A6]/45 bg-[#14B8A6]/15 px-2.5 py-1 text-[11px] font-bold text-[#14B8A6] transition hover:bg-[#14B8A6] hover:text-[#140E24]"
                  >
                    Lounge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section
        id="why-us"
        className="bg-mist-slate relative overflow-hidden border-t border-[#FFFBF2]/15 py-16 sm:py-22"
      >
        <EditorialMotionBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <SectionTitle
              eyebrow="Why Us"
              lead="Trust By"
              accent="Design"
              subtitle="Audited stays, certified trek leads, zero hidden fees."
              className="justify-center text-3xl sm:text-4xl"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#F59E0B]">
                <Receipt className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#FFFBF2]">
                Zero Hidden Fees
              </h3>
              <p className="mt-1.5 text-xs text-[#D8D0E8]">
                Every rupee itemized upfront before booking.
              </p>
            </div>

            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#F59E0B]">
                <Home className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#FFFBF2]">
                Verified Stays Only
              </h3>
              <p className="mt-1.5 text-xs text-[#D8D0E8]">
                Audited camps, homestays &amp; female-friendly wings.
              </p>
            </div>

            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#F59E0B]">
                <Activity className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#FFFBF2]">
                Certified Safety
              </h3>
              <p className="mt-1.5 text-xs text-[#D8D0E8]">
                Daily pulse-ox checks &amp; NIM-certified leaders.
              </p>
            </div>

            <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#F59E0B]">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#FFFBF2]">
                Solo, Friends &amp; Family
              </h3>
              <p className="mt-1.5 text-xs text-[#D8D0E8]">
                Welcoming solo travelers, friends, families &amp; explorers of all ages.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-[#D8D0E8]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-4 py-1.5 font-semibold text-[#FFFBF2]">
              <Users className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              9 Curated Destinations • Open to All
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
