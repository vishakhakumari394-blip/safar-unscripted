import React, { useState } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

const MARQUEE_ITEMS = [
  { id: 'spiti', label: 'SPITI' },
  { id: 'sar-pass-trek', label: 'SAR PASS' },
  { id: 'sikkim', label: 'SIKKIM' },
  { id: 'rajasthan', label: 'RAJASTHAN' },
  { id: 'manali', label: 'MANALI' },
  { id: 'chandrataal-lake', label: 'CHANDRATAAL' },
  { id: 'panch-kedar-darshan', label: 'PANCH KEDAR' },
  { id: '12-jyotirlinga', label: '12 JYOTIRLINGA' },
  { id: 'abc-trek', label: 'ABC TREK' },
];

export default function DestinationMarquee({ onSelectTrip }) {
  const [isHovered, setIsHovered] = useState(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [-4, 4]);

  const renderTrackItems = (prefix) =>
    MARQUEE_ITEMS.map((item, idx) => {
      const isOutlined = idx % 2 === 1;
      return (
        <React.Fragment key={`${prefix}-${item.id}`}>
          <button
            type="button"
            onClick={() => onSelectTrip?.(item.id)}
            className={`group font-display cursor-pointer px-3 text-2xl font-extrabold tracking-tight transition-all duration-300 hover:scale-105 sm:px-5 sm:text-4xl md:text-5xl ${
              isOutlined
                ? 'text-stroke-gold hover:text-[#FACC15]'
                : 'text-[#FFFBF2] hover:text-[#FACC15]'
            }`}
          >
            {item.label}
          </button>
          <span
            aria-hidden="true"
            className="text-xl font-bold text-[#F59E0B] select-none sm:text-2xl"
          >
            •
          </span>
        </React.Fragment>
      );
    });

  return (
    <section
      aria-label="Nine Destinations Marquee"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="marquee-wrapper relative overflow-hidden border-y border-[#FFFBF2]/15 bg-[#140E24] py-5 select-none sm:py-7"
    >
      {/* Subtle Violet & Blush sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1F1736]/60 via-transparent to-[#F59E0B]/15"
      />

      <motion.div
        style={{ skewX }}
        className="relative z-10 flex items-center"
      >
        <div
          className="marquee-track flex items-center"
          style={{
            animationDuration: isHovered ? '16s' : '32s',
          }}
        >
          <div className="flex shrink-0 items-center">{renderTrackItems('a')}</div>
          <div className="flex shrink-0 items-center">{renderTrackItems('b')}</div>
        </div>
      </motion.div>
    </section>
  );
}
