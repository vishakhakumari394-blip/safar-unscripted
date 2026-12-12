/**
 * Multi-Vibrant Indian Heritage Jewel-Tone Theme Map
 * Strictly scoped to the 9 curated destinations and 4 catalog categories.
 */

export const CATEGORY_THEMES = {
  all: {
    pillActive:
      'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-lg shadow-[#E11D74]/25 border border-[#FACC15]/40',
    pillIdle:
      'border border-[#FFFBF2]/15 bg-[#1F1736]/75 text-[#D8D0E8] hover:border-[#F59E0B]/55 hover:text-[#FFFBF2]',
    badgeCountActive: 'bg-[#140E24]/30 text-[#FFFBF2]',
    badgeCountIdle: 'bg-[#140E24]/70 text-[#F59E0B]',
    accentHex: '#F59E0B',
  },
  'Himalayan Treks': {
    pillActive:
      'bg-gradient-to-r from-[#10B981] to-[#14B8A6] text-[#140E24] font-extrabold shadow-lg shadow-[#10B981]/25 border border-[#10B981]/50',
    pillIdle:
      'border border-[#10B981]/30 bg-[#1F1736]/75 text-[#D8D0E8] hover:border-[#10B981]/70 hover:text-[#FFFBF2]',
    badgeCountActive: 'bg-[#140E24]/20 text-[#140E24]',
    badgeCountIdle: 'bg-[#140E24]/70 text-[#10B981]',
    cardTag: 'border-[#10B981]/45 bg-[#140E24]/85 text-[#10B981]',
    accentHex: '#10B981',
  },
  'Mountain Escapes': {
    pillActive:
      'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24] font-extrabold shadow-lg shadow-[#14B8A6]/25 border border-[#14B8A6]/50',
    pillIdle:
      'border border-[#14B8A6]/30 bg-[#1F1736]/75 text-[#D8D0E8] hover:border-[#14B8A6]/70 hover:text-[#FFFBF2]',
    badgeCountActive: 'bg-[#140E24]/20 text-[#140E24]',
    badgeCountIdle: 'bg-[#140E24]/70 text-[#14B8A6]',
    cardTag: 'border-[#14B8A6]/45 bg-[#140E24]/85 text-[#14B8A6]',
    accentHex: '#14B8A6',
  },
  'Spiritual & Heritage': {
    pillActive:
      'bg-gradient-to-r from-[#F59E0B] via-[#E11D74] to-[#FACC15] text-[#FFFBF2] shadow-lg shadow-[#E11D74]/25 border border-[#FACC15]/40',
    pillIdle:
      'border border-[#E11D74]/35 bg-[#1F1736]/75 text-[#D8D0E8] hover:border-[#F59E0B]/70 hover:text-[#FFFBF2]',
    badgeCountActive: 'bg-[#140E24]/30 text-[#FFFBF2]',
    badgeCountIdle: 'bg-[#140E24]/70 text-[#FACC15]',
    cardTag: 'border-[#F59E0B]/45 bg-[#140E24]/85 text-[#FACC15]',
    accentHex: '#F59E0B',
  },
};

export const TRIP_HERITAGE_THEMES = {
  // Rajasthan: Rani Pink (#E11D74) + Marigold Gold (#F59E0B)
  rajasthan: {
    name: 'Royal Rani & Marigold',
    primary: '#E11D74',
    secondary: '#F59E0B',
    tertiary: '#FACC15',
    ctaGradient: 'from-[#E11D74] to-[#F59E0B]',
    ctaText: 'text-[#FFFBF2]',
    hoverGlow: 'hover:border-[#E11D74]/70 hover:shadow-[#E11D74]/25',
    badgeClass: 'border-[#E11D74]/45 bg-[#E11D74]/15 text-[#F59E0B]',
    pillClass: 'border-[#E11D74] bg-gradient-to-r from-[#E11D74] to-[#F59E0B] text-[#FFFBF2]',
    glowRgba: 'rgba(225, 29, 116, 0.45)',
    stripGradient: 'linear-gradient(90deg, #E11D74 0%, #F59E0B 50%, #FACC15 100%)',
  },

  // Sacred Circuits: Saffron (#F59E0B) + Turmeric Gold (#FACC15) + Deep Crimson (#E11D48)
  'panch-kedar-darshan': {
    name: 'Sacred Saffron & Crimson',
    primary: '#F59E0B',
    secondary: '#FACC15',
    tertiary: '#E11D48',
    ctaGradient: 'from-[#F59E0B] via-[#E11D48] to-[#FACC15]',
    ctaText: 'text-[#FFFBF2]',
    hoverGlow: 'hover:border-[#F59E0B]/70 hover:shadow-[#F59E0B]/25',
    badgeClass: 'border-[#FACC15]/45 bg-[#F59E0B]/15 text-[#FACC15]',
    pillClass: 'border-[#FACC15] bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-[#FFFBF2]',
    glowRgba: 'rgba(245, 158, 11, 0.45)',
    stripGradient: 'linear-gradient(90deg, #F59E0B 0%, #FACC15 50%, #E11D48 100%)',
  },
  '12-jyotirlinga': {
    name: 'Sacred Saffron & Crimson',
    primary: '#F59E0B',
    secondary: '#FACC15',
    tertiary: '#E11D48',
    ctaGradient: 'from-[#F59E0B] via-[#E11D48] to-[#FACC15]',
    ctaText: 'text-[#FFFBF2]',
    hoverGlow: 'hover:border-[#F59E0B]/70 hover:shadow-[#F59E0B]/25',
    badgeClass: 'border-[#FACC15]/45 bg-[#F59E0B]/15 text-[#FACC15]',
    pillClass: 'border-[#FACC15] bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-[#FFFBF2]',
    glowRgba: 'rgba(245, 158, 11, 0.45)',
    stripGradient: 'linear-gradient(90deg, #F59E0B 0%, #FACC15 50%, #E11D48 100%)',
  },

  // Prayer-Flag Himalayan Routes: Peacock Teal (#14B8A6), Saffron (#F59E0B), Crimson (#E11D48), Emerald (#10B981)
  spiti: {
    name: 'Tibetan Prayer Flag',
    primary: '#14B8A6',
    secondary: '#F59E0B',
    tertiary: '#E11D48',
    quaternary: '#10B981',
    ctaGradient: 'from-[#14B8A6] via-[#10B981] to-[#F59E0B]',
    ctaText: 'text-[#140E24]',
    hoverGlow: 'hover:border-[#14B8A6]/70 hover:shadow-[#14B8A6]/25',
    badgeClass: 'border-[#14B8A6]/45 bg-[#14B8A6]/15 text-[#14B8A6]',
    pillClass: 'border-[#14B8A6] bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24]',
    glowRgba: 'rgba(20, 184, 166, 0.45)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #F59E0B 34%, #E11D48 68%, #10B981 100%)',
  },
  sikkim: {
    name: 'Tibetan Prayer Flag',
    primary: '#E11D48',
    secondary: '#14B8A6',
    tertiary: '#F59E0B',
    quaternary: '#10B981',
    ctaGradient: 'from-[#E11D48] via-[#F59E0B] to-[#14B8A6]',
    ctaText: 'text-[#FFFBF2]',
    hoverGlow: 'hover:border-[#E11D48]/70 hover:shadow-[#E11D48]/25',
    badgeClass: 'border-[#E11D48]/45 bg-[#E11D48]/15 text-[#FACC15]',
    pillClass: 'border-[#E11D48] bg-gradient-to-r from-[#E11D48] to-[#F59E0B] text-[#FFFBF2]',
    glowRgba: 'rgba(225, 29, 72, 0.42)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #F59E0B 34%, #E11D48 68%, #10B981 100%)',
  },
  'abc-trek': {
    name: 'Tibetan Prayer Flag',
    primary: '#14B8A6',
    secondary: '#F59E0B',
    tertiary: '#E11D48',
    quaternary: '#10B981',
    ctaGradient: 'from-[#10B981] via-[#14B8A6] to-[#F59E0B]',
    ctaText: 'text-[#140E24]',
    hoverGlow: 'hover:border-[#10B981]/70 hover:shadow-[#10B981]/25',
    badgeClass: 'border-[#10B981]/45 bg-[#10B981]/15 text-[#10B981]',
    pillClass: 'border-[#14B8A6] bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24]',
    glowRgba: 'rgba(16, 185, 129, 0.45)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #F59E0B 34%, #E11D48 68%, #10B981 100%)',
  },

  // Alpine Valley & Glacial Peaks: Peacock Teal (#14B8A6) + Himalayan Emerald (#10B981) + Warm Gold (#FACC15)
  'sar-pass-trek': {
    name: 'Emerald & Alpine Gold',
    primary: '#14B8A6',
    secondary: '#10B981',
    tertiary: '#FACC15',
    ctaGradient: 'from-[#14B8A6] to-[#10B981]',
    ctaText: 'text-[#140E24]',
    hoverGlow: 'hover:border-[#10B981]/70 hover:shadow-[#10B981]/25',
    badgeClass: 'border-[#10B981]/45 bg-[#10B981]/15 text-[#FACC15]',
    pillClass: 'border-[#14B8A6] bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24]',
    glowRgba: 'rgba(20, 184, 166, 0.45)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #10B981 55%, #FACC15 100%)',
  },
  manali: {
    name: 'Peacock & Pine Emerald',
    primary: '#14B8A6',
    secondary: '#10B981',
    tertiary: '#FACC15',
    ctaGradient: 'from-[#14B8A6] to-[#10B981]',
    ctaText: 'text-[#140E24]',
    hoverGlow: 'hover:border-[#14B8A6]/70 hover:shadow-[#14B8A6]/25',
    badgeClass: 'border-[#14B8A6]/45 bg-[#14B8A6]/15 text-[#14B8A6]',
    pillClass: 'border-[#14B8A6] bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24]',
    glowRgba: 'rgba(20, 184, 166, 0.45)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #10B981 55%, #FACC15 100%)',
  },
  'chandrataal-lake': {
    name: 'Turquoise Mirror & Gold',
    primary: '#14B8A6',
    secondary: '#10B981',
    tertiary: '#FACC15',
    ctaGradient: 'from-[#14B8A6] to-[#10B981]',
    ctaText: 'text-[#140E24]',
    hoverGlow: 'hover:border-[#14B8A6]/70 hover:shadow-[#14B8A6]/25',
    badgeClass: 'border-[#14B8A6]/45 bg-[#14B8A6]/15 text-[#FACC15]',
    pillClass: 'border-[#14B8A6] bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24]',
    glowRgba: 'rgba(20, 184, 166, 0.45)',
    stripGradient: 'linear-gradient(90deg, #14B8A6 0%, #10B981 55%, #FACC15 100%)',
  },
};

export function getTripHeritageTheme(tripId) {
  return (
    TRIP_HERITAGE_THEMES[tripId] || {
      name: 'Safar Heritage',
      primary: '#F59E0B',
      secondary: '#E11D74',
      tertiary: '#14B8A6',
      ctaGradient: 'from-[#F59E0B] to-[#E11D74]',
      ctaText: 'text-[#FFFBF2]',
      hoverGlow: 'hover:border-[#F59E0B]/70 hover:shadow-[#F59E0B]/25',
      badgeClass: 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FACC15]',
      pillClass: 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2]',
      glowRgba: 'rgba(245, 158, 11, 0.45)',
      stripGradient: 'linear-gradient(90deg, #E11D74 0%, #F59E0B 34%, #14B8A6 68%, #10B981 100%)',
    }
  );
}

export function getCategoryTheme(categoryId) {
  return CATEGORY_THEMES[categoryId] || CATEGORY_THEMES.all;
}
