import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellRing,
  Check,
  Lock,
  Megaphone,
  MessageSquare,
  Pin,
  Send,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { TRIP_TRUST_MODULES, TRIPS } from '../data/tripsData';

const DISPLAY_NAME_KEY = 'safar_community_display_name';
const LOUNGE_STORAGE_KEY = 'safar_community_lounge_v1';
const REACTION_EMOJIS = ['👍', '🏔️', '❤️', '🔥'];

const AVATAR_GRADIENTS = [
  'from-[#E11D74] to-[#F59E0B]',
  'from-[#14B8A6] to-[#10B981]',
  'from-[#F59E0B] to-[#FACC15]',
  'from-[#8B5CF6] to-[#E11D74]',
  'from-[#06B6D4] to-[#3B82F6]',
  'from-[#10B981] to-[#14B8A6]',
];

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAvatarGradient(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % AVATAR_GRADIENTS.length;
  }
  return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

function getPinnedUpdatesForTrip(trip) {
  const nextBatch = trip.batches?.[0];
  const trust = TRIP_TRUST_MODULES[trip.id];
  const isSnowTrip =
    trip.id === 'sar-pass-trek' ||
    trip.id === 'abc-trek' ||
    trip.id === 'spiti' ||
    trip.id === 'chandrataal-lake' ||
    trip.id === 'manali' ||
    trip.id === 'panch-kedar-darshan';

  return [
    {
      id: `${trip.id}-upd-1`,
      tag: 'Next Departure',
      time: 'Pinned • 2 hrs ago',
      title: `${trip.title} — ${nextBatch?.dates || trip.bestSeason}`,
      body: `${nextBatch?.spotsLeft || 5} spots remaining (${nextBatch?.campusTag || 'Open Batch'}). Pickup scheduled at ${trip.quickFacts.pickupPointTime}.`,
    },
    {
      id: `${trip.id}-upd-2`,
      tag: isSnowTrip ? 'Weather & Trail Watch' : 'Route & Stays Update',
      time: 'Pinned • Yesterday',
      title: isSnowTrip
        ? `Clear morning visibility & verified camps along ${trip.title}`
        : `All ${trip.duration} stays & heritage stops audited for this season`,
      body: `${trust?.isHighAltitudeTrek ? 'Daily pulse-oximeter checks & warm layer briefing active at base.' : 'Separate male & female wings plus vegetarian/Jain meal options confirmed.'}`,
    },
    {
      id: `${trip.id}-upd-3`,
      tag: 'Packing Reminder',
      time: 'Pinned • 3 days ago',
      title: `Top checklist item: ${trip.packingChecklist?.[0] || 'Original Govt Photo ID'}`,
      body: `Carry ${trip.packingChecklist?.slice(0, 3).join(', ')}. Meetup call: ${trust?.campusMeetup?.dateTime || 'Sunday 6:30 PM IST'}.`,
    },
  ];
}

function buildSeedLoungeMessages() {
  const seeds = {
    spiti: [
      { id: 'sp-1', author: 'Aarav K.', time: 'Yesterday, 7:15 PM', text: 'Joining the May Shimla-to-Kaza loop solo! Anyone else hopping on the Chandigarh pickup?', reactions: { '👍': 4, '🏔️': 3, '❤️': 1, '🔥': 2 }, myReactions: [] },
      { id: 'sp-2', author: 'Neha M.', time: 'Today, 10:20 AM', text: 'Me & my sister booked the May batch! Heard Langza homestay food is super warm.', reactions: { '👍': 3, '🏔️': 2, '❤️': 4, '🔥': 1 }, myReactions: [] },
    ],
    'sar-pass-trek': [
      { id: 'sr-1', author: 'Kabir S.', time: 'Yesterday, 6:40 PM', text: 'First high-altitude snow trek—are microspikes provided at Kasol Base?', reactions: { '👍': 2, '🏔️': 4, '❤️': 1, '🔥': 3 }, myReactions: [] },
      { id: 'sr-2', author: 'Riya T.', time: 'Today, 9:05 AM', text: 'Yep! Listed right inside the Transparency inclusions. Excited for the Biskeri snow slide!', reactions: { '👍': 5, '🏔️': 2, '❤️': 3, '🔥': 4 }, myReactions: [] },
    ],
    sikkim: [
      { id: 'sk-1', author: 'Ananya D.', time: 'Yesterday, 8:10 PM', text: 'Remember to bring Voter ID or Passport for North Sikkim permits at Lachung!', reactions: { '👍': 6, '🏔️': 2, '❤️': 2, '🔥': 1 }, myReactions: [] },
    ],
    rajasthan: [
      { id: 'rj-1', author: 'Vikram & Family', time: 'Yesterday, 5:50 PM', text: 'Bringing parents along for the Jaipur–Jodhpur–Jaisalmer–Udaipur circuit. Cannot wait for Sam Dunes night!', reactions: { '👍': 5, '🏔️': 1, '❤️': 6, '🔥': 2 }, myReactions: [] },
    ],
    manali: [
      { id: 'mn-1', author: 'Tara P.', time: 'Today, 11:30 AM', text: 'Long-weekend squad heading to Old Manali & Sissu! Hot Siddu stop mandatory.', reactions: { '👍': 3, '🏔️': 2, '❤️': 3, '🔥': 4 }, myReactions: [] },
    ],
    'chandrataal-lake': [
      { id: 'ct-1', author: 'Rohan V.', time: 'Yesterday, 9:00 PM', text: 'Tip from last season: pack woollen socks & thermal layers even in June—camp nights drop near 0°C!', reactions: { '👍': 7, '🏔️': 5, '❤️': 2, '🔥': 3 }, myReactions: [] },
    ],
    'panch-kedar-darshan': [
      { id: 'pk-1', author: 'Meenakshi R.', time: 'Today, 8:15 AM', text: 'Completed the Uttarakhand Tourist Care biometric pass in 5 mins. Ready for Kedarnath & Tungnath!', reactions: { '👍': 4, '🏔️': 3, '❤️': 5, '🔥': 2 }, myReactions: [] },
    ],
    '12-jyotirlinga': [
      { id: 'jy-1', author: 'Suresh & Priya', time: 'Yesterday, 4:30 PM', text: 'Looking forward to the 14-day coastal & temple circuit from Kashi to Rameshwaram.', reactions: { '👍': 5, '🏔️': 1, '❤️': 6, '🔥': 2 }, myReactions: [] },
    ],
    'abc-trek': [
      { id: 'ab-1', author: 'Devika N.', time: 'Today, 12:15 PM', text: 'Gorakhpur → Pokhara transit is super smooth with Voter ID. Counting days to Annapurna Sanctuary sunrise!', reactions: { '👍': 4, '🏔️': 6, '❤️': 3, '🔥': 5 }, myReactions: [] },
    ],
  };
  return seeds;
}

function loadSavedLounge() {
  try {
    const raw = localStorage.getItem(LOUNGE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...buildSeedLoungeMessages(), ...parsed };
    }
  } catch {
    // Fallback cleanly
  }
  return buildSeedLoungeMessages();
}

function loadSavedDisplayName(fallbackName) {
  try {
    const saved = localStorage.getItem(DISPLAY_NAME_KEY);
    if (saved) return saved;
  } catch {
    // Ignore
  }
  return fallbackName || '';
}

export default function CommunityHub({
  isOpen,
  onClose,
  initialTripId = 'sar-pass-trek',
  studentUser,
}) {
  const dialogRef = useRef(null);
  const chatEndRef = useRef(null);

  const [activeChannelId, setActiveChannelId] = useState(
    initialTripId || TRIPS[0].id
  );
  const [activeTab, setActiveTab] = useState('updates');
  const [displayName, setDisplayName] = useState(() =>
    loadSavedDisplayName(studentUser?.name)
  );
  const [nameInput, setNameInput] = useState(() =>
    loadSavedDisplayName(studentUser?.name)
  );
  const [isEditingName, setIsEditingName] = useState(false);
  const [loungeByTrip, setLoungeByTrip] = useState(loadSavedLounge);
  const [draftMessage, setDraftMessage] = useState('');

  useEffect(() => {
    if (initialTripId && TRIPS.some((t) => t.id === initialTripId)) {
      setActiveChannelId(initialTripId);
    }
  }, [initialTripId]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DISPLAY_NAME_KEY);
      if (saved) return;
    } catch {
      // Ignore
    }
    if (studentUser?.name) {
      setDisplayName(studentUser.name);
      setNameInput(studentUser.name);
    } else {
      setDisplayName('');
      setNameInput('');
    }
  }, [studentUser]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(LOUNGE_STORAGE_KEY, JSON.stringify(loungeByTrip));
    } catch {
      // Ignore quota issues
    }
  }, [loungeByTrip]);

  useEffect(() => {
    if (activeTab === 'lounge') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeTab, activeChannelId, loungeByTrip]);

  const activeTrip = useMemo(
    () => TRIPS.find((t) => t.id === activeChannelId) || TRIPS[0],
    [activeChannelId]
  );

  const pinnedUpdates = useMemo(
    () => getPinnedUpdatesForTrip(activeTrip),
    [activeTrip]
  );

  const channelMessages = loungeByTrip[activeChannelId] || [];

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  };

  const handleSaveDisplayName = (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    setDisplayName(cleaned);
    setIsEditingName(false);
    try {
      localStorage.setItem(DISPLAY_NAME_KEY, cleaned);
    } catch {
      // Ignore storage error
    }
  };

  const handlePostMessage = (e) => {
    e.preventDefault();
    const text = draftMessage.trim();
    if (!text) return;

    let sender = displayName.trim();
    if (!sender) {
      if (nameInput.trim()) {
        sender = nameInput.trim();
        setDisplayName(sender);
        try {
          localStorage.setItem(DISPLAY_NAME_KEY, sender);
        } catch {
          // Ignore
        }
      } else {
        setIsEditingName(true);
        return;
      }
    }

    const now = new Date();
    const timeLabel = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newMsg = {
      id: `msg-${Date.now()}`,
      author: sender,
      time: `Just now • ${timeLabel}`,
      text,
      reactions: { '👍': 0, '🏔️': 0, '❤️': 0, '🔥': 0 },
      myReactions: [],
    };

    setLoungeByTrip((prev) => ({
      ...prev,
      [activeChannelId]: [...(prev[activeChannelId] || []), newMsg],
    }));
    setDraftMessage('');
  };

  const toggleEmojiReaction = (msgId, emoji) => {
    setLoungeByTrip((prev) => {
      const list = prev[activeChannelId] || [];
      const updated = list.map((msg) => {
        if (msg.id !== msgId) return msg;
        const alreadyReacted = (msg.myReactions || []).includes(emoji);
        const currentCount = msg.reactions?.[emoji] || 0;
        return {
          ...msg,
          reactions: {
            ...msg.reactions,
            [emoji]: alreadyReacted ? Math.max(0, currentCount - 1) : currentCount + 1,
          },
          myReactions: alreadyReacted
            ? (msg.myReactions || []).filter((e) => e !== emoji)
            : [...(msg.myReactions || []), emoji],
        };
      });
      return { ...prev, [activeChannelId]: updated };
    });
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={() => onClose()}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
      aria-labelledby="community-hub-title"
      className="m-auto h-[88vh] max-h-[760px] w-[96%] max-w-5xl overflow-hidden rounded-3xl border border-[#FFFBF2]/20 bg-[#1F1736]/95 p-0 text-[#FFFBF2] shadow-2xl backdrop-blur-xl backdrop:bg-[#140E24]/85 backdrop:backdrop-blur-md open:animate-in open:fade-in open:zoom-in-95"
    >
      <div className="flex h-full flex-col">
        <div className="heritage-strip shrink-0" aria-hidden="true" />

        {/* Hub Header + Privacy Badge */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#FFFBF2]/15 bg-[#140E24]/90 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="community-hub-title"
                className="font-display text-lg font-extrabold text-[#FFFBF2]"
              >
                Safar Unscripted Community Hub
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981]">
                <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>🔒 Privacy-first community — phone numbers are never shared.</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {displayName && !isEditingName ? (
              <button
                type="button"
                onClick={() => {
                  setNameInput(displayName);
                  setIsEditingName(true);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736] py-1 pr-3 pl-1.5 text-xs font-bold text-[#FFFBF2] transition hover:border-[#F59E0B]"
                title="Change display name"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-extrabold text-[#FFFBF2] ${getAvatarGradient(
                    displayName
                  )}`}
                >
                  {getInitials(displayName)}
                </span>
                <span>{displayName}</span>
              </button>
            ) : (
              <form
                onSubmit={handleSaveDisplayName}
                className="flex items-center gap-1.5"
              >
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter display name..."
                  aria-label="Community display name"
                  className="w-40 rounded-full border border-[#F59E0B]/50 bg-[#1F1736] px-3 py-1.5 text-xs text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none sm:w-48"
                />
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-3 py-1.5 text-xs font-extrabold text-[#140E24]"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Join</span>
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Community Hub"
              className="cursor-pointer rounded-full p-2 text-[#D8D0E8] transition hover:bg-[#1F1736] hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Split Layout: 9 Destination Channels + Channel Feed */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          {/* Desktop Sidebar / Mobile Horizontal Channel Pills (Strictly 9 Destinations) */}
          <aside className="shrink-0 border-b border-[#FFFBF2]/15 bg-[#140E24]/70 md:w-64 md:overflow-y-auto md:border-r md:border-b-0">
            <p className="hidden px-4 pt-4 pb-2 text-[10px] font-extrabold tracking-widest text-[#D8D0E8] uppercase md:block">
              9 Destination Lounges
            </p>
            <div className="flex gap-1.5 overflow-x-auto px-3 py-2.5 md:flex-col md:px-2.5 md:py-1">
              {TRIPS.map((trip) => {
                const active = trip.id === activeChannelId;
                const count = (loungeByTrip[trip.id] || []).length;
                return (
                  <button
                    key={trip.id}
                    type="button"
                    onClick={() => setActiveChannelId(trip.id)}
                    className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md'
                        : 'text-[#D8D0E8] hover:bg-[#1F1736] hover:text-[#FFFBF2]'
                    }`}
                  >
                    <span className="truncate"># {trip.title}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? 'bg-black/25 text-[#FFFBF2]' : 'bg-[#1F1736] text-[#FACC15]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Channel Content */}
          <div className="flex min-h-0 flex-1 flex-col bg-[#1F1736]/50">
            {/* Channel Header & 2 Tabs */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#FFFBF2]/15 px-5 py-3.5">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#FFFBF2]">
                  #{activeTrip.title} Lounge
                </h3>
                <p className="text-[11px] text-[#D8D0E8]">
                  {activeTrip.duration} • {activeTrip.bestSeason}
                </p>
              </div>

              <div className="flex rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('updates')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activeTab === 'updates'
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-xs'
                      : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
                  }`}
                >
                  <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>📢 Official Trip Updates</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lounge')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activeTab === 'lounge'
                      ? 'bg-gradient-to-r from-[#10B981] to-[#14B8A6] text-[#140E24] shadow-xs'
                      : 'text-[#D8D0E8] hover:text-[#FFFBF2]'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>💬 Traveler Lounge ({channelMessages.length})</span>
                </button>
              </div>
            </div>

            {/* Tab 1: Official Trip Updates */}
            {activeTab === 'updates' ? (
              <div className="flex-1 space-y-3.5 overflow-y-auto p-5">
                {pinnedUpdates.map((upd, idx) => (
                  <motion.div
                    key={upd.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.06 }}
                    className="rounded-2xl border border-[#F59E0B]/30 bg-[#140E24]/80 p-4 shadow-md"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#FACC15] uppercase">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        {upd.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D8D0E8]">
                        <BellRing className="h-3 w-3 text-[#14B8A6]" aria-hidden="true" />
                        {upd.time}
                      </span>
                    </div>
                    <h4 className="font-display mt-2.5 text-sm font-bold text-[#FFFBF2]">
                      {upd.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">{upd.body}</p>
                  </motion.div>
                ))}

                <div className="rounded-2xl border border-[#14B8A6]/30 bg-[#14B8A6]/10 p-4 text-xs text-[#FFFBF2]">
                  <p className="font-bold text-[#14B8A6]">
                    Want to ask co-travelers about carpools, trains, or gear?
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('lounge')}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14B8A6] px-4 py-1.5 text-xs font-extrabold text-[#140E24] transition hover:brightness-110"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Switch to Traveler Lounge →</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Tab 2: Traveler Lounge (Group Chat) */
              <div className="flex min-h-0 flex-1 flex-col">
                {!displayName && (
                  <div className="shrink-0 border-b border-[#F59E0B]/30 bg-[#F59E0B]/10 px-5 py-3">
                    <form
                      onSubmit={handleSaveDisplayName}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#FFFBF2]">
                        <UserCheck className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                        Pick any display name to chat (no phone number needed):
                      </span>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          placeholder="e.g. Kabir M."
                          className="rounded-xl border border-[#FFFBF2]/20 bg-[#140E24] px-3 py-1.5 text-xs text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3.5 py-1.5 text-xs font-bold text-[#FFFBF2]"
                        >
                          Save Name
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="flex-1 space-y-3 overflow-y-auto p-5">
                  {channelMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="flex items-start gap-3 rounded-2xl border border-[#FFFBF2]/10 bg-[#140E24]/70 p-3.5"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-extrabold text-[#FFFBF2] shadow-md ${getAvatarGradient(
                          msg.author
                        )}`}
                        aria-hidden="true"
                      >
                        {getInitials(msg.author)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-xs font-bold text-[#FFFBF2]">
                            {msg.author}
                          </span>
                          <span className="text-[10px] font-medium text-[#D8D0E8]/75">
                            {msg.time}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#FFFBF2]/90">
                          {msg.text}
                        </p>

                        {/* Clickable Emoji Reactions */}
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {REACTION_EMOJIS.map((emoji) => {
                            const count = msg.reactions?.[emoji] || 0;
                            const active = (msg.myReactions || []).includes(emoji);
                            return (
                              <button
                                key={emoji}
                                type="button"
                                onClick={() => toggleEmojiReaction(msg.id, emoji)}
                                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition ${
                                  active
                                    ? 'border-[#F59E0B] bg-[#F59E0B]/20 text-[#FACC15]'
                                    : 'border-[#FFFBF2]/15 bg-[#1F1736] text-[#D8D0E8] hover:border-[#FFFBF2]/35'
                                }`}
                              >
                                <span>{emoji}</span>
                                {count > 0 && <span>{count}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Message Input */}
                <form
                  onSubmit={handlePostMessage}
                  className="flex shrink-0 items-center gap-2 border-t border-[#FFFBF2]/15 bg-[#140E24]/85 px-4 py-3"
                >
                  <input
                    type="text"
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    placeholder={
                      displayName
                        ? `Message #${activeTrip.title} as ${displayName}...`
                        : 'Pick a display name or type a message...'
                    }
                    aria-label="Write a message in the traveler lounge"
                    className="min-w-0 flex-1 rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] px-3.5 py-2.5 text-xs text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#14B8A6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-4 py-2.5 text-xs font-extrabold text-[#140E24] shadow-md transition hover:brightness-110"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Post</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
