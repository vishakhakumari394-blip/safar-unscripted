import { useId } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export default function EditorialStampBadge({ className = '' }) {
  const pathId = useId();

  return (
    <div
      aria-label="Safar Unscripted — Beyond Destination Into Life stamp"
      className={`relative flex h-28 w-28 items-center justify-center select-none sm:h-32 sm:w-32 ${className}`}
    >
      <motion.svg
        viewBox="0 0 140 140"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="h-full w-full"
      >
        <defs>
          <path
            id={pathId}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="rgba(31, 23, 54, 0.78)"
          stroke="#F59E0B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="70"
          cy="70"
          r="34"
          fill="none"
          stroke="#14B8A6"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <text
          fill="#FFFBF2"
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="2.45"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            • SAFAR UNSCRIPTED • BEYOND DESTINATION INTO LIFE
          </textPath>
        </text>
      </motion.svg>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FACC15]/55 bg-gradient-to-br from-[#F59E0B] to-[#E11D74] shadow-lg">
          <Compass className="h-5 w-5 text-[#FFFBF2]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
