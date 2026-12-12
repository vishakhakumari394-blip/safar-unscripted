import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Mountain } from 'lucide-react';

export default function ScrollTrailBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const iconLeft = useTransform(smoothProgress, [0, 1], ['2%', '97%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1.5 bg-[#140E24]/50"
    >
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#E11D74] via-[#F59E0B] via-[#14B8A6] to-[#10B981] shadow-[0_0_12px_rgba(245,158,11,0.55)]"
      />
      <motion.div
        style={{ left: iconLeft }}
        className="absolute -top-0.5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#FACC15]/80 bg-[#1F1736] text-[#F59E0B] shadow-md"
      >
        <Mountain className="h-3 w-3" />
      </motion.div>
    </div>
  );
}
