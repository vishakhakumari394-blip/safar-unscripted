import {
  GEAR_RENTAL_CATALOGS,
  TRIP_TRUST_MODULES,
  TRIPS,
  WIZARD_TRIP_PROFILES,
} from '../data/tripsData.js';

const TRIP_ALIASES = [
  { id: 'sar-pass-trek', terms: ['sar pass', 'sarpass', 'grahan', 'min thach', 'nagaru', 'biskeri'] },
  { id: 'chandrataal-lake', terms: ['chandrataal', 'chandratal', 'moon lake', 'kunzum', 'batal'] },
  { id: 'panch-kedar-darshan', terms: ['panch kedar', 'panchkedar', 'kedarnath', 'tungnath', 'chandrashila', 'madmaheshwar', 'rudranath', 'kalpeshwar'] },
  { id: '12-jyotirlinga', terms: ['12 jyotirlinga', 'jyotirlinga', 'dwarka', 'somnath', 'rameshwaram', 'ujjain', 'mahakaleshwar', 'kashi', 'omkareshwar', 'bhimashankar', 'trimbakeshwar', 'mallikarjuna', 'baidyanath', 'nageshwar', 'grishneshwar'] },
  { id: 'abc-trek', terms: ['abc', 'annapurna', 'pokhara', 'nepal', 'ghorepani', 'chhomrong', 'machapuchare', 'sanctuary'] },
  { id: 'spiti', terms: ['spiti', 'kaza', 'key monastery', 'hikkim', 'langza', 'komic', 'tabo', 'sangla'] },
  { id: 'sikkim', terms: ['sikkim', 'gangtok', 'lachung', 'yumthang', 'zero point', 'tsomgo', 'nathula', 'pelling'] },
  { id: 'rajasthan', terms: ['rajasthan', 'jaipur', 'jodhpur', 'jaisalmer', 'udaipur', 'thar', 'sam dunes', 'haveli', 'ghoomar', 'fort', 'desert'] },
  { id: 'manali', terms: ['manali', 'solang', 'sissu', 'atal tunnel', 'jogini', 'hidimba', 'old manali', 'siddu'] },
];

const OUT_OF_CATALOG_HINTS = [
  'goa', 'ladakh', 'leh', 'kashmir', 'kerala', 'munnar', 'bali', 'thailand',
  'europe', 'dubai', 'vietnam', 'andaman', 'kedarkantha', 'brahmatal',
  'hampta', 'valley of flowers', 'kasol solo', 'darjeeling', 'ooty', 'coorg',
];

const LOCAL_FOOD_CULTURE = {
  rajasthan: 'Local highlight: Dal Baati Churma & Ghewar plus live Manganiyar & Ghoomar folk evenings.',
  manali: 'Local highlight: Steaming Himachali Siddu with walnut chutney & Old Manali riverside cafés.',
  spiti: 'Local highlight: Handmade Spitian momos, sea-buckthorn juice, butter tea & centuries-old monasteries.',
  'chandrataal-lake': 'Local highlight: Hot butter tea by the campfire under crystal-clear Orion & Milky Way skies.',
  sikkim: 'Local highlight: Warm Sikkimese Thukpa, Sel Roti, Singhi Chham culture & rhododendron valley trails.',
  'sar-pass-trek': 'Local highlight: Hot mountain Masala Maggi & Kahwa after crossing snowy meadows and cedar forests.',
  'abc-trek': 'Local highlight: Fresh Dal Bhat, hot Thukpa & Sherpa warmth inside cozy Gurung teahouses.',
  'panch-kedar-darshan': 'Local highlight: Pure Sattvic Garhwali meals (Kafuli) & serene evening aarti at ancient stone shrines.',
  '12-jyotirlinga': 'Local highlight: Sacred regional prasad & temple corridor traditions across 8 Indian states.',
};

export const QUICK_REPLY_CHIPS = [
  'Best time to visit',
  'Duration & Itinerary',
  'Difficulty & Altitude',
  'What to pack',
  'Price & Inclusions',
  'Compare all 9 trips',
];

export function detectTripFromText(query, currentTripId = null) {
  const lower = query.toLowerCase();
  for (const entry of TRIP_ALIASES) {
    if (entry.terms.some((t) => lower.includes(t))) {
      return TRIPS.find((t) => t.id === entry.id) || null;
    }
  }
  if (lower.includes('kasol')) {
    return TRIPS.find((t) => t.id === 'sar-pass-trek') || null;
  }
  return currentTripId ? TRIPS.find((t) => t.id === currentTripId) || null : null;
}

function detectTopic(query) {
  const q = query.toLowerCase();
  if (q.includes('compare') || q.includes('all 9') || q.includes('all trips') || q.includes('difference') || q.includes('which trip') || q.includes('recommend')) {
    return 'compare';
  }
  if (q.includes('book') || q.includes('enquir') || q.includes('reserve') || q.includes('custom') || q.includes('private') || q.includes('whatsapp') || q.includes('contact') || q.includes('call') || q.includes('date') || q.includes('batch') || q.includes('slot')) {
    return 'booking';
  }
  if (q.includes('best time') || q.includes('season') || q.includes('month') || q.includes('weather') || q.includes('when') || q.includes('snow') || q.includes('temperature') || q.includes('cold')) {
    return 'season';
  }
  if (q.includes('itinerary') || q.includes('duration') || q.includes('day') || q.includes('night') || q.includes('route') || q.includes('schedule') || q.includes('stop') || q.includes('plan')) {
    return 'itinerary';
  }
  if (q.includes('difficult') || q.includes('tough') || q.includes('hard') || q.includes('easy') || q.includes('altitude') || q.includes('height') || q.includes('ft') || q.includes('feet') || q.includes('fitness') || q.includes('beginner') || q.includes('famil') || q.includes('parent') || q.includes('kids') || q.includes('age') || q.includes('solo')) {
    return 'difficulty';
  }
  if (q.includes('pack') || q.includes('gear') || q.includes('bring') || q.includes('shoe') || q.includes('jacket') || q.includes('cloth') || q.includes('rent') || q.includes('carry') || q.includes('bag')) {
    return 'packing';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('fee') || q.includes('budget') || q.includes('inclus') || q.includes('exclu') || q.includes('gst') || q.includes('discount') || q.includes('cheap') || q.includes('money')) {
    return 'price';
  }
  if (q.includes('safe') || q.includes('network') || q.includes('wifi') || q.includes('signal') || q.includes('stay') || q.includes('hotel') || q.includes('washroom') || q.includes('toilet') || q.includes('women') || q.includes('female') || q.includes('hygiene') || q.includes('food') || q.includes('meal') || q.includes('veg') || q.includes('jain') || q.includes('culture')) {
    return 'safety';
  }
  return 'overview';
}

function buildComparisonReply(query) {
  const q = query.toLowerCase();
  if (q.includes('famil') || q.includes('parent') || q.includes('easy') || q.includes('beginner')) {
    return {
      text: [
        'Great choices for families, first-timers, and relaxed explorers from our 9 journeys:',
        '• **Manali (4D/3N | ₹7,999)** — Easy–Moderate chalet escape with Solang & Atal Tunnel.',
        '• **Rajasthan (6D/5N | ₹11,499)** — Relaxed–Easy royal forts & Thar Desert camps.',
        '• **Sikkim (6D/5N | ₹14,999)** — Comfort mountain SUV tour through Gangtok & Lachung.',
        '• **12 Jyotirlinga (14D/13N | ₹24,999)** — Comfort rail & coach sacred circuit across 8 states.',
        'For moderate adventure treks, **Sar Pass (4D)**, **Chandrataal (4D)**, and **Spiti (7D)** work well with basic fitness!',
      ].join('\n'),
      showActions: true,
    };
  }

  return {
    text: [
      'Here are all **9 Safar Unscripted destinations**:',
      '🏔️ **Himalayan Treks:**',
      '• **Sar Pass Trek** (4D/3N • 13,800 ft • ₹8,499)',
      '• **ABC Trek** (8D/7N • 13,550 ft • ₹19,999)',
      '🚐 **Mountain Escapes:**',
      '• **Manali** (4D/3N • 8,050 ft • ₹7,999)',
      '• **Chandrataal Lake** (4D/3N • 14,100 ft • ₹10,999)',
      '• **Sikkim** (6D/5N • 15,300 ft • ₹14,999)',
      '• **Spiti** (7D/6N • 14,567 ft • ₹13,499)',
      '🛕 **Spiritual & Heritage:**',
      '• **Rajasthan** (6D/5N • 4 Royal Cities • ₹11,499)',
      '• **Panch Kedar Darshan** (11D/10N • 13,123 ft • ₹18,999)',
      '• **12 Jyotirlinga** (14D/13N • 8 States • ₹24,999)',
      'Ask me about any specific trip (like "Spiti altitude" or "Rajasthan itinerary")!',
    ].join('\n'),
    showActions: false,
  };
}

function buildHomepageTopicReply(topic) {
  switch (topic) {
    case 'season':
      return {
        text: [
          'Best seasons across our **9 destinations**:',
          '• **Apr – Jun (Spring/Summer Snow):** Sar Pass, ABC Trek, Manali, Sikkim, Panch Kedar.',
          '• **May – Oct (Alpine & High Passes):** Spiti & Chandrataal Lake (Jun–Sep roads open).',
          '• **Oct – Mar (Crisp Heritage & Shrines):** Rajasthan & 12 Jyotirlinga (plus Apr–May for ABC Trek).',
          'Which of our 9 destinations are you eyeing?',
        ].join('\n'),
        showActions: false,
      };
    case 'price':
      return {
        text: [
          'Transparent base prices across our **9 journeys** (+5% GST, zero hidden charges):',
          '• Under ₹12k: **Manali (₹7,999)**, **Sar Pass (₹8,499)**, **Chandrataal (₹10,999)**, **Rajasthan (₹11,499)**.',
          '• ₹13k–₹20k: **Spiti (₹13,499)**, **Sikkim (₹14,999)**, **Panch Kedar (₹18,999)**, **ABC Trek (₹19,999)**.',
          '• Grand Circuit: **12 Jyotirlinga (₹24,999)**.',
          'Friends & family groups of 2+ and 5+ get automatic per-person discounts!',
        ].join('\n'),
        showActions: true,
      };
    case 'itinerary':
      return {
        text: [
          'Trip durations across our 9 journeys range from quick 4-day getaways to 14-day epics:',
          '• **4D/3N:** Sar Pass Trek, Manali, Chandrataal Lake',
          '• **6D/5N:** Sikkim, Rajasthan',
          '• **7D–8D:** Spiti (7D/6N), ABC Trek (8D/7N)',
          '• **11D–14D:** Panch Kedar Darshan (11D/10N), 12 Jyotirlinga (14D/13N)',
          'Tap any trip card or name a destination here for its day-by-day route!',
        ].join('\n'),
        showActions: false,
      };
    case 'packing':
      return {
        text: [
          'Packing depends on the destination:',
          '• **Snow & Mountain Trips (Sar Pass, ABC, Spiti, Chandrataal, Panch Kedar, Sikkim, Manali):** High-ankle grippy shoes, padded jacket, thermal layer, fleece, poncho & headlamp (all rentable at base!).',
          '• **Heritage & Rail Circuits (Rajasthan, 12 Jyotirlinga):** Comfortable walking shoes, daypack, power bank, sunglasses & modest temple/fort wear.',
          'Name any trip for its exact packing list!',
        ].join('\n'),
        showActions: false,
      };
    case 'booking':
      return {
        text: 'Ready to lock in a date or plan a custom trip for solo travelers, friends, or family? Open the quick Enquiry Form or message us directly on WhatsApp (+91 7903079042).',
        showActions: true,
      };
    default:
      return buildComparisonReply('all 9');
  }
}

export function generateTravelAgentReply(query, currentTripId = null) {
  const lower = query.toLowerCase().trim();
  const matchedTrip = detectTripFromText(query, currentTripId);
  const topic = detectTopic(query);

  // Check if user explicitly asked about an unsupported destination outside our 9
  const mentionedOutside = OUT_OF_CATALOG_HINTS.find((place) => lower.includes(place));
  if (mentionedOutside && !TRIP_ALIASES.some((a) => a.terms.some((t) => lower.includes(t)))) {
    return {
      text: `Safar Unscripted focuses strictly on our **9 curated journeys** (Spiti, Sar Pass Trek, Sikkim, Rajasthan, Manali, Chandrataal Lake, Panch Kedar Darshan, 12 Jyotirlinga, and ABC Trek). Want a personalized recommendation from these 9, or prefer to enquire directly with our team?`,
      tripId: currentTripId || 'sar-pass-trek',
      showActions: true,
    };
  }

  if (topic === 'compare') {
    return {
      ...buildComparisonReply(query),
      tripId: matchedTrip?.id || currentTripId || 'sar-pass-trek',
    };
  }

  if (!matchedTrip) {
    if (lower === 'hi' || lower === 'hello' || lower === 'hey') {
      return {
        text: 'Namaste! I am your Safar Unscripted guide. Ask me anything about our 9 destinations—best time, difficulty, itinerary, packing, or pricing!',
        tripId: 'sar-pass-trek',
        showActions: false,
      };
    }
    return {
      ...buildHomepageTopicReply(topic),
      tripId: 'sar-pass-trek',
    };
  }

  const trust = TRIP_TRUST_MODULES[matchedTrip.id];
  const profile = WIZARD_TRIP_PROFILES[matchedTrip.id];
  const gearItems = trust ? GEAR_RENTAL_CATALOGS[trust.gearCatalogKey] || [] : [];

  switch (topic) {
    case 'season':
      return {
        text: [
          `**${matchedTrip.title}** — Best Season: **${matchedTrip.bestSeason}**`,
          `• **Region:** ${matchedTrip.quickFacts.region}`,
          `• **Batches open:** ${matchedTrip.batches.map((b) => b.dates).join(' | ')}`,
          `• **Highlight:** ${matchedTrip.highlights[0]}`,
        ].join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };

    case 'itinerary': {
      const stopsLine = matchedTrip.routeProgression?.stops
        ? matchedTrip.routeProgression.stops.map((s) => s.name).join(' → ')
        : matchedTrip.basecamp;
      const dayPreview = matchedTrip.itinerary
        .slice(0, 4)
        .map((d) => `• **${d.day}:** ${d.title} (${d.altitudeOrStop})`)
        .join('\n');
      const extraNote =
        matchedTrip.itinerary.length > 4
          ? `\n…plus ${matchedTrip.itinerary.length - 4} more days up to ${matchedTrip.quickFacts.dropPointTime}.`
          : '';
      return {
        text: [
          `**${matchedTrip.title}** (${matchedTrip.duration} • ${matchedTrip.quickFacts.routeType})`,
          `Route: ${stopsLine}`,
          dayPreview + extraNote,
        ].join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };
    }

    case 'difficulty': {
      const familyNote =
        matchedTrip.id === 'rajasthan' ||
        matchedTrip.id === 'manali' ||
        matchedTrip.id === 'sikkim' ||
        matchedTrip.id === '12-jyotirlinga'
          ? 'Yes — this is comfort-paced and well suited for solo travelers, friends, families, and first-timers!'
          : profile?.soloBeginnerFriendly
            ? 'Beginner-friendly for active solo travelers, friends, and fit families with basic cardio prep.'
            : 'Moderate–Challenging route — best suited for fit explorers ready for multi-day mountain endurance & acclimatization.';

      return {
        text: [
          `**${matchedTrip.title}** — ${matchedTrip.quickFacts.difficulty}`,
          `• **Max Altitude / Scope:** ${matchedTrip.quickFacts.maxAltitudeOrCircuit}`,
          `• **Who can join:** ${familyNote}`,
          `• **Safety:** ${matchedTrip.transparencyCard.leaderRatio}`,
        ].join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };
    }

    case 'packing': {
      const packItems = (matchedTrip.packingChecklist || []).map((p) => `• ${p}`).join('\n');
      const rentalSummary = gearItems
        .slice(0, 3)
        .map((g) => `${g.item} (₹${g.rentalCharge})`)
        .join(', ');
      return {
        text: [
          `**What to pack for ${matchedTrip.title}:**`,
          packItems,
          rentalSummary ? `Optional rental kit available: ${rentalSummary}.` : '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };
    }

    case 'price': {
      const inclusions = matchedTrip.transparencyCard.inclusions
        .slice(0, 3)
        .map((inc) => `• ${inc}`)
        .join('\n');
      const discount = matchedTrip.groupDiscounts[matchedTrip.groupDiscounts.length - 1];
      return {
        text: [
          `**${matchedTrip.title}** starts at **₹${matchedTrip.basePrice.toLocaleString('en-IN')}** + 5% GST (${matchedTrip.scopeTypeBadge})`,
          inclusions,
          discount
            ? `• **Group Savings:** Up to ₹${discount.discountPerPerson}/person off for ${discount.label}.`
            : '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: matchedTrip.id,
        showActions: true,
      };
    }

    case 'safety': {
      const netSummary = trust?.networkMeter
        ? trust.networkMeter.map((n) => `${n.stop}: ${n.label}`).slice(0, 2).join(' | ')
        : '';
      return {
        text: [
          `**Stays, Food & Safety on ${matchedTrip.title}:**`,
          `• **Stay:** ${matchedTrip.quickFacts.stayType}`,
          `• **Meals:** ${matchedTrip.quickFacts.meals}`,
          `• **Team:** ${matchedTrip.transparencyCard.leaderRatio}`,
          netSummary ? `• **Connectivity:** ${netSummary}` : '',
          LOCAL_FOOD_CULTURE[matchedTrip.id] || '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };
    }

    case 'booking':
      return {
        text: [
          `Upcoming **${matchedTrip.title}** batches: ${matchedTrip.batches.map((b) => b.dates).join(', ')}.`,
          `Pickup: ${matchedTrip.quickFacts.pickupPointTime}.`,
          'Tap **Open Enquiry Form** below to send your details to WhatsApp (`+91 7903079042`) in 20 seconds!',
        ].join('\n'),
        tripId: matchedTrip.id,
        showActions: true,
      };

    case 'overview':
    default:
      return {
        text: [
          `**${matchedTrip.title}** — ${matchedTrip.tagline}`,
          `• **Duration:** ${matchedTrip.duration} | **Pace:** ${matchedTrip.difficulty}`,
          `• **Best Time:** ${matchedTrip.bestSeason} | **Starts at:** ₹${matchedTrip.basePrice.toLocaleString('en-IN')}`,
          LOCAL_FOOD_CULTURE[matchedTrip.id] || '',
          'Ask me about its itinerary, packing list, altitude, stays, or pricing!',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: matchedTrip.id,
        showActions: false,
      };
  }
}
