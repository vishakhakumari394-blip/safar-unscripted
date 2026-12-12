import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Check,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Ticket,
  Utensils,
  Wifi,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { DIETARY_PREFERENCES, USD_RATE } from '../data/tripsData';
import { AnimatedNumberCounter } from './AnimatedStatCounter';
import OfflinePackModal from './OfflinePackModal';
import SectionTitle from './SectionTitle';
import SlideOverDrawer from './SlideOverDrawer';

function formatMoney(inrAmount, currency) {
  if (currency === 'USD') {
    return `$${Math.round(inrAmount / USD_RATE).toLocaleString('en-US')}`;
  }
  return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
}

function SignalBars({ level }) {
  return (
    <div className="flex items-end gap-1" aria-label={`Signal strength ${level} of 3`}>
      {[1, 2, 3].map((bar) => {
        const active = level >= bar;
        const heightClass = bar === 1 ? 'h-2.5' : bar === 2 ? 'h-4' : 'h-5';
        const colorClass = active
          ? level === 3
            ? 'bg-[#F59E0B]'
            : level === 2
              ? 'bg-[#F59E0B]'
              : 'bg-[#F59E0B]'
          : 'bg-[#FFFBF2]/15';
        return <span key={bar} className={`w-1.5 rounded-sm ${heightClass} ${colorClass}`} />;
      })}
    </div>
  );
}

export default function TripTransparencyModule({ trip, trustData, currency }) {
  const [dietaryPref, setDietaryPref] = useState(DIETARY_PREFERENCES[0]);
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [isOfflinePackOpen, setIsOfflinePackOpen] = useState(false);

  const displayTotalValue =
    currency === 'USD' ? Math.round(trip.basePrice / USD_RATE) : trip.basePrice;
  const currencyPrefix = currency === 'USD' ? '$' : '₹';

  return (
    <section
      id="sec-transparency"
      className="relative scroll-mt-36 overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#1F1736]/25 blur-3xl"
      />

      {/* Section Title */}
      <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionTitle
          eyebrow="100% Zero Hidden Costs"
          lead="Transparency"
          accent="Vault"
          subtitle="Tap any vault card to inspect the full audit."
        />

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsOfflinePackOpen(true)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-[#F59E0B]/35 bg-[#140E24]/70 px-4 py-2 text-xs font-bold text-[#FFFBF2] shadow-sm backdrop-blur-md transition hover:border-[#F59E0B] hover:text-[#FACC15] sm:self-auto"
        >
          <FileText className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
          Offline Pack
        </motion.button>
      </div>

      {/* Ultra-Visual 2-Card Summary Grid */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Card 1: Boarding Pass Permit Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#140E24]/65 p-6 text-[#FFFBF2] shadow-xl backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#F59E0B] uppercase">
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                Zero-Markups Pass
              </span>
              <div className="font-display mt-2 text-3xl font-extrabold text-[#FFFBF2] sm:text-4xl">
                <AnimatedNumberCounter value={displayTotalValue} prefix={currencyPrefix} />
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#F59E0B]">
                + 5% GST · {trip.scopeBadge}
              </p>
            </div>
            <span className="rounded-xl border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2.5 py-1 text-[11px] font-bold text-[#F59E0B]">
              {trip.transparencyCard.leaderRatio}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FFFBF2]/15 bg-[#140E24] px-3 py-1 text-xs font-semibold text-[#F59E0B]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              {trip.transparencyCard.inclusions.length} Included
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FFFBF2]/15 bg-[#140E24] px-3 py-1 text-xs font-semibold text-[#F59E0B]">
              <XCircle className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              {trip.transparencyCard.exclusions.length} Out-of-Pocket
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveDrawer('breakdown')}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-between rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-xs font-extrabold text-[#FFFBF2] transition hover:from-[#E11D74] hover:to-[#FACC15]"
          >
            <span>View Full Breakdown</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </motion.div>

        {/* Card 2: Hygiene & Network Honesty Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#140E24]/65 p-6 text-[#FFFBF2] shadow-xl backdrop-blur-xl"
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#F59E0B] uppercase">
                  <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                  Stay &amp; Signal Audit
                </span>
                <h3 className="font-display mt-1 text-xl font-extrabold text-[#FFFBF2]">
                  Verified Hygienic Stays
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2.5 py-1 text-[11px] font-extrabold text-[#F59E0B]">
                <Check className="h-3 w-3" aria-hidden="true" />
                98% Safe
              </span>
            </div>

            {/* Network Honesty Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/80 p-3">
              {trustData.networkMeter.slice(0, 4).map((item) => (
                <div
                  key={item.stop}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#F59E0B]/10 bg-[#140E24]/65 px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-bold text-[#FFFBF2]">{item.stop}</p>
                    <p className="truncate text-[10px] text-[#D8D0E8]">{item.label}</p>
                  </div>
                  {item.level === 0 ? (
                    <WifiOff className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  ) : (
                    <SignalBars level={item.level} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveDrawer('hygiene')}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#F59E0B]/35 bg-[#1F1736]/75 px-4 py-3 text-xs font-extrabold text-[#FFFBF2] transition hover:bg-[#1F1736]"
          >
            <span>Inspect Hygiene Audit</span>
            <ArrowRight className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </div>

      {/* SLIDE-OVER DRAWER 1: Full Cost Breakdown & Inclusions */}
      <SlideOverDrawer
        isOpen={activeDrawer === 'breakdown'}
        onClose={() => setActiveDrawer(null)}
        eyebrow="Permit Breakdown"
        title={`${trip.title} — Cost & Scope`}
      >
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#FFFBF2]/15">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#140E24] text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase">
                <tr>
                  <th className="px-4 py-3">Cost Component</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F59E0B]/15 bg-[#140E24]">
                {trip.transparencyCard.costBreakdown.map((row) => (
                  <tr key={row.item}>
                    <td className="px-4 py-3 text-xs font-medium text-[#D8D0E8]">{row.item}</td>
                    <td className="px-4 py-3 text-right text-xs font-extrabold text-[#FFFBF2]">
                      {formatMoney(row.amount, currency)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#1F1736]/75 font-extrabold text-[#F59E0B]">
                  <td className="px-4 py-3 text-xs uppercase">Base Package Total</td>
                  <td className="px-4 py-3 text-right text-sm">
                    {formatMoney(trip.basePrice, currency)} + 5% GST
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#140E24] p-4">
            <h4 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#F59E0B] uppercase">
              <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              Included In Base Fare
            </h4>
            <ul className="mt-3 space-y-2">
              {trip.transparencyCard.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#D8D0E8]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#140E24] p-4">
            <h4 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#F59E0B] uppercase">
              <XCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              Not Included (Out-of-Pocket)
            </h4>
            <ul className="mt-3 space-y-2">
              {trip.transparencyCard.exclusions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#D8D0E8]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SlideOverDrawer>

      {/* SLIDE-OVER DRAWER 2: Stay & Hygiene Audit */}
      <SlideOverDrawer
        isOpen={activeDrawer === 'hygiene'}
        onClose={() => setActiveDrawer(null)}
        eyebrow="Verified Campus Standards"
        title="Stay & Hygiene Audit"
      >
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24] p-4">
            <label
              htmlFor="drawer-dietary-pref"
              className="flex items-center gap-1.5 text-xs font-bold text-[#FFFBF2]"
            >
              <Utensils className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              Meals &amp; Dietary Preference
            </label>
            <select
              id="drawer-dietary-pref"
              value={dietaryPref}
              onChange={(e) => setDietaryPref(e.target.value)}
              className="mt-2 w-full cursor-pointer rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] px-3 py-2 text-xs font-semibold text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
            >
              {DIETARY_PREFERENCES.map((opt) => (
                <option key={opt} value={opt} className="bg-[#140E24] text-[#FFFBF2]">
                  {opt}
                </option>
              ))}
            </select>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              Selected: <strong className="text-[#FFFBF2]">{dietaryPref}</strong>
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#FFFBF2]/15">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead className="bg-[#140E24] text-[10px] font-bold tracking-wider text-[#F59E0B] uppercase">
                <tr>
                  <th className="px-3.5 py-3">Stop</th>
                  <th className="px-3.5 py-3">Shared / Upgrade</th>
                  <th className="px-3.5 py-3">Washroom</th>
                  <th className="px-3.5 py-3">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F59E0B]/15 bg-[#140E24]">
                {trustData.stayMatrix.map((row) => (
                  <tr key={row.dayStop}>
                    <td className="px-3.5 py-3 font-bold text-[#FFFBF2]">{row.dayStop}</td>
                    <td className="px-3.5 py-3 text-[#D8D0E8]">
                      <div className="font-semibold text-[#FFFBF2]">{row.sharedStay}</div>
                      <div className="text-[11px] text-[#F59E0B]">+{row.privateUpgrade}</div>
                    </td>
                    <td className="px-3.5 py-3 text-[#D8D0E8]">{row.washroomType}</td>
                    <td className="px-3.5 py-3">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2 py-0.5 text-[10px] font-bold text-[#F59E0B]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24] p-4 text-[#FFFBF2]">
            <h4 className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#F59E0B] uppercase">
              <Wifi className="h-4 w-4" aria-hidden="true" />
              Network Honesty Checkpoints
            </h4>
            <div className="mt-3 space-y-2.5">
              {trustData.networkMeter.map((net) => (
                <div key={net.stop} className="rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#FFFBF2]">{net.stop}</span>
                    <span className="text-[11px] font-semibold text-[#F59E0B]">{net.label}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#D8D0E8]">{net.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SlideOverDrawer>

      <OfflinePackModal
        isOpen={isOfflinePackOpen}
        onClose={() => setIsOfflinePackOpen(false)}
        trip={trip}
        offlinePack={trustData.offlinePack}
      />
    </section>
  );
}
