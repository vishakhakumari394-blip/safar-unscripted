import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Backpack,
  ChevronDown,
  Compass,
  Map,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { OPTION_DECK_TABS } from '../data/optionDeckConfig';
import MiniCreatureCompanion from './MiniCreatureCompanion';

const TAB_ICONS = {
  'sec-overview': Compass,
  'sec-quick-facts': Activity,
  'sec-route-itinerary': Map,
  'sec-transparency': ShieldCheck,
  'sec-gear-packing': Backpack,
  'sec-readiness': Users,
};

function OptionCard3D({
  tab,
  index,
  isActive,
  tripId,
  tripTitle,
  onSelect,
  onAskGuide,
  isMobile = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const Icon = TAB_ICONS[tab.id] || Compass;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Math.round(-py * 12 * 10) / 10,
      rotateY: Math.round(px * 14 * 10) / 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const activeGradient =
    'bg-gradient-to-r from-[#E11D74] via-[#F59E0B] to-[#10B981] text-[#FFFBF2] border-white/40';
  const idleGlass =
    'border-white/20 bg-black/30 text-[#FFFBF2]/90 hover:border-[#14B8A6]/60 hover:bg-black/40';

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, rotateX: -26, y: 20, scale: 0.94 }
      }
      animate={{
        opacity: 1,
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        y: 0,
        scale: isActive && !isMobile ? 1.03 : 1,
        z: isActive && !prefersReducedMotion ? 18 : 0,
      }}
      transition={{
        opacity: { duration: 0.35, delay: Math.min(index * 0.055, 0.32) },
        rotateX: { type: 'spring', stiffness: 260, damping: 22 },
        rotateY: { type: 'spring', stiffness: 260, damping: 22 },
        scale: { type: 'spring', stiffness: 300, damping: 24 },
        y: { duration: 0.42, delay: Math.min(index * 0.055, 0.32), ease: [0.22, 1, 0.36, 1] },
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        boxShadow: isActive
          ? '0 18px 34px -10px rgba(225, 29, 116, 0.48), 0 8px 20px -6px rgba(16, 185, 129, 0.3)'
          : '0 8px 18px -8px rgba(0, 0, 0, 0.45)',
      }}
      className="relative rounded-2xl will-change-transform"
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isMobile ? isActive : undefined}
        aria-current={!isMobile && isActive ? 'true' : undefined}
        onClick={() => onSelect(tab.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(tab.id);
          }
        }}
        className={`relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border px-3.5 py-3 text-left backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
          isActive ? activeGradient : idleGlass
        }`}
      >
        {/* Subtle emerald/teal diamond-lattice accent texture */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 20%, rgba(20, 184, 166, 0.45), transparent 55%)',
          }}
        />

        <div className="relative z-10 flex min-w-0 items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-bold shadow-inner ${
              isActive
                ? 'border-white/35 bg-[#140E24]/30 text-[#FFFBF2]'
                : 'border-white/15 bg-[#140E24]/70 text-[#FACC15]'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p className="font-display truncate text-xs font-extrabold tracking-wide uppercase sm:text-[13px]">
              {tab.label}
            </p>
            <p
              className={`truncate text-[11px] font-medium ${
                isActive ? 'text-[#FFFBF2]/90' : 'text-[#D8D0E8]/75'
              }`}
            >
              {tab.shortHint}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {isActive && (
            <MiniCreatureCompanion
              tripId={tripId}
              tripTitle={tripTitle}
              tabConfig={tab}
              variant="rail"
              onAskGuide={onAskGuide}
            />
          )}
          {isMobile && (
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isActive ? 'rotate-180 text-[#FFFBF2]' : 'text-[#D8D0E8]'
              }`}
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function DesktopVertical3DRail({
  activeTab,
  onSelectTab,
  tripId,
  tripTitle,
  onAskGuide,
}) {
  return (
    <nav
      aria-label="Destination explorer sections"
      className="perspective-1400 hidden lg:block"
    >
      <div className="rounded-3xl border border-white/20 bg-black/25 p-3 shadow-2xl backdrop-blur-md">
        <div className="mb-2.5 flex items-center justify-between px-2 pt-1">
          <span className="text-[10px] font-extrabold tracking-widest text-[#14B8A6] uppercase">
            3D Explorer Deck
          </span>
          <span className="rounded-full border border-white/15 bg-[#140E24]/70 px-2 py-0.5 text-[10px] font-bold text-[#FACC15]">
            6 Views
          </span>
        </div>

        <div className="preserve-3d flex flex-col gap-2.5">
          {OPTION_DECK_TABS.map((tab, index) => (
            <OptionCard3D
              key={`${tripId}-${tab.id}`}
              tab={tab}
              index={index}
              isActive={activeTab === tab.id}
              tripId={tripId}
              tripTitle={tripTitle}
              onSelect={onSelectTab}
              onAskGuide={onAskGuide}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}

export function MobileVertical3DAccordion({
  activeTab,
  onSelectTab,
  tripId,
  tripTitle,
  onAskGuide,
  renderPanel,
}) {
  const prefersReducedMotion = useReducedMotion();

  const handleToggle = (tabId) => {
    onSelectTab(activeTab === tabId ? null : tabId);
  };

  return (
    <div className="perspective-1000 space-y-3 lg:hidden" role="region" aria-label="Destination sections accordion">
      {OPTION_DECK_TABS.map((tab, index) => {
        const isOpen = activeTab === tab.id;
        return (
          <div key={`${tripId}-mobile-${tab.id}`} className="space-y-2.5">
            <OptionCard3D
              tab={tab}
              index={index}
              isActive={isOpen}
              tripId={tripId}
              tripTitle={tripTitle}
              onSelect={handleToggle}
              onAskGuide={onAskGuide}
              isMobile
            />

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key={`panel-${tab.id}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -12, y: -8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, rotateX: -8, y: -6, scale: 0.98 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="space-y-3"
                >
                  <div className="flex justify-end">
                    <MiniCreatureCompanion
                      tripId={tripId}
                      tripTitle={tripTitle}
                      tabConfig={tab}
                      variant="banner"
                      onAskGuide={onAskGuide}
                    />
                  </div>
                  {renderPanel(tab.id)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
