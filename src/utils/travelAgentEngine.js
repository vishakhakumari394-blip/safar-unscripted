import {
  DESTINATION_COMMUNITIES,
  DIETARY_PREFERENCES,
  GEAR_RENTAL_CATALOGS,
  TRIP_TRUST_MODULES,
  TRIPS,
  WIZARD_TRIP_PROFILES,
} from '../data/tripsData.js';

const LOCAL_FOOD_CULTURE = {
  rajasthan:
    'Regional highlight: Dal Baati Churma & Ghewar alongside live Manganiyar folk & Ghoomar evenings.',
  manali:
    'Regional highlight: Steaming Himachali Siddu with walnut chutney & Old Manali cedar riverside walks.',
  spiti:
    'Regional highlight: Handmade Spitian momos, sea-buckthorn juice, butter tea & centuries-old monasteries.',
  'chandrataal-lake':
    'Regional highlight: Warm butter tea around the alpine camp under high-altitude starlit skies.',
  sikkim:
    'Regional highlight: Warm Sikkimese Thukpa, Sel Roti & misty rhododendron mountain valleys.',
  'sar-pass-trek':
    'Regional highlight: Hot mountain Masala Maggi & Kahwa after crossing pine trails and snowy ridges.',
  'abc-trek':
    'Regional highlight: Fresh Nepali Dal Bhat, hot Thukpa & Gurung teahouse hospitality.',
  'panch-kedar-darshan':
    'Regional highlight: Sattvic Garhwali meals (Kafuli) & tranquil evening aarti at ancient Himalayan shrines.',
  '12-jyotirlinga':
    'Regional highlight: Sacred regional prasad & iconic evening temple aarti across 8 Indian states.',
};

function formatInr(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export const HOME_GUIDE_TOPICS = [
  {
    id: 'compare',
    label: 'Compare Trips',
    questions: [
      {
        id: 'compare-overview',
        label: 'All 9 destinations at a glance',
        getAnswer: () => ({
          text: [
            'Our strict **9 curated destinations** across India & Nepal:',
            ...TRIPS.map(
              (t) =>
                `• **${t.title}** (${t.duration} • ${t.quickFacts.maxAltitudeOrCircuit}) — ${formatInr(t.basePrice)}`
            ),
            'Pick any trip card on the page for its full 3D route and breakdown!',
          ].join('\n'),
          tripId: null,
          showActions: false,
        }),
      },
      {
        id: 'compare-first-timers',
        label: 'Best for families & first-timers?',
        getAnswer: () => {
          const comfortTrips = TRIPS.filter(
            (t) =>
              WIZARD_TRIP_PROFILES[t.id]?.soloBeginnerFriendly &&
              !t.difficulty.toLowerCase().includes('challenging')
          );
          return {
            text: [
              '**Beginner, solo & family-friendly journeys** from our 9-trip catalog:',
              ...comfortTrips
                .slice(0, 5)
                .map(
                  (t) =>
                    `• **${t.title}** (${t.duration} • ${t.difficulty}) — starts at ${formatInr(t.basePrice)}`
                ),
              'Looking for an easy cultural pace? **Manali**, **Rajasthan**, **Sikkim**, and **12 Jyotirlinga** require no trekking experience.',
            ].join('\n'),
            tripId: 'rajasthan',
            showActions: true,
          };
        },
      },
      {
        id: 'compare-durations',
        label: 'Short 4-day vs. long expeditions?',
        getAnswer: () => {
          const shortTrips = TRIPS.filter((t) => t.duration.startsWith('4D'));
          const midTrips = TRIPS.filter(
            (t) => t.duration.startsWith('6D') || t.duration.startsWith('7D') || t.duration.startsWith('8D')
          );
          const longTrips = TRIPS.filter(
            (t) => t.duration.startsWith('11D') || t.duration.startsWith('14D')
          );
          return {
            text: [
              'Choose by how many days you have:',
              `• **4-Day Escapes:** ${shortTrips.map((t) => `${t.title} (${formatInr(t.basePrice)})`).join(', ')}`,
              `• **6 to 8 Days:** ${midTrips.map((t) => `${t.title} (${t.duration})`).join(', ')}`,
              `• **Grand Circuits (11–14 Days):** ${longTrips.map((t) => `${t.title} (${t.duration})`).join(', ')}`,
            ].join('\n'),
            tripId: null,
            showActions: false,
          };
        },
      },
      {
        id: 'compare-categories',
        label: 'Mountain treks vs. heritage circuits?',
        getAnswer: () => {
          const treks = TRIPS.filter((t) => t.category === 'himalayan-treks');
          const escapes = TRIPS.filter((t) => t.category === 'mountain-escapes');
          const spiritual = TRIPS.filter((t) => t.category === 'spiritual-heritage');
          return {
            text: [
              'Our 9 trips fall into **3 travel styles**:',
              `• **Himalayan Treks:** ${treks.map((t) => `${t.title} (${t.quickFacts.maxAltitudeOrCircuit})`).join(', ')}`,
              `• **Mountain Escapes:** ${escapes.map((t) => `${t.title} (${t.duration})`).join(', ')}`,
              `• **Spiritual & Heritage:** ${spiritual.map((t) => `${t.title} (${t.duration})`).join(', ')}`,
            ].join('\n'),
            tripId: null,
            showActions: false,
          };
        },
      },
    ],
  },
  {
    id: 'costs',
    label: 'Costs & Inclusions',
    questions: [
      {
        id: 'costs-all-prices',
        label: 'Starting prices for all 9 trips',
        getAnswer: () => {
          const sorted = [...TRIPS].sort((a, b) => a.basePrice - b.basePrice);
          return {
            text: [
              'Base prices per person (+ 5% GST, zero hidden charges):',
              ...sorted.map((t) => `• **${t.title}** (${t.duration}): **${formatInr(t.basePrice)}**`),
            ].join('\n'),
            tripId: null,
            showActions: true,
          };
        },
      },
      {
        id: 'costs-under-12k',
        label: 'Which trips are under ₹12,000?',
        getAnswer: () => {
          const budget = TRIPS.filter((t) => t.basePrice <= 12000).sort(
            (a, b) => a.basePrice - b.basePrice
          );
          return {
            text: [
              '**4 journeys under ₹12,000 per person** (before 5% GST):',
              ...budget.map(
                (t) =>
                  `• **${t.title}** — **${formatInr(t.basePrice)}** (${t.duration} • ${t.scopeTypeBadge})`
              ),
            ].join('\n'),
            tripId: budget[0]?.id || 'manali',
            showActions: true,
          };
        },
      },
      {
        id: 'costs-discounts',
        label: 'Do friends or families get discounts?',
        getAnswer: () => {
          const sample = TRIPS[0];
          return {
            text: [
              'Yes — automatic **group savings** apply on all 9 journeys:',
              ...sample.groupDiscounts.map(
                (g) => `• **${g.label}:** up to ${formatInr(g.discountPerPerson)} off per traveler (varies by route up to ₹900/person)`
              ),
              'Solo travelers pay exact listed base rates with zero single-join surcharge on shared batches.',
            ].join('\n'),
            tripId: null,
            showActions: true,
          };
        },
      },
      {
        id: 'costs-inclusions',
        label: 'What is included vs. excluded?',
        getAnswer: () => ({
          text: [
            '**Standard inclusions** across every trip (exact breakdown on each trip’s Transparency tab):',
            '• Audited stays (homestays, alpine tents, hotels/camps with M/F wing separation)',
            '• Route meals, local surface transfers, permits & certified trip leads',
            '• **Not included:** 5% GST, optional gear rentals, and travel to/from the reported pickup hub',
          ].join('\n'),
          tripId: null,
          showActions: false,
        }),
      },
    ],
  },
  {
    id: 'season-difficulty',
    label: 'Best Season & Difficulty',
    questions: [
      {
        id: 'season-summer',
        label: 'Best trips for Apr–Jun summer & snow?',
        getAnswer: () => {
          const springTrips = TRIPS.filter((t) =>
            t.availableMonths.some((m) => m >= 4 && m <= 6)
          );
          return {
            text: [
              '**Top picks open between April and June:**',
              ...springTrips.map((t) => `• **${t.title}** — ${t.bestSeason} (${t.duration})`),
            ].join('\n'),
            tripId: 'sar-pass-trek',
            showActions: false,
          };
        },
      },
      {
        id: 'season-winter',
        label: 'Best trips for Oct–Mar winter & autumn?',
        getAnswer: () => {
          const winterTrips = TRIPS.filter((t) =>
            t.availableMonths.some((m) => m === 10 || m === 11 || m === 12 || m <= 2)
          );
          return {
            text: [
              '**Top picks for Oct–Mar heritage, pilgrimage & clear skies:**',
              ...winterTrips.map((t) => `• **${t.title}** — ${t.bestSeason} (${t.duration})`),
            ].join('\n'),
            tripId: 'rajasthan',
            showActions: false,
          };
        },
      },
      {
        id: 'season-altitude',
        label: 'Highest altitude destinations?',
        getAnswer: () => {
          const highTrips = TRIPS.filter((t) =>
            t.quickFacts.maxAltitudeOrCircuit.includes('ft')
          );
          return {
            text: [
              '**High-altitude elevations** across our catalog:',
              ...highTrips.map((t) => `• **${t.title}:** ${t.quickFacts.maxAltitudeOrCircuit}`),
              'Every high-altitude batch includes acclimatization pacing, oximeter checks & emergency oxygen support.',
            ].join('\n'),
            tripId: 'spiti',
            showActions: false,
          };
        },
      },
      {
        id: 'season-treks',
        label: 'How tough are Sar Pass, ABC & Panch Kedar?',
        getAnswer: () => {
          const demandTrips = TRIPS.filter((t) =>
            ['sar-pass-trek', 'abc-trek', 'panch-kedar-darshan'].includes(t.id)
          );
          return {
            text: [
              '**Difficulty & pacing breakdown:**',
              ...demandTrips.map(
                (t) =>
                  `• **${t.title}** — ${t.quickFacts.difficulty} (${t.quickFacts.maxAltitudeOrCircuit})`
              ),
              'With 2–3 weeks of brisk walking / stair cardio beforehand, fit beginners handle Sar Pass and ABC smoothly.',
            ].join('\n'),
            tripId: 'sar-pass-trek',
            showActions: false,
          };
        },
      },
    ],
  },
  {
    id: 'gear-meetups',
    label: 'Gear & Meetups',
    questions: [
      {
        id: 'gear-rentals',
        label: 'What trek gear can I rent at base?',
        getAnswer: () => {
          const alpineGear = GEAR_RENTAL_CATALOGS['high-altitude'] || [];
          return {
            text: [
              '**Zero-markup basecamp rentals** available on mountain trips:',
              ...alpineGear.map(
                (g) => `• **${g.item}:** ${formatInr(g.rentalCharge)} rental (${g.spec})`
              ),
            ].join('\n'),
            tripId: 'sar-pass-trek',
            showActions: false,
          };
        },
      },
      {
        id: 'gear-permits',
        label: 'Do I need a passport or permits?',
        getAnswer: () => ({
          text: [
            '**ID & permit requirements by trip:**',
            '• **ABC Trek (Nepal):** Original **Passport OR Voter ID** mandatory for Indian citizens (Aadhaar alone is not accepted at the Nepal border).',
            '• **Spiti & Sikkim:** Protected / Inner-Line Permits arranged with valid Govt Photo ID (Passport/Voter ID/DL).',
            '• **Panch Kedar Darshan:** Uttarakhand Tourist Care biometric registration assisted prior to travel.',
          ].join('\n'),
          tripId: 'abc-trek',
          showActions: false,
        }),
      },
      {
        id: 'gear-meetups-circles',
        label: 'How do destination communities & pickups work?',
        getAnswer: () => ({
          text: [
            'Every one of our **9 destinations** has its own dedicated community inside **Community Hub** (no phone numbers or emails shared):',
            ...DESTINATION_COMMUNITIES.map((c) => `• **${c.name}** — ${c.description}`),
            'Every trip lists exact pickup & drop timings upfront (Delhi, Chandigarh, Shimla, Kasol, Haridwar, Jaipur, Gangtok, Gorakhpur, etc.).',
          ].join('\n'),
          tripId: null,
          showActions: true,
        }),
      },
      {
        id: 'gear-food-hygiene',
        label: 'What meals & stay hygiene are provided?',
        getAnswer: () => ({
          text: [
            '**Dietary & stay standards across all 9 journeys:**',
            `• Meal options supported: ${DIETARY_PREFERENCES.join(' • ')}`,
            '• Separate male/female dorms, homestay rooms & tent allocations for solo travelers.',
            '• Audited washroom standards listed stop-by-stop inside each trip’s Transparency view.',
          ].join('\n'),
          tripId: null,
          showActions: false,
        }),
      },
    ],
  },
];

export function getDestinationGuideQuestions(tripId) {
  const trip = TRIPS.find((t) => t.id === tripId);
  if (!trip) return [];

  const trust = TRIP_TRUST_MODULES[trip.id];
  const profile = WIZARD_TRIP_PROFILES[trip.id];
  const gearItems = trust ? GEAR_RENTAL_CATALOGS[trust.gearCatalogKey] || [] : [];
  const matchingCommunity = DESTINATION_COMMUNITIES.find(
    (c) => c.slug === trip.id
  );

  return [
    {
      id: 'overview',
      category: 'Overview & Vibe',
      label: `Overview & Vibe — Why ${trip.title}?`,
      getAnswer: () => ({
        text: [
          `**${trip.title}** (${trip.duration} • ${trip.scopeTypeBadge})`,
          trip.tagline,
          `• **Best Season:** ${trip.bestSeason} | **Base:** ${trip.basecamp}`,
          ...trip.highlights.slice(0, 3).map((h) => `• ${h}`),
          LOCAL_FOOD_CULTURE[trip.id] || '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: trip.id,
        showActions: false,
      }),
    },
    {
      id: 'route',
      category: 'Route & Itinerary',
      label: 'Route & Itinerary — Stops & daily plan',
      getAnswer: () => {
        const stopsLine = trip.routeProgression?.stops
          ? trip.routeProgression.stops.map((s) => s.name).join(' → ')
          : trip.basecamp;
        return {
          text: [
            `**${trip.title} Route** (${trip.quickFacts.routeType}):`,
            stopsLine,
            ...trip.itinerary
              .slice(0, 5)
              .map((d) => `• **${d.day}:** ${d.title} (${d.altitudeOrStop})`),
            trip.itinerary.length > 5
              ? `• …plus ${trip.itinerary.length - 5} more days finishing at ${trip.quickFacts.dropPointTime}.`
              : `• Finishes cleanly at ${trip.quickFacts.dropPointTime}.`,
          ].join('\n'),
          tripId: trip.id,
          showActions: false,
        };
      },
    },
    {
      id: 'budget',
      category: 'Budget & Transparency',
      label: 'Budget & Transparency — Cost & inclusions',
      getAnswer: () => {
        const maxDiscount = trip.groupDiscounts[trip.groupDiscounts.length - 1];
        return {
          text: [
            `**${trip.title}** starts at **${formatInr(trip.basePrice)}** per person + 5% GST.`,
            '**Included:**',
            ...trip.transparencyCard.inclusions.slice(0, 4).map((inc) => `• ${inc}`),
            maxDiscount
              ? `• **Group Discount:** Up to ${formatInr(maxDiscount.discountPerPerson)}/person off for ${maxDiscount.label}.`
              : '',
            `• **Excluded:** ${trip.transparencyCard.exclusions.slice(0, 2).join('; ')}`,
          ]
            .filter(Boolean)
            .join('\n'),
          tripId: trip.id,
          showActions: true,
        };
      },
    },
    {
      id: 'gear',
      category: 'Gear Checklist',
      label: 'Gear Checklist — Packing & rentals',
      getAnswer: () => ({
        text: [
          `**Essential packing for ${trip.title}:**`,
          ...(trip.packingChecklist || []).map((item) => `• ${item}`),
          gearItems.length > 0
            ? `• **Rentable at zero markup:** ${gearItems
                .slice(0, 4)
                .map((g) => `${g.item} (${formatInr(g.rentalCharge)})`)
                .join(', ')}`
            : '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: trip.id,
        showActions: false,
      }),
    },
    {
      id: 'meetup',
      category: 'Meetup & Departure',
      label: 'Meetup & Departure — Pickup & batches',
      getAnswer: () => ({
        text: [
          `**Pickup & Batches for ${trip.title}:**`,
          `• **Pickup:** ${trip.quickFacts.pickupPointTime}`,
          `• **Drop:** ${trip.quickFacts.dropPointTime}`,
          `• **Scheduled Batches:** ${trip.batches.map((b) => b.dates).join(' | ')}`,
          trust?.campusMeetup
            ? `• **Pre-Trip Orientation:** ${trust.campusMeetup.format} (${trust.campusMeetup.dateTime})`
            : '',
          matchingCommunity
            ? `• Join **${matchingCommunity.name}** inside Community Hub (privacy-first, no emails/phones shown).`
            : '',
        ]
          .filter(Boolean)
          .join('\n'),
        tripId: trip.id,
        showActions: true,
      }),
    },
    {
      id: 'fit',
      category: 'Who is it best for?',
      label: `Who is ${trip.title} best for?`,
      getAnswer: () => {
        const paceGuidance =
          trip.id === 'rajasthan' ||
          trip.id === 'manali' ||
          trip.id === 'sikkim' ||
          trip.id === '12-jyotirlinga'
            ? 'Ideal for solo travelers, friends, families, and first-timers looking for a comfort-paced journey.'
            : profile?.soloBeginnerFriendly
              ? 'Great for active solo travelers, friends, and fit first-timers comfortable with daily hill walks.'
              : 'Best suited for travelers with steady stamina ready for high-altitude acclimatization and chilly mountain nights.';

        return {
          text: [
            `**Who should pick ${trip.title}:**`,
            `• **Difficulty:** ${trip.quickFacts.difficulty} | **Max Elevation / Scope:** ${trip.quickFacts.maxAltitudeOrCircuit}`,
            `• **Group Ratio:** ${trip.transparencyCard.leaderRatio}`,
            `• **Stay & Meals:** ${trip.quickFacts.stayType} (${trip.quickFacts.meals})`,
            `• **Recommendation:** ${paceGuidance}`,
          ].join('\n'),
          tripId: trip.id,
          showActions: true,
        };
      },
    },
  ];
}

export function resolveGuidePromptToQuestion(promptText = '', tripId = null) {
  const questions = getDestinationGuideQuestions(tripId);
  if (questions.length === 0) return null;

  const q = promptText.toLowerCase();
  if (q.includes('route') || q.includes('itinerary') || q.includes('day-by-day')) {
    return questions.find((item) => item.id === 'route') || questions[0];
  }
  if (q.includes('price') || q.includes('included') || q.includes('cost') || q.includes('stay')) {
    return questions.find((item) => item.id === 'budget') || questions[0];
  }
  if (q.includes('pack') || q.includes('gear') || q.includes('rent')) {
    return questions.find((item) => item.id === 'gear') || questions[0];
  }
  if (q.includes('batch') || q.includes('pickup') || q.includes('arrival') || q.includes('meetup')) {
    return questions.find((item) => item.id === 'meetup') || questions[0];
  }
  if (q.includes('tough') || q.includes('altitude') || q.includes('difficulty') || q.includes('fit')) {
    return questions.find((item) => item.id === 'fit') || questions[0];
  }
  return questions.find((item) => item.id === 'overview') || questions[0];
}
