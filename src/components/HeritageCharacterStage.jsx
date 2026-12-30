import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MessageCircle,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { TRIPS } from '../data/tripsData';
import {
  getDestinationGuideQuestions,
  HOME_GUIDE_TOPICS,
  resolveGuidePromptToQuestion,
} from '../utils/travelAgentEngine';
import SafeImage from './SafeImage';

const HOME_CONFIG = {
  image: '/characters/abc-trek.png',
  alt: 'Safar Unscripted Himalayan travel guide',
  greeting: 'Ask me about our 9 trips!',
  guideName: 'Safar Travel Guide',
  badgeStyle:
    'bg-gradient-to-r from-[#F59E0B] via-[#E11D74] to-[#14B8A6] text-[#FFFBF2] border border-[#FFFBF2]/30 shadow-[#E11D74]/30',
  effect: 'steam-cup',
  idleMotion: {
    y: [0, -4, 0],
    rotate: [-1.5, 1.5, -1.5],
    duration: 2.5,
  },
};

const CHARACTER_CONFIG = {
  rajasthan: {
    image: '/characters/rajasthan.png',
    alt: 'Rajasthani Ghoomar folk dancer',
    greeting: 'Ask me about Rajasthan!',
    guideName: 'Rajasthan Heritage Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#E11D74] to-[#F59E0B] text-[#FFFBF2] border border-[#FACC15]/50 shadow-[#E11D74]/30',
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
    greeting: 'Ask me about Manali!',
    guideName: 'Manali Local Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24] font-extrabold border border-[#FACC15]/45 shadow-[#14B8A6]/30',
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
    greeting: 'Ask me about Spiti!',
    guideName: 'Spiti Valley Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#14B8A6] via-[#F59E0B] to-[#E11D48] text-[#FFFBF2] border border-[#FFFBF2]/35 shadow-[#14B8A6]/30',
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
    greeting: 'Ask me about Chandrataal!',
    guideName: 'Chandrataal Guide',
    badgeStyle:
      'bg-[#1F1736] text-[#14B8A6] border border-[#14B8A6]/50 shadow-[#14B8A6]/25',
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
    greeting: 'Ask me about Sikkim!',
    guideName: 'Sikkim Valley Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#E11D48] to-[#F59E0B] text-[#FFFBF2] border border-[#FACC15]/45 shadow-[#E11D48]/30',
    effect: 'petals',
    idleMotion: {
      y: [0, -8, 0],
      rotate: [-3.2, 3.2, -3.2],
      duration: 1.85,
    },
  },
  'sar-pass-trek': {
    image: '/characters/sar-pass-trek.png',
    alt: 'Mountain trekker eating hot Masala Maggi',
    greeting: 'Ask me about Sar Pass!',
    guideName: 'Sar Pass Trail Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#140E24] font-extrabold border border-[#FACC15]/50 shadow-[#10B981]/30',
    effect: 'steam-maggi',
    idleMotion: {
      y: [0, -3.5, 0],
      rotate: [-1.4, 1.4, -1.4],
      duration: 2.4,
    },
  },
  'abc-trek': {
    image: '/characters/abc-trek.png',
    alt: 'Himalayan Sherpa guide waving with hot tea',
    greeting: 'Ask me about ABC Trek!',
    guideName: 'Annapurna Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#10B981] via-[#14B8A6] to-[#F59E0B] text-[#140E24] font-extrabold border border-[#FFFBF2]/40 shadow-[#10B981]/30',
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
    greeting: 'Ask me about Panch Kedar!',
    guideName: 'Panch Kedar Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-[#FFFBF2] border border-[#FACC15]/60 shadow-[#F59E0B]/30',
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
    greeting: 'Ask me about 12 Jyotirlinga!',
    guideName: '12 Jyotirlinga Guide',
    badgeStyle:
      'bg-gradient-to-r from-[#FACC15] to-[#F59E0B] text-[#140E24] font-extrabold border border-[#E11D48]/45 shadow-[#F59E0B]/30',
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
          className="absolute top-4 left-1 text-base font-extrabold text-[#FACC15] drop-shadow sm:top-6 sm:left-2 sm:text-lg"
        >
          ♪
        </motion.span>
        <motion.span
          animate={{ y: [0, -22, 0], opacity: [0.45, 1, 0.45], rotate: [12, -10, 12] }}
          transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-2 right-2 text-lg font-extrabold text-[#E11D74] drop-shadow sm:top-3 sm:right-3 sm:text-xl"
        >
          ♫
        </motion.span>
      </div>
    );
  }

  if (effect === 'steam-mid') return <SteamWisps topClass="top-[46%] left-[50%]" />;
  if (effect === 'steam-maggi') return <SteamWisps topClass="top-[52%] left-[38%]" />;
  if (effect === 'steam-cup') return <SteamWisps topClass="top-[14%] left-[64%]" />;

  if (effect === 'campfire-steam') {
    return (
      <>
        <SteamWisps topClass="top-[48%] left-[44%]" />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.92, 1.12, 0.95], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-2 bottom-4 z-0 h-12 w-12 rounded-full bg-[#F59E0B]/45 blur-lg sm:h-14 sm:w-14"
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
            className={`absolute h-2 w-2 rounded-xs shadow-[0_0_6px_rgba(245,158,11,0.8)] ${confettiColors[idx % confettiColors.length]}`}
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
            className="absolute h-2 w-3 rounded-full bg-[#E11D74] shadow-[0_0_6px_rgba(225,29,116,0.7)]"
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
          className="block h-8 w-8 rounded-full border-2 border-[#FACC15] sm:h-10 sm:w-10"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.9, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-8 w-8 rounded-full border border-[#F59E0B] sm:h-10 sm:w-10"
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
          className="block h-9 w-9 rounded-full border-2 border-[#FACC15] sm:h-11 sm:w-11"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-9 w-9 rounded-full border border-[#E11D48] sm:h-11 sm:w-11"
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

function renderBoldSegments(line) {
  const parts = line.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-[#FACC15]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function HeritageCharacterStage({
  tripId,
  onOpenEnquiry,
  onOpenCommunity,
  guidePromptRequest,
}) {
  const [minimized, setMinimized] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [hopKey, setHopKey] = useState(0);
  const [activeTopicId, setActiveTopicId] = useState(HOME_GUIDE_TOPICS[0].id);
  const [selectedQa, setSelectedQa] = useState(null);

  const activeTrip = tripId ? TRIPS.find((t) => t.id === tripId) || null : null;
  const config = (tripId && CHARACTER_CONFIG[tripId]) || HOME_CONFIG;
  const bubbleGreeting = activeTrip
    ? `Ask me anything about ${activeTrip.title}!`
    : config.greeting;

  const destinationQuestions = activeTrip ? getDestinationGuideQuestions(activeTrip.id) : [];
  const activeHomeTopic =
    HOME_GUIDE_TOPICS.find((t) => t.id === activeTopicId) || HOME_GUIDE_TOPICS[0];

  useEffect(() => {
    setMinimized(false);
    setHopKey(0);
    setSelectedQa(null);
    setActiveTopicId(HOME_GUIDE_TOPICS[0].id);
  }, [tripId]);

  useEffect(() => {
    if (!guidePromptRequest?.prompt || !tripId) return;
    const matched = resolveGuidePromptToQuestion(guidePromptRequest.prompt, tripId);
    if (!matched) return;
    setMinimized(false);
    setChatOpen(true);
    setSelectedQa({
      question: matched.label,
      ...matched.getAnswer(),
    });
    setHopKey((k) => k + 1);
  }, [guidePromptRequest, tripId]);

  const handleSelectQuestion = (item) => {
    const answer = item.getAnswer();
    setSelectedQa({
      question: item.label,
      ...answer,
    });
    setHopKey((k) => k + 1);
  };

  const handleToggleChat = () => {
    setHopKey((k) => k + 1);
    setChatOpen((prev) => !prev);
  };

  return (
    <div className="pointer-events-none fixed right-3 bottom-20 z-40 flex flex-col items-end sm:right-6 sm:bottom-24">
      <AnimatePresence>
        {chatOpen && !minimized && (
          <motion.div
            key="travel-guide-chat"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            role="dialog"
            aria-label={config.guideName}
            className="pointer-events-auto mb-3 flex max-h-[72vh] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-[#FFFBF2]/20 bg-[#1F1736]/95 text-[#FFFBF2] shadow-2xl shadow-black/60 backdrop-blur-xl sm:w-[390px]"
          >
            {/* Heritage Top Accent Strip */}
            <div className="heritage-strip shrink-0" aria-hidden="true" />

            {/* Guide Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#FFFBF2]/15 bg-[#140E24]/85 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#F59E0B]/40 bg-[#1F1736]">
                  <SafeImage
                    src={config.image}
                    fallbackSrc="/characters/sar-pass-trek.png"
                    alt={config.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold text-[#FFFBF2]">
                    {config.guideName}
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#14B8A6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                    {activeTrip
                      ? `${activeTrip.title} • Verified Details`
                      : 'All 9 Destinations • Verified Details'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close travel guide"
                className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#1F1736] hover:text-[#FFFBF2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body: Either Selected Answer View OR Organized Topic/Question Picker */}
            <div className="min-h-[210px] flex-1 overflow-y-auto px-4 py-3.5 text-xs">
              {selectedQa ? (
                <div className="space-y-3">
                  {/* Question Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[90%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3.5 py-2 font-semibold text-[#FFFBF2] shadow-sm">
                      {selectedQa.question}
                    </div>
                  </div>

                  {/* Real Data Answer Card */}
                  <div className="space-y-1.5 rounded-2xl rounded-bl-sm border border-[#FFFBF2]/15 bg-[#140E24]/85 px-3.5 py-3 leading-relaxed text-[#FFFBF2]">
                    {selectedQa.text.split('\n').map((line, i) => (
                      <p key={i}>{renderBoldSegments(line)}</p>
                    ))}
                  </div>

                  {/* Navigation Back to Topics / Questions */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedQa(null)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#14B8A6]/45 bg-[#14B8A6]/15 px-3.5 py-1.5 text-[11px] font-bold text-[#14B8A6] transition hover:bg-[#14B8A6] hover:text-[#140E24]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeTrip ? 'More Questions' : 'Back to Topics'}</span>
                    </button>

                    {selectedQa.showActions && onOpenEnquiry && (
                      <button
                        type="button"
                        onClick={() => {
                          setChatOpen(false);
                          onOpenEnquiry(selectedQa.tripId || tripId || 'sar-pass-trek');
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3.5 py-1.5 text-[11px] font-bold text-[#FFFBF2] shadow-sm transition hover:brightness-110"
                      >
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>Open Enquiry</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : activeTrip ? (
                /* Destination-Scoped 6 Questions */
                <div className="space-y-2.5">
                  <div className="rounded-2xl border border-[#FFFBF2]/10 bg-[#140E24]/65 px-3.5 py-2.5 text-[#D8D0E8]">
                    Tap any guide topic for{' '}
                    <strong className="font-bold text-[#FACC15]">{activeTrip.title}</strong> (
                    {activeTrip.duration}):
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {destinationQuestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectQuestion(item)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/75 px-3.5 py-2.5 text-left transition-all hover:border-[#F59E0B]/70 hover:bg-[#140E24]"
                      >
                        <div className="min-w-0">
                          <span className="block text-[10px] font-extrabold tracking-wider text-[#14B8A6] uppercase">
                            {item.category}
                          </span>
                          <span className="mt-0.5 block text-xs font-semibold text-[#FFFBF2]">
                            {item.label}
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Homepage Categorized Topics & Questions */
                <div className="space-y-3">
                  {/* Category Tabs */}
                  <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                    {HOME_GUIDE_TOPICS.map((topic) => {
                      const active = topic.id === activeHomeTopic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setActiveTopicId(topic.id)}
                          className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#E11D74] via-[#F59E0B] to-[#10B981] text-[#FFFBF2] shadow-sm'
                              : 'border border-[#FFFBF2]/15 bg-[#140E24]/75 text-[#D8D0E8] hover:border-[#F59E0B]/50 hover:text-[#FFFBF2]'
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Clickable Questions under Active Topic */}
                  <div className="grid grid-cols-1 gap-2">
                    {activeHomeTopic.questions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectQuestion(item)}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/75 px-3.5 py-2.5 text-left text-xs font-semibold text-[#FFFBF2] transition-all hover:border-[#10B981]/70 hover:bg-[#140E24]"
                      >
                        <span className="min-w-0">{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Clean Footer Prompt + Real Next-Step Actions (No Free-Text Input) */}
            <div className="shrink-0 space-y-2 border-t border-[#FFFBF2]/15 bg-[#140E24]/90 px-3.5 py-3">
              <p className="flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-wider text-[#D8D0E8]/80 uppercase">
                <Compass className="h-3 w-3 text-[#14B8A6]" aria-hidden="true" />
                <span>Pick a question above</span>
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenEnquiry && (
                  <button
                    type="button"
                    onClick={() => {
                      setChatOpen(false);
                      onOpenEnquiry(selectedQa?.tripId || tripId || 'sar-pass-trek');
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3 py-2 text-[11px] font-bold text-[#FFFBF2] shadow-sm transition hover:brightness-110"
                  >
                    <span>Have a custom question? Open Enquiry →</span>
                  </button>
                )}
                {onOpenCommunity && (
                  <button
                    type="button"
                    onClick={() => {
                      setChatOpen(false);
                      onOpenCommunity(tripId || 'sar-pass-trek');
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#14B8A6]/45 bg-[#14B8A6]/15 px-3 py-2 text-[11px] font-bold text-[#14B8A6] transition hover:bg-[#14B8A6] hover:text-[#140E24]"
                  >
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Community Hub</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="restore"
            type="button"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            onClick={() => {
              setMinimized(false);
              setChatOpen(true);
            }}
            aria-label={bubbleGreeting}
            className={`pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold shadow-lg ${config.badgeStyle}`}
          >
            <MessageCircle className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
            <span className="sm:hidden">Guide</span>
            <span className="hidden sm:inline">{bubbleGreeting}</span>
          </motion.button>
        ) : (
          <motion.div
            key={`stage-${tripId || 'home'}`}
            initial={{ opacity: 0, y: 26, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="pointer-events-auto relative flex flex-col items-center select-none"
          >
            {/* Unobtrusive Minimize Button */}
            <button
              type="button"
              onClick={() => {
                setChatOpen(false);
                setMinimized(true);
              }}
              aria-label="Minimize travel guide character"
              className="absolute -top-1 right-0 z-30 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/80 text-[#FFFBF2] backdrop-blur-xs transition hover:bg-gradient-to-r hover:from-[#F59E0B] hover:to-[#E11D74]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Speech Bubble Pill: Hidden on small mobile so it collapses cleanly to compact 3D avatar */}
            <motion.button
              type="button"
              onClick={handleToggleChat}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
              className={`z-20 -mb-2 hidden max-w-[220px] cursor-pointer truncate rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide shadow-lg transition hover:scale-105 sm:inline-block ${config.badgeStyle}`}
            >
              {chatOpen ? 'Close Guide' : bubbleGreeting}
            </motion.button>

            {/* 3D Character Avatar Button */}
            <motion.button
              type="button"
              onClick={handleToggleChat}
              whileHover={{ scale: 1.08, y: -6 }}
              whileTap={{ scale: 0.94, y: -14 }}
              aria-label={`${bubbleGreeting} — ${config.alt}`}
              aria-expanded={chatOpen}
              className="relative cursor-pointer rounded-full focus:outline-none sm:rounded-none"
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
                  src={config.image}
                  fallbackSrc="/characters/sar-pass-trek.png"
                  alt={config.alt}
                  width="155"
                  height="155"
                  className="relative z-10 h-[82px] w-auto object-contain drop-shadow-[0_12px_18px_rgba(20,14,36,0.5)] sm:h-[155px]"
                />
                {/* Compact mobile chat dot badge (replaces tall pill text on < sm) */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-gradient-to-r from-[#E11D74] via-[#F59E0B] to-[#10B981] text-[#FFFBF2] shadow-md sm:hidden"
                >
                  <MessageCircle className="h-3 w-3" />
                </span>
              </motion.div>
            </motion.button>

            {/* Soft Ground Shadow Oval Directly Under Character */}
            <motion.div
              aria-hidden="true"
              animate={{ scaleX: [0.94, 1.06, 0.94] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="-mt-2 h-2.5 w-16 rounded-full bg-[#140E24]/60 blur-sm sm:-mt-2.5 sm:h-3.5 sm:w-24"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
