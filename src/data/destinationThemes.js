/**
 * Per-destination heritage background gradients, glowing orbs, and SVG region patterns
 * strictly for our 9 curated destinations.
 */

export const DESTINATION_THEMES = {
  rajasthan: {
    bgGradient: 'bg-gradient-to-br from-[#5B0E35] via-[#9D174D] to-[#B45309]',
    pattern: 'mandala',
    orb1: '#E11D74',
    orb2: '#F59E0B',
    accent: '#FACC15',
  },
  manali: {
    bgGradient: 'bg-gradient-to-br from-[#064E3B] via-[#0F5132] to-[#1E3A2F]',
    pattern: 'weave',
    orb1: '#10B981',
    orb2: '#14B8A6',
    accent: '#34D399',
  },
  spiti: {
    bgGradient: 'bg-gradient-to-br from-[#450A14] via-[#7F1D1D] to-[#92400E]',
    pattern: 'weave',
    orb1: '#E11D48',
    orb2: '#F59E0B',
    accent: '#FBBF24',
  },
  'chandrataal-lake': {
    bgGradient: 'bg-gradient-to-br from-[#083344] via-[#0E7490] to-[#115E59]',
    pattern: 'contour',
    orb1: '#14B8A6',
    orb2: '#38BDF8',
    accent: '#5EEAD4',
  },
  sikkim: {
    bgGradient: 'bg-gradient-to-br from-[#064E3B] via-[#115E59] to-[#701A75]',
    pattern: 'weave',
    orb1: '#10B981',
    orb2: '#E11D74',
    accent: '#F9A8D4',
  },
  'sar-pass-trek': {
    bgGradient: 'bg-gradient-to-br from-[#0C4A6E] via-[#0F766E] to-[#1E3A5F]',
    pattern: 'contour',
    orb1: '#14B8A6',
    orb2: '#38BDF8',
    accent: '#67E8F9',
  },
  'abc-trek': {
    bgGradient: 'bg-gradient-to-br from-[#4C0519] via-[#881337] to-[#9A3412]',
    pattern: 'contour',
    orb1: '#E11D48',
    orb2: '#F59E0B',
    accent: '#FDA4AF',
  },
  'panch-kedar-darshan': {
    bgGradient: 'bg-gradient-to-br from-[#431407] via-[#9A3412] to-[#B45309]',
    pattern: 'mandala',
    orb1: '#F59E0B',
    orb2: '#FACC15',
    accent: '#FDE047',
  },
  '12-jyotirlinga': {
    bgGradient: 'bg-gradient-to-br from-[#450A0A] via-[#7C2D12] to-[#A16207]',
    pattern: 'mandala',
    orb1: '#E11D48',
    orb2: '#FACC15',
    accent: '#FACC15',
  },
};

export function getDestinationTheme(tripId) {
  return (
    DESTINATION_THEMES[tripId] || {
      bgGradient: 'bg-gradient-to-br from-[#0C4A6E] via-[#0F766E] to-[#1E3A5F]',
      pattern: 'contour',
      orb1: '#14B8A6',
      orb2: '#F59E0B',
      accent: '#FACC15',
    }
  );
}
