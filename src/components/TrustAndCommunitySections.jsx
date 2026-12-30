import { Activity, HeartHandshake, Home, Receipt, Users } from 'lucide-react';
import EditorialMotionBackdrop from './EditorialMotionBackdrop';
import SectionTitle from './SectionTitle';

export default function TrustAndCommunitySections() {
  return (
    <section
      id="why-us"
      className="bg-mist-slate relative overflow-hidden border-t border-[#FFFBF2]/15 py-12 sm:py-16"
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

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-[#D8D0E8]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-4 py-1.5 font-semibold text-[#FFFBF2]">
            <Users className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            9 Curated Destinations • Open to All
          </span>
        </div>
      </div>
    </section>
  );
}
