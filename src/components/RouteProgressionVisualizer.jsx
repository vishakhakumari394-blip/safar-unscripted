import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, MapPin, Mountain, Navigation, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { BackpackerAvatar3D } from './TrekkerAvatar3D';

const STARS = [
  { cx: 65, cy: 26, r: 1.4, delay: 0 },
  { cx: 140, cy: 18, r: 1.8, delay: 0.4 },
  { cx: 245, cy: 32, r: 1.2, delay: 0.8 },
  { cx: 350, cy: 16, r: 1.6, delay: 1.1 },
  { cx: 470, cy: 28, r: 1.4, delay: 0.3 },
  { cx: 585, cy: 20, r: 1.9, delay: 0.9 },
  { cx: 680, cy: 36, r: 1.3, delay: 0.5 },
];

export default function RouteProgressionVisualizer({ progression }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const stops = progression?.stops || [];

  useEffect(() => {
    setSelectedIndex(0);
    setBurstKey(0);
  }, [progression?.title]);

  if (stops.length === 0) return null;

  const activeStop = stops[selectedIndex] || stops[0];
  const isCircuit = progression.type === 'circuit';

  const svgWidth = 720;
  const svgHeight = 250;
  const padX = 56;
  const padTop = 64;
  const padBottom = 44;
  const usableW = svgWidth - padX * 2;
  const usableH = svgHeight - padTop - padBottom;

  const altitudes = isCircuit ? [] : stops.map((s) => s.altitudeFt);
  const minAlt = isCircuit ? 0 : Math.min(...altitudes);
  const maxAlt = isCircuit ? 100 : Math.max(...altitudes);
  const altSpan = isCircuit ? 100 : Math.max(1000, maxAlt - minAlt);

  const points = stops.map((stop, idx) => {
    const x = stops.length === 1 ? svgWidth / 2 : padX + (idx / (stops.length - 1)) * usableW;
    let y;
    if (isCircuit) {
      const wave = Math.sin((idx / Math.max(1, stops.length - 1)) * Math.PI);
      y = padTop + usableH * (0.72 - wave * 0.42);
    } else {
      const norm = (stop.altitudeFt - minAlt) / altSpan;
      y = padTop + usableH - norm * usableH;
    }
    return {
      x,
      y,
      leftPct: (x / svgWidth) * 100,
      topPct: (y / svgHeight) * 100,
      stop,
      idx,
    };
  });

  const fullPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const activePoints = points.slice(0, selectedIndex + 1);
  const activePath =
    activePoints.length > 1
      ? activePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
      : `M ${points[0].x} ${points[0].y} L ${points[0].x + 0.1} ${points[0].y}`;

  const activePoint = points[selectedIndex] || points[0];

  const handleSelectStop = (idx) => {
    setSelectedIndex(idx);
    setBurstKey((k) => k + 1);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl sm:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#140E24]/60 px-3 py-1 text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase">
            {isCircuit ? (
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {isCircuit ? 'Interactive Circuit Ridge' : 'Interactive Elevation Trail'}
          </span>
          <div className="mt-2">
            <SectionTitle
              lead={isCircuit ? 'Circuit' : 'Mountain'}
              accent={isCircuit ? 'Expedition' : 'Elevation'}
              className="text-xl sm:text-2xl"
            />
          </div>
          <p className="mt-1 text-xs text-[#D8D0E8]">
            Tap any waypoint below to animate the ridge progression.
          </p>
        </div>

        <span className="rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-3 py-1 text-xs font-bold text-[#FFFBF2]">
          {isCircuit
            ? `${stops.length} Route Milestones`
            : `Peak: ${maxAlt.toLocaleString('en-IN')} ft`}
        </span>
      </div>

      {/* Living Editorial Forest & Champagne Mountain Ridge Stage */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24] shadow-inner">
        <div className="relative w-full" style={{ aspectRatio: '720 / 250', minHeight: '220px' }}>
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={progression.title}
          >
            <defs>
              {/* Pine Charcoal to Champagne Twilight Gradient */}
              <linearGradient id="editorialRidgeSky" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#140E24" />
                <stop offset="55%" stopColor="#1B1333" />
                <stop offset="100%" stopColor="#1F1736" />
              </linearGradient>

              <radialGradient id="champagneHorizonGlow" cx="80%" cy="72%" r="45%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.42" />
                <stop offset="50%" stopColor="#E11D74" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
              </radialGradient>

              <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width={svgWidth} height={svgHeight} fill="url(#editorialRidgeSky)" />
            <rect width={svgWidth} height={svgHeight} fill="url(#champagneHorizonGlow)" />

            {/* Twinkling Stars */}
            {STARS.map((st, idx) => (
              <motion.circle
                key={idx}
                cx={st.cx}
                cy={st.cy}
                r={st.r}
                fill={idx % 2 === 0 ? '#FFFBF2' : '#FACC15'}
                animate={{ opacity: [0.3, 0.98, 0.35], scale: [0.85, 1.25, 0.85] }}
                transition={{ duration: 2.8, delay: st.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}

            {/* Drifting Soft Mist Clouds */}
            <motion.g
              animate={{ x: [-18, 28, -18] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              opacity="0.14"
            >
              <ellipse cx="190" cy="68" rx="58" ry="13" fill="#14B8A6" />
              <ellipse cx="220" cy="64" rx="34" ry="11" fill="#FFFBF2" />
              <ellipse cx="520" cy="54" rx="68" ry="14" fill="#E11D74" />
              <ellipse cx="555" cy="50" rx="38" ry="11" fill="#F59E0B" />
            </motion.g>

            {/* Distant Ridge Silhouettes */}
            <path
              d="M0,250 L0,168 L95,112 L185,152 L285,84 L385,142 L485,68 L595,134 L670,96 L720,128 L720,250 Z"
              fill="#261B44"
              fillOpacity="0.86"
            />
            <path
              d="M0,250 L0,192 L125,144 L230,180 L340,126 L440,176 L555,116 L655,168 L720,148 L720,250 Z"
              fill="#19112E"
              fillOpacity="0.92"
            />

            {/* Foreground Pine Silhouettes */}
            <path
              d="M18,250 L26,216 L34,250 M42,250 L52,208 L62,250 M72,250 L80,222 L88,250 M632,250 L642,212 L652,250 M662,250 L674,202 L686,250 M692,250 L702,220 L712,250"
              fill="#140E24"
              opacity="0.95"
            />

            {/* Full Faint Trail Reference */}
            <path
              d={fullPath}
              fill="none"
              stroke="rgba(255, 251, 242, 0.22)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />

            {/* Glowing Animated Teal-to-Gold Trail Path */}
            <motion.path
              key={`trail-${selectedIndex}`}
              d={activePath}
              fill="none"
              stroke="#14B8A6"
              strokeWidth="3.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
              filter="url(#trailGlow)"
              initial={{ pathLength: 0.25 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            />

            {/* Clickable Waypoint Nodes */}
            {points.map(({ x, y, stop, idx }) => {
              const active = idx === selectedIndex;
              const visited = idx <= selectedIndex;
              return (
                <g
                  key={stop.name}
                  onClick={() => handleSelectStop(idx)}
                  className="cursor-pointer"
                >
                  {active && (
                    <motion.circle
                      key={`pulse-${burstKey}`}
                      cx={x}
                      cy={y}
                      r={18}
                      fill="#E11D74"
                      initial={{ opacity: 0.75, scale: 0.6 }}
                      animate={{ opacity: 0, scale: 2.1 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={active ? 8.5 : 6}
                    fill={active ? '#F59E0B' : visited ? '#10B981' : '#1F1736'}
                    stroke="#FFFBF2"
                    strokeWidth={active ? 3 : 2}
                  />
                  <text
                    x={x}
                    y={svgHeight - 12}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight={active ? '800' : '600'}
                    fill={active ? '#FACC15' : '#FFFBF2'}
                  >
                    {stop.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Gliding 3D Backpacker Avatar */}
          <motion.div
            animate={{
              left: `${activePoint.leftPct}%`,
              top: `${activePoint.topPct}%`,
            }}
            transition={{ type: 'spring', stiffness: 105, damping: 16 }}
            style={{ transform: 'translate(-50%, -86%)' }}
            className="pointer-events-none absolute z-20"
          >
            <AnimatePresence>
              {burstKey > 0 && (
                <motion.div
                  key={burstKey}
                  initial={{ opacity: 1, scale: 0.4 }}
                  animate={{ opacity: 0, scale: 1.6 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#F59E0B]"
                >
                  <Sparkles className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BackpackerAvatar3D className="h-12 w-10 sm:h-16 sm:w-14" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Clickable Stop Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {stops.map((stop, idx) => {
          const active = idx === selectedIndex;
          return (
            <motion.button
              key={stop.name}
              type="button"
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -2 }}
              onClick={() => handleSelectStop(idx)}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                active
                  ? 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] font-bold text-[#FFFBF2] shadow-md'
                  : 'border-[#FFFBF2]/15 bg-[#140E24]/60 font-medium text-[#D8D0E8] hover:border-[#F59E0B]/50 hover:text-[#FFFBF2]'
              }`}
            >
              <span>{stop.name}</span>{' '}
              <span className={active ? 'text-[#140E24]' : 'text-[#F59E0B]'}>
                ({isCircuit ? stop.code : `${stop.altitudeFt.toLocaleString('en-IN')} ft`})
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* 3D Flip Info Card */}
      <div className="mt-4" style={{ perspective: '1000px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStop.name}
            initial={{ opacity: 0, rotateX: -28, y: 10 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: 28, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/75 p-4 shadow-lg backdrop-blur-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-sm">
                  {isCircuit ? (
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#1F1736]/75 px-2 py-0.5 text-[11px] font-bold text-[#F59E0B]">
                      {activeStop.day}
                    </span>
                    <h4 className="font-display text-base font-extrabold text-[#FFFBF2]">
                      {activeStop.name}
                    </h4>
                  </div>
                  <p className="mt-1 text-xs text-[#D8D0E8]">
                    <strong className="text-[#FFFBF2]">Tip:</strong> {activeStop.note}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[#F59E0B]/35 bg-[#140E24] px-3 py-1 text-xs font-extrabold text-[#F59E0B]">
                {isCircuit
                  ? activeStop.code
                  : `${activeStop.altitudeFt.toLocaleString('en-IN')} ft`}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
