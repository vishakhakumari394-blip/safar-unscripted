import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Mountain,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { AnimatedNumberCounter } from './AnimatedStatCounter';
import SectionTitle from './SectionTitle';

function extractPeakAltitude(trip) {
  const stops = trip?.routeProgression?.stops || [];
  const altNums = stops.map((s) => s.altitudeFt).filter((n) => typeof n === 'number');
  if (altNums.length > 0) {
    return { isAltitude: true, value: Math.max(...altNums), unit: 'ft' };
  }
  const match = String(trip?.quickFacts?.maxAltitudeOrCircuit || '').match(/([\d,]+)\s*ft/i);
  if (match) {
    return {
      isAltitude: true,
      value: parseInt(match[1].replace(/,/g, ''), 10),
      unit: 'ft',
    };
  }
  return {
    isAltitude: false,
    value: stops.length || 6,
    unit: 'Hubs',
  };
}

function getDifficultyScore(difficulty = '') {
  const d = difficulty.toLowerCase();
  if (d.includes('challenging') && d.includes('moderate')) return 82;
  if (d.includes('challenging')) return 92;
  if (d.includes('moderate') && d.includes('easy')) return 60;
  if (d.includes('moderate')) return 72;
  if (d.includes('relaxed')) return 38;
  return 48;
}

function getAverageNetwork(networkMeter = []) {
  if (!networkMeter.length) return { bars: 2, label: 'Partial 4G', pct: 62 };
  const avg =
    networkMeter.reduce((acc, item) => acc + (typeof item.level === 'number' ? item.level : 1), 0) /
    networkMeter.length;
  if (avg >= 2.3) return { bars: 4, label: 'Strong 4G/5G', pct: 92 };
  if (avg >= 1.5) return { bars: 3, label: 'Good Basecamp', pct: 68 };
  if (avg >= 0.8) return { bars: 2, label: 'Spotty Trail', pct: 45 };
  return { bars: 1, label: 'Offline Zone', pct: 25 };
}

function CircularSvgRing({ percent, color, glowId, inView, children }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * Math.min(100, Math.max(5, percent))) / 100;

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <defs>
          <filter id={glowId}>
            <feGaussianBlur stdDeviation="2.2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(245, 158, 11, 0.14)"
          strokeWidth="8"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: inView ? strokeDashoffset : circumference }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          filter={`url(#${glowId})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

export default function VisualGaugesStrip({ trip, trustData, onOpenLogistics }) {
  const stripRef = useRef(null);
  const inView = useInView(stripRef, { once: true, amount: 0.25 });

  const peak = extractPeakAltitude(trip);
  const peakPct = peak.isAltitude ? Math.min(100, Math.round((peak.value / 17000) * 100)) : 84;
  const diffPct = getDifficultyScore(trip.difficulty);
  const hygienePct = 98;
  const net = getAverageNetwork(trustData?.networkMeter);

  return (
    <section
      id="sec-quick-facts"
      ref={stripRef}
      className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl sm:p-8"
    >
      {/* Subtle 10% sage & champagne radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 h-60 w-60 rounded-full bg-[#1F1736]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-20 h-60 w-60 rounded-full bg-[#F59E0B]/12 blur-3xl"
      />

      <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionTitle
          eyebrow="At-A-Glance Telemetry"
          lead="Trip"
          accent="Pulse"
          subtitle="Four live metrics — tap below for full logistics."
        />

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenLogistics}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#FFFBF2] shadow-lg transition-colors hover:from-[#E11D74] hover:to-[#FACC15] sm:self-auto"
        >
          <span>See All 12 Logistics</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.button>
      </div>

      {/* 4 Animated SVG Gauges */}
      <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {/* 1. Peak Altitude */}
        <div className="flex flex-col items-center rounded-2xl border border-[#14B8A6]/30 bg-[#140E24]/60 p-4 text-center backdrop-blur-md">
          <CircularSvgRing
            percent={peakPct}
            color="#14B8A6"
            glowId={`glow-peak-${trip.id}`}
            inView={inView}
          >
            <Mountain className="mb-0.5 h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
            <span className="font-display text-lg font-extrabold text-[#FFFBF2]">
              <AnimatedNumberCounter value={peak.value} />
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase">
              {peak.unit}
            </span>
          </CircularSvgRing>
          <p className="mt-2.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
            {peak.isAltitude ? 'Peak Altitude' : 'Circuit Span'}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#14B8A6]">{trip.duration}</p>
        </div>

        {/* 2. Difficulty Level */}
        <div className="flex flex-col items-center rounded-2xl border border-[#E11D74]/30 bg-[#140E24]/60 p-4 text-center backdrop-blur-md">
          <CircularSvgRing
            percent={diffPct}
            color="#E11D74"
            glowId={`glow-diff-${trip.id}`}
            inView={inView}
          >
            <Activity className="mb-0.5 h-4 w-4 text-[#E11D74]" aria-hidden="true" />
            <span className="font-display text-lg font-extrabold text-[#FFFBF2]">
              <AnimatedNumberCounter value={diffPct} suffix="%" />
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase">
              Pace
            </span>
          </CircularSvgRing>
          <p className="mt-2.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
            Difficulty Level
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#E11D74]">{trip.difficulty}</p>
        </div>

        {/* 3. Hygiene & Safety */}
        <div className="flex flex-col items-center rounded-2xl border border-[#10B981]/30 bg-[#140E24]/60 p-4 text-center backdrop-blur-md">
          <CircularSvgRing
            percent={hygienePct}
            color="#10B981"
            glowId={`glow-hygiene-${trip.id}`}
            inView={inView}
          >
            <ShieldCheck className="mb-0.5 h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <span className="font-display text-lg font-extrabold text-[#FFFBF2]">
              <AnimatedNumberCounter value={hygienePct} suffix="%" />
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#D8D0E8] uppercase">
              Audit
            </span>
          </CircularSvgRing>
          <p className="mt-2.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
            Hygiene &amp; Safety
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#10B981]">Verified Stays</p>
        </div>

        {/* 4. Network Honesty Animated Bars */}
        <div className="flex flex-col items-center rounded-2xl border border-[#F59E0B]/30 bg-[#140E24]/60 p-4 text-center backdrop-blur-md">
          <div className="flex h-28 w-28 flex-col items-center justify-center">
            <Wifi className="mb-2 h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            <div className="flex h-12 items-end gap-1.5" aria-label={`Network bars: ${net.bars} of 4`}>
              {[1, 2, 3, 4].map((bar) => {
                const active = bar <= net.bars;
                const heightPct = bar * 25;
                return (
                  <motion.span
                    key={bar}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: inView ? 1 : 0 }}
                    transition={{ duration: 0.55, delay: bar * 0.12 }}
                    style={{ height: `${heightPct}%`, originY: 1 }}
                    className={`w-3.5 rounded-t-md ${
                      active
                        ? 'bg-gradient-to-t from-[#F59E0B] to-[#FACC15] shadow-[0_0_8px_rgba(245,158,11,0.45)]'
                        : 'bg-[#FFFBF2]/12'
                    }`}
                  />
                );
              })}
            </div>
            <span className="mt-2 font-display text-xs font-extrabold text-[#FACC15]">
              <AnimatedNumberCounter value={net.pct} suffix="%" />
            </span>
          </div>
          <p className="mt-2.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
            Network Honesty
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F59E0B]">{net.label}</p>
        </div>
      </div>
    </section>
  );
}
