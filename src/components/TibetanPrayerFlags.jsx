import { motion } from 'framer-motion';

const PRAYER_FLAG_TRIP_IDS = new Set([
  'spiti',
  'chandrataal-lake',
  'sikkim',
  'sar-pass-trek',
  'abc-trek',
]);

// Vibrant Tibetan Prayer Flag jewel-tone colors
const FLAG_COLORS = [
  { fill: '#14B8A6', stroke: '#FFFBF2' },
  { fill: '#FFFBF2', stroke: '#E11D74' },
  { fill: '#E11D48', stroke: '#FACC15' },
  { fill: '#10B981', stroke: '#FFFBF2' },
  { fill: '#F59E0B', stroke: '#140E24' },
];

export default function TibetanPrayerFlags({ tripId }) {
  if (!PRAYER_FLAG_TRIP_IDS.has(tripId)) return null;

  const flags = Array.from({ length: 20 }, (_, i) => ({
    index: i,
    palette: FLAG_COLORS[i % FLAG_COLORS.length],
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden select-none"
    >
      {/* Draped Catenary String Cord */}
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="h-7 w-full drop-shadow-sm"
      >
        <path
          d="M0,4 Q300,26 600,10 T1200,6"
          fill="none"
          stroke="rgba(255, 251, 242, 0.72)"
          strokeWidth="2"
        />
      </svg>

      {/* Swaying Himalayan Heritage Flags */}
      <div className="-mt-4 flex w-full items-start justify-between px-2 sm:px-6">
        {flags.map(({ index, palette }) => {
          const progress = index / (flags.length - 1);
          const sagOffset = Math.sin(progress * Math.PI) * 10;

          return (
            <motion.div
              key={index}
              style={{
                marginTop: `${sagOffset}px`,
                transformOrigin: 'top center',
              }}
              animate={{
                rotate: [-4, 6, -3, 5, -4],
                skewX: [-3, 5, -2, 4, -3],
                scaleY: [1, 0.96, 1.02, 0.97, 1],
              }}
              transition={{
                duration: 3.4 + (index % 4) * 0.45,
                delay: (index % 5) * 0.22,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative h-8 w-5 shrink-0 rounded-b-[2px] shadow-md sm:h-10 sm:w-7"
            >
              <svg viewBox="0 0 28 38" className="h-full w-full overflow-visible">
                <polygon
                  points="1,0 27,0 25,36 14,32 3,36"
                  fill={palette.fill}
                  fillOpacity="0.94"
                  stroke="rgba(255, 251, 242, 0.45)"
                  strokeWidth="0.8"
                />
                <circle
                  cx="14"
                  cy="14"
                  r="5.5"
                  fill="none"
                  stroke={palette.stroke}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
                <line
                  x1="6"
                  y1="23"
                  x2="22"
                  y2="23"
                  stroke={palette.stroke}
                  strokeWidth="0.9"
                  strokeOpacity="0.65"
                />
                <line
                  x1="8"
                  y1="26.5"
                  x2="20"
                  y2="26.5"
                  stroke={palette.stroke}
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
              </svg>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
