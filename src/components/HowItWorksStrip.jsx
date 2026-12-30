import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Camera,
  Compass,
  UserCheck,
  Users,
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS, PARALLAX_BANNER_IMAGE } from '../data/tripsData';
import SectionTitle from './SectionTitle';

const STEP_ICONS = [UserCheck, Compass, Users, CalendarCheck, Camera];

export default function HowItWorksStrip({
  studentUser = null,
  onOpenAuthModal,
  onExploreTrips,
}) {
  const firstName = studentUser?.name ? studentUser.name.trim().split(/\s+/)[0] : '';

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-[#140E24] py-20 text-[#FFFBF2] sm:py-24"
    >
      {/* Full-Bleed Parallax Mountain Backdrop */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${PARALLAX_BANNER_IMAGE})` }}
        className="absolute inset-0 bg-cover bg-center lg:bg-fixed"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#140E24]/90 via-[#1F1736]/80 to-[#140E24]/95"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div id="how-it-works-heading">
            <SectionTitle
              eyebrow="How It Works"
              lead="Dream to"
              accent="Trailhead"
              subtitle="Five easy steps for solo travelers, friends, families & explorers."
              className="text-3xl sm:text-4xl"
            />
          </div>

          {studentUser ? (
            <button
              type="button"
              onClick={onExploreTrips}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#10B981] px-5 py-2.5 text-sm font-bold text-[#140E24] shadow-lg shadow-[#10B981]/25 transition-all hover:brightness-110"
            >
              <span>{firstName ? `Signed In as ${firstName}` : 'Explore Trips'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-2.5 text-sm font-bold text-[#FFFBF2] shadow-lg shadow-[#E11D74]/30 transition-all hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
            >
              <span>Sign In / Join</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Frosted Alpenglow Violet Step Cards */}
        <ol className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isLast = idx === HOW_IT_WORKS_STEPS.length - 1;

            return (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex flex-col rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-5 text-[#FFFBF2] shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#F59E0B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-extrabold tracking-widest text-[#D8D0E8]">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-base font-bold text-[#FFFBF2]">
                  {Number(item.step)}. {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D8D0E8]">{item.description}</p>

                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-10 -right-3.5 z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-[#F59E0B]/35 bg-[#140E24] text-[#F59E0B] shadow-md lg:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
