import { motion, useReducedMotion } from 'framer-motion';
import SafeImage from './SafeImage';

export default function MiniCreatureCompanion({
  tripId,
  tripTitle,
  tabConfig,
  variant = 'banner', // 'rail' | 'banner'
  onAskGuide,
}) {
  const prefersReducedMotion = useReducedMotion();
  const charSrc = `/characters/${tripId || 'sar-pass-trek'}.png`;
  const promptText = tabConfig?.getPrompt ? tabConfig.getPrompt(tripTitle) : `Tell me about ${tripTitle}`;

  const handleClick = (e) => {
    e.stopPropagation();
    onAskGuide?.(promptText, tripId);
  };

  if (variant === 'rail') {
    return (
      <motion.span
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e);
          }
        }}
        animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.12, rotateY: 12 }}
        whileTap={{ scale: 0.94 }}
        title={`Ask ${tabConfig.creatureName}: "${tabConfig.buttonLabel}"`}
        aria-label={`Ask AI guide about ${tabConfig.label}`}
        className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-white/30 bg-[#140E24]/85 shadow-[0_8px_16px_rgba(20,14,36,0.65)] backdrop-blur-md"
        style={{ transformStyle: 'preserve-3d', transform: 'translateZ(24px)' }}
      >
        <SafeImage
          src={charSrc}
          fallbackSrc="/characters/sar-pass-trek.png"
          alt={tabConfig.creatureName}
          width="40"
          height="40"
          className="h-8 w-8 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
        />
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/30 bg-[#1F1736] text-[10px] shadow-md"
        >
          {tabConfig.emoji}
        </span>
      </motion.span>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2, rotateX: 4, rotateY: -4 }}
      whileTap={{ scale: 0.96 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-white/25 bg-black/35 py-1.5 pr-3.5 pl-2 text-left shadow-xl backdrop-blur-md transition-colors hover:border-[#F59E0B]/60"
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#1F1736] to-[#140E24] shadow-inner"
      >
        <SafeImage
          src={charSrc}
          fallbackSrc="/characters/sar-pass-trek.png"
          alt={`${tabConfig.creatureName} companion`}
          width="44"
          height="44"
          className="h-9 w-9 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
        />
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#1F1736] text-[10px] ring-1 ring-white/25"
        >
          {tabConfig.emoji}
        </span>
      </motion.div>

      <div className="min-w-0">
        <span className="block text-[10px] font-extrabold tracking-wider text-[#FACC15] uppercase">
          {tabConfig.creatureName} • Ask AI
        </span>
        <span className="block truncate text-xs font-bold text-[#FFFBF2] group-hover:text-[#FACC15]">
          {tabConfig.buttonLabel}
        </span>
      </div>
    </motion.button>
  );
}
