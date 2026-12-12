import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import SafeImage from './SafeImage';

const CHARACTER_CONFIG = {
  rajasthan: {
    image: '/characters/rajasthan.png',
    alt: 'Rajasthani Ghoomar folk dancer',
    greeting: 'Khamma Ghani!',
    badgeStyle: 'bg-gradient-to-r from-[#E11D74] to-[#F59E0B] text-[#FFFBF2] border border-[#FACC15]/50 shadow-[#E11D74]/30',
    effect: 'music-notes',
    idleMotion: {
      y: [0, -5, 0],
      rotate: [-3, 3, -3],
      scaleX: [1, 1.03, 0.98, 1.02, 1],
      duration: 2.6,
    },
  },
  manali: {
    image: '/characters/manali.png',
    alt: 'Himachali local enjoying hot Siddu',
    greeting: 'Juley Manali!',
    badgeStyle: 'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24] font-extrabold border border-[#FACC15]/45 shadow-[#14B8A6]/30',
    effect: 'steam-mid',
    idleMotion: {
      y: [0, -4, 0],
      rotate: [-1.5, 1.5, -1.5],
      duration: 2.3,
    },
  },
  spiti: {
    image: '/characters/spiti.png',
    alt: 'Spitian monk spinning golden prayer wheel',
    greeting: 'Julley Spiti!',
    badgeStyle: 'bg-gradient-to-r from-[#14B8A6] via-[#F59E0B] to-[#E11D48] text-[#FFFBF2] border border-[#FFFBF2]/35 shadow-[#14B8A6]/30',
    effect: 'snow-sparkles',
    idleMotion: {
      y: [0, -4, 0],
      rotate: [-2, 2, -2],
      duration: 2.8,
    },
  },
  'chandrataal-lake': {
    image: '/characters/chandrataal-lake.png',
    alt: 'Traveler by campfire sipping butter tea',
    greeting: 'Warm Campfire!',
    badgeStyle: 'bg-[#1F1736] text-[#14B8A6] border border-[#14B8A6]/50 shadow-[#14B8A6]/25',
    effect: 'campfire-steam',
    idleMotion: {
      y: [0, -3, 0],
      scale: [1, 1.015, 1],
      duration: 2.7,
    },
  },
  sikkim: {
    image: '/characters/sikkim.png',
    alt: 'Sikkimese folk dancer in Bakhu dress',
    greeting: 'Tashi Delek!',
    badgeStyle: 'bg-gradient-to-r from-[#E11D48] to-[#F59E0B] text-[#FFFBF2] border border-[#FACC15]/45 shadow-[#E11D48]/30',
    effect: 'petals',
    idleMotion: {
      y: [0, -8, 0],
      rotate: [-3.2, 3.2, -3.2],
      duration: 1.85,
    },
  },
  'sar-pass-trek': {
    image: '/characters/sar-pass-trek.png',
    alt: 'Student trekker eating hot Masala Maggi',
    greeting: 'Hot Maggi!',
    badgeStyle: 'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24] font-extrabold border border-[#FACC15]/50 shadow-[#10B981]/30',
    effect: 'steam-maggi',
    idleMotion: {
      y: [0, -3.5, 0],
      rotate: [-1.4, 1.4, -1.4],
      duration: 2.4,
    },
  },
  'abc-trek': {
    image: '/characters/abc-trek.png',
    alt: 'Himalayan Sherpa trekker waving with hot tea',
    greeting: 'Namaste!',
    badgeStyle: 'bg-gradient-to-r from-[#10B981] via-[#14B8A6] to-[#F59E0B] text-[#140E24] font-extrabold border border-[#FFFBF2]/40 shadow-[#10B981]/30',
    effect: 'steam-cup',
    idleMotion: {
      y: [0, -4, 0],
      rotate: [-1.8, 2, -1.8],
      duration: 2.5,
    },
  },
  'panch-kedar-darshan': {
    image: '/characters/panch-kedar-darshan.png',
    alt: 'Himalayan pilgrim ringing brass temple bell',
    greeting: 'Har Har Mahadev!',
    badgeStyle: 'bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-[#FFFBF2] border border-[#FACC15]/60 shadow-[#F59E0B]/30',
    effect: 'bell-ripples',
    idleMotion: {
      y: [0, -3.5, 0],
      rotate: [-1.6, 1.6, -1.6],
      duration: 2.7,
    },
  },
  '12-jyotirlinga': {
    image: '/characters/12-jyotirlinga.png',
    alt: 'Devotee performing glowing brass diya aarti',
    greeting: 'Shubh Aarti!',
    badgeStyle: 'bg-gradient-to-r from-[#FACC15] to-[#F59E0B] text-[#140E24] font-extrabold border border-[#E11D48]/45 shadow-[#F59E0B]/30',
    effect: 'diya-glow',
    idleMotion: {
      y: [0, -3.5, 0],
      rotate: [-2, 2, -2],
      duration: 2.9,
    },
  },
};

function SteamWisps({ topClass = 'top-[42%] left-[52%]' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex gap-1.5 ${topClass}`}
    >
      {[0, 0.4, 0.8].map((delay, idx) => (
        <motion.span
          key={idx}
          animate={{
            y: [4, -18, -28],
            x: [0, idx % 2 === 0 ? -4 : 4, idx % 2 === 0 ? 3 : -3],
            opacity: [0, 0.85, 0],
            scale: [0.7, 1.15, 0.9],
          }}
          transition={{ duration: 2, delay, repeat: Infinity, ease: 'easeOut' }}
          className="h-5 w-1.5 rounded-full bg-[#FFFBF2]/90 blur-[1.5px]"
        />
      ))}
    </div>
  );
}

function CharacterOverlayEffects({ effect }) {
  if (effect === 'music-notes') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        <motion.span
          animate={{ y: [0, -18, 0], opacity: [0.45, 1, 0.45], rotate: [-10, 12, -10] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 left-2 text-lg font-extrabold text-[#FACC15] drop-shadow"
        >
          ♪
        </motion.span>
        <motion.span
          animate={{ y: [0, -22, 0], opacity: [0.45, 1, 0.45], rotate: [12, -10, 12] }}
          transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-3 right-3 text-xl font-extrabold text-[#E11D74] drop-shadow"
        >
          ♫
        </motion.span>
      </div>
    );
  }

  if (effect === 'steam-mid') {
    return <SteamWisps topClass="top-[46%] left-[50%]" />;
  }

  if (effect === 'steam-maggi') {
    return <SteamWisps topClass="top-[52%] left-[38%]" />;
  }

  if (effect === 'steam-cup') {
    return <SteamWisps topClass="top-[14%] left-[64%]" />;
  }

  if (effect === 'campfire-steam') {
    return (
      <>
        <SteamWisps topClass="top-[48%] left-[44%]" />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.92, 1.12, 0.95], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-2 bottom-4 z-0 h-14 w-14 rounded-full bg-[#F59E0B]/45 blur-lg"
        />
      </>
    );
  }

  if (effect === 'snow-sparkles') {
    const confettiColors = ['bg-[#14B8A6]', 'bg-[#FFFBF2]', 'bg-[#F59E0B]', 'bg-[#E11D48]', 'bg-[#10B981]'];
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {[
          { left: '12%', top: '18%', d: 0 },
          { left: '80%', top: '24%', d: 0.45 },
          { left: '20%', top: '58%', d: 0.9 },
          { left: '76%', top: '52%', d: 1.3 },
        ].map((s, idx) => (
          <motion.span
            key={idx}
            style={{ left: s.left, top: s.top }}
            animate={{ y: [0, 24], rotate: [0, 45], opacity: [0, 0.95, 0] }}
            transition={{ duration: 2.5, delay: s.d, repeat: Infinity, ease: 'easeOut' }}
            className={`absolute h-2 w-2.5 rounded-xs shadow-[0_0_6px_rgba(245,158,11,0.8)] ${confettiColors[idx % confettiColors.length]}`}
          />
        ))}
      </div>
    );
  }

  if (effect === 'petals') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
        {[
          { left: '10%', top: '18%', d: 0 },
          { left: '84%', top: '22%', d: 0.7 },
          { left: '78%', top: '58%', d: 1.3 },
        ].map((p, idx) => (
          <motion.span
            key={idx}
            style={{ left: p.left, top: p.top }}
            animate={{ y: [0, 26], rotate: [0, 65], opacity: [0, 0.95, 0] }}
            transition={{ duration: 2.8, delay: p.d, repeat: Infinity, ease: 'easeOut' }}
            className="absolute h-2.5 w-3.5 rounded-full bg-[#E11D74] shadow-[0_0_6px_rgba(225,29,116,0.7)]"
          />
        ))}
      </div>
    );
  }

  if (effect === 'bell-ripples') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute top-[14%] right-[10%] z-20">
        <motion.span
          animate={{ scale: [0.65, 1.9], opacity: [0.85, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
          className="block h-10 w-10 rounded-full border-2 border-[#FACC15]"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.9, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-10 w-10 rounded-full border border-[#F59E0B]"
        />
      </div>
    );
  }

  if (effect === 'diya-glow') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[32%] left-1/2 z-20 -translate-x-1/2"
      >
        <motion.span
          animate={{ scale: [0.65, 1.9], opacity: [0.85, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          className="block h-11 w-11 rounded-full border-2 border-[#FACC15]"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-11 w-11 rounded-full border border-[#E11D48]"
        />
        <motion.div
          animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.4, 0.72, 0.4] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-[#F59E0B]/45 blur-md"
        />
      </div>
    );
  }

  return null;
}

export default function HeritageCharacterStage({ tripId }) {
  const [minimized, setMinimized] = useState(false);
  const [hopKey, setHopKey] = useState(0);

  const config = CHARACTER_CONFIG[tripId];

  useEffect(() => {
    setMinimized(false);
    setHopKey(0);
  }, [tripId]);

  if (!config) return null;

  return (
    <div className="pointer-events-none fixed bottom-24 right-6 z-40 flex flex-col items-end">
      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="restore"
            type="button"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            onClick={() => setMinimized(false)}
            className={`pointer-events-auto cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-lg ${config.badgeStyle}`}
          >
            {config.greeting}
          </motion.button>
        ) : (
          <motion.div
            key={`stage-${tripId}`}
            initial={{ opacity: 0, y: 26, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="pointer-events-auto relative flex flex-col items-center select-none"
          >
            {/* Unobtrusive Minimize Button */}
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize character"
              className="absolute -top-1 right-0 z-30 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 text-[#FFFBF2] backdrop-blur-xs transition hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Tiny 2-3 Word Floating Greeting Pill */}
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
              className={`z-20 -mb-2 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide shadow-lg ${config.badgeStyle}`}
            >
              {config.greeting}
            </motion.span>

            {/* Existing 3D-Clay Character PNG Animated Directly on Scene */}
            <motion.button
              type="button"
              onClick={() => setHopKey((k) => k + 1)}
              whileHover={{ scale: 1.08, y: -6 }}
              whileTap={{ scale: 0.94, y: -14 }}
              aria-label={`${config.greeting} — ${config.alt}`}
              className="relative cursor-pointer focus:outline-none"
            >
              <motion.div
                key={hopKey}
                initial={hopKey > 0 ? { y: -16, rotate: -5 } : false}
                animate={{
                  y: config.idleMotion.y,
                  rotate: config.idleMotion.rotate || 0,
                  scaleX: config.idleMotion.scaleX || 1,
                  scale: config.idleMotion.scale || 1,
                }}
                transition={{
                  duration: config.idleMotion.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <CharacterOverlayEffects effect={config.effect} />
                <SafeImage
                  src={`/characters/${tripId}.png`}
                  fallbackSrc="/characters/sar-pass-trek.png"
                  alt={config.alt}
                  width="160"
                  height="160"
                  className="relative z-10 h-[160px] w-auto object-contain drop-shadow-[0_14px_20px_rgba(20, 14, 36, 0.45)]"
                />
              </motion.div>
            </motion.button>

            {/* Soft Ground Shadow Oval Directly Under Character */}
            <motion.div
              aria-hidden="true"
              animate={{ scaleX: [0.94, 1.06, 0.94] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="-mt-2.5 h-3.5 w-24 rounded-full bg-[#140E24]/60 blur-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
