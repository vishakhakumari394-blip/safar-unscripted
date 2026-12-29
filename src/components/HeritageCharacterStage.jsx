import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { TRIPS } from '../data/tripsData';
import {
  generateTravelAgentReply,
  QUICK_REPLY_CHIPS,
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
    greeting: 'Ask me about Jyotirlinga!',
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
          className="absolute top-6 left-2 text-lg font-extrabold text-[#FACC15] drop-shadow"
        >
          ♪
        </motion.span>
        <motion.span
          animate={{ y: [0, -22, 0], opacity: [0.45, 1, 0.45], rotate: [12, -10, 12] }}
          transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-3 right-3 text-xl font-extrabold text-[#E11D74] drop-shadow"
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
          className="pointer-events-none absolute right-2 bottom-4 z-0 h-14 w-14 rounded-full bg-[#F59E0B]/45 blur-lg"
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
            className={`absolute h-2 w-2.5 rounded-xs shadow-[0_0_6px_rgba(245,158,11,0.8)] ${confettiColors[idx % confettiColors.length]}`}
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
            className="absolute h-2.5 w-3.5 rounded-full bg-[#E11D74] shadow-[0_0_6px_rgba(225,29,116,0.7)]"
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
          className="block h-10 w-10 rounded-full border-2 border-[#FACC15]"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.9, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-10 w-10 rounded-full border border-[#F59E0B]"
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
          className="block h-11 w-11 rounded-full border-2 border-[#FACC15]"
        />
        <motion.span
          animate={{ scale: [0.65, 2.2], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 block h-11 w-11 rounded-full border border-[#E11D48]"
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

function buildWelcomeMessage(tripId) {
  if (tripId) {
    const trip = TRIPS.find((t) => t.id === tripId);
    if (trip) {
      return {
        id: `welcome-${tripId}`,
        role: 'agent',
        text: `Namaste! I know everything about **${trip.title}** (${trip.duration}) and all 9 Safar Unscripted trips. Tap a topic below or ask me anything!`,
        tripId,
        showActions: false,
      };
    }
  }
  return {
    id: 'welcome-home',
    role: 'agent',
    text: 'Namaste! I am your **Safar Travel Guide**. Ask me anything about our 9 curated destinations — best seasons, itineraries, altitude, packing, or pricing!',
    tripId: null,
    showActions: false,
  };
}

export default function HeritageCharacterStage({
  tripId,
  onOpenEnquiry,
  guidePromptRequest,
}) {
  const [minimized, setMinimized] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [hopKey, setHopKey] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState(() => [buildWelcomeMessage(tripId)]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const activeTrip = tripId ? TRIPS.find((t) => t.id === tripId) || null : null;
  const config = (tripId && CHARACTER_CONFIG[tripId]) || HOME_CONFIG;
  const bubbleGreeting = activeTrip
    ? `Ask me anything about ${activeTrip.title}!`
    : config.greeting;

  useEffect(() => {
    setMinimized(false);
    setHopKey(0);
    setMessages([buildWelcomeMessage(tripId)]);
  }, [tripId]);

  useEffect(() => {
    if (!guidePromptRequest?.prompt) return;
    setMinimized(false);
    setChatOpen(true);
    setInputValue(guidePromptRequest.prompt);
    setHopKey((k) => k + 1);
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, [guidePromptRequest]);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  const sendQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}-${Math.random()}`,
      role: 'user',
      text: trimmed,
    };

    const reply = generateTravelAgentReply(trimmed, tripId);
    const agentMsg = {
      id: `agent-${Date.now()}-${Math.random()}`,
      role: 'agent',
      text: reply.text,
      tripId: reply.tripId,
      showActions: reply.showActions,
    };

    setMessages((prev) => [...prev, userMsg, agentMsg]);
    setInputValue('');
    setHopKey((k) => k + 1);
  };

  const handleToggleChat = () => {
    setHopKey((k) => k + 1);
    setChatOpen((prev) => !prev);
  };

  const whatsappDirectUrl = `https://wa.me/917903079042?text=${encodeURIComponent(
    `Hi Safar Unscripted! I have a question${activeTrip ? ` about ${activeTrip.title}` : ''}.`
  )}`;

  return (
    <div className="pointer-events-none fixed right-4 bottom-24 z-40 flex flex-col items-end sm:right-6">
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
            className="pointer-events-auto mb-3 flex max-h-[70vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#FFFBF2]/20 bg-[#1F1736]/95 text-[#FFFBF2] shadow-2xl shadow-black/60 backdrop-blur-xl sm:w-[375px]"
          >
            {/* Heritage Top Accent Strip */}
            <div className="heritage-strip shrink-0" aria-hidden="true" />

            {/* Chat Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#FFFBF2]/15 bg-[#140E24]/80 px-4 py-3">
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
                  <p className="flex items-center gap-1 text-[11px] font-medium text-[#14B8A6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                    All 9 Trips • Instant Answers
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close travel guide chat"
                className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] transition-colors hover:bg-[#1F1736] hover:text-[#FFFBF2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quick-Reply Chips */}
            <div className="shrink-0 border-b border-[#FFFBF2]/10 bg-[#140E24]/45 px-3 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendQuestion(chip)}
                    className="cursor-pointer rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/80 px-2.5 py-1 text-[11px] font-semibold text-[#FFFBF2] transition-colors hover:border-[#F59E0B] hover:bg-[#F59E0B]/20 hover:text-[#FACC15]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Message History */}
            <div className="min-h-[190px] flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] space-y-1.5 rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-[#F59E0B] to-[#E11D74] font-semibold text-[#FFFBF2] shadow-sm'
                        : 'rounded-bl-sm border border-[#FFFBF2]/15 bg-[#140E24]/80 text-[#FFFBF2]'
                    }`}
                  >
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i}>{renderBoldSegments(line)}</p>
                    ))}

                    {msg.showActions && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {onOpenEnquiry && (
                          <button
                            type="button"
                            onClick={() => {
                              setChatOpen(false);
                              onOpenEnquiry(msg.tripId || tripId || 'sar-pass-trek');
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3 py-1.5 text-[11px] font-bold text-[#FFFBF2] shadow-sm transition hover:brightness-110"
                          >
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            <span>Open Enquiry Form</span>
                          </button>
                        )}
                        <a
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-3 py-1.5 text-[11px] font-extrabold text-[#140E24] shadow-sm transition hover:brightness-110"
                        >
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Free-Text Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(inputValue);
              }}
              className="flex shrink-0 items-center gap-2 border-t border-[#FFFBF2]/15 bg-[#140E24]/85 px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about any of our 9 trips..."
                aria-label="Ask the travel guide a question"
                className="min-w-0 flex-1 rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] px-3 py-2 text-xs text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-sm transition hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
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
            className={`pointer-events-auto cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-lg ${config.badgeStyle}`}
          >
            {bubbleGreeting}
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
              className="absolute -top-1 right-0 z-30 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 text-[#FFFBF2] backdrop-blur-xs transition hover:bg-gradient-to-r hover:from-[#F59E0B] hover:to-[#E11D74]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Inviting Speech Bubble Pill */}
            <motion.button
              type="button"
              onClick={handleToggleChat}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
              className={`z-20 -mb-2 max-w-[220px] cursor-pointer truncate rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide shadow-lg transition hover:scale-105 ${config.badgeStyle}`}
            >
              {chatOpen ? 'Close Guide' : bubbleGreeting}
            </motion.button>

            {/* Existing 3D-Clay Character PNG Animated Directly on Scene */}
            <motion.button
              type="button"
              onClick={handleToggleChat}
              whileHover={{ scale: 1.08, y: -6 }}
              whileTap={{ scale: 0.94, y: -14 }}
              aria-label={`${bubbleGreeting} — ${config.alt}`}
              aria-expanded={chatOpen}
              className="relative cursor-pointer focus:outline-none"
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
                  className="relative z-10 h-[145px] w-auto object-contain drop-shadow-[0_14px_20px_rgba(20,14,36,0.45)] sm:h-[158px]"
                />
              </motion.div>
            </motion.button>

            {/* Soft Ground Shadow Oval Directly Under Character */}
            <motion.div
              aria-hidden="true"
              animate={{ scaleX: [0.94, 1.06, 0.94] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="-mt-2.5 h-3.5 w-24 rounded-full bg-[#140E24]/60 blur-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
