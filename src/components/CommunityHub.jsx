import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { DESTINATION_COMMUNITIES, TRIPS } from '../data/tripsData';
import { supabase } from '../lib/supabase';

const AVATAR_GRADIENTS = [
  'from-[#E11D74] to-[#F59E0B]',
  'from-[#14B8A6] to-[#10B981]',
  'from-[#F59E0B] to-[#FACC15]',
  'from-[#10B981] to-[#14B8A6]',
];

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TR';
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

function resolveCommunitySlug(initialTripId) {
  const fallbackSlug = DESTINATION_COMMUNITIES[0]?.slug || TRIPS[0]?.id || 'spiti';
  if (!initialTripId) return fallbackSlug;
  const match = DESTINATION_COMMUNITIES.find((c) => c.slug === initialTripId);
  return match ? match.slug : fallbackSlug;
}

function buildEmptyCounts() {
  const counts = {};
  for (const community of DESTINATION_COMMUNITIES) {
    counts[community.slug] = 0;
  }
  return counts;
}

function formatTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getSafeAuthorName(user) {
  const raw = user?.user_metadata?.full_name || user?.user_metadata?.name || 'Traveler';
  const cleaned = String(raw).trim().slice(0, 80);
  return cleaned || 'Traveler';
}

export default function CommunityHub({
  isOpen,
  onClose,
  initialTripId = TRIPS[0]?.id || 'spiti',
  user = null,
  onOpenAuthModal,
  onSelectTrip,
}) {
  const dialogRef = useRef(null);
  const chatEndRef = useRef(null);

  const [activeSlug, setActiveSlug] = useState(() => resolveCommunitySlug(initialTripId));
  const [memberCounts, setMemberCounts] = useState(buildEmptyCounts);
  const [joinedSlugs, setJoinedSlugs] = useState(() => new Set());
  const [messages, setMessages] = useState([]);
  const [draftMessage, setDraftMessage] = useState('');

  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isLoadingMembership, setIsLoadingMembership] = useState(false);
  const [isMutatingMembership, setIsMutatingMembership] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [deletingMessageId, setDeletingMessageId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const activeCommunity = useMemo(
    () =>
      DESTINATION_COMMUNITIES.find((c) => c.slug === activeSlug) ||
      DESTINATION_COMMUNITIES[0],
    [activeSlug]
  );

  const isMember = Boolean(user && activeCommunity && joinedSlugs.has(activeCommunity.slug));
  const activeMemberCount = activeCommunity ? memberCounts[activeCommunity.slug] ?? 0 : 0;

  useEffect(() => {
    if (isOpen && initialTripId) {
      setActiveSlug(resolveCommunitySlug(initialTripId));
    }
  }, [isOpen, initialTripId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setErrorMessage('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const fetchMemberCounts = useCallback(async () => {
    try {
      const { data, error } = await supabase.rpc('get_community_member_counts');
      if (error) {
        console.error('Failed to load community member counts:', error);
        return;
      }

      const nextCounts = buildEmptyCounts();
      if (Array.isArray(data)) {
        for (const row of data) {
          const slug = row?.community_slug || row?.slug;
          if (slug && slug in nextCounts) {
            nextCounts[slug] = Number(row.member_count ?? row.count ?? row.members_count ?? 0) || 0;
          }
        }
      } else if (data && typeof data === 'object') {
        for (const community of DESTINATION_COMMUNITIES) {
          if (community.slug in data) {
            nextCounts[community.slug] = Number(data[community.slug]) || 0;
          }
        }
      }
      setMemberCounts(nextCounts);
    } catch (err) {
      console.error('Error loading community counts:', err);
    }
  }, []);

  const fetchMembership = useCallback(async () => {
    if (!user?.id) {
      setJoinedSlugs(new Set());
      return;
    }

    setIsLoadingMembership(true);
    try {
      const { data, error } = await supabase
        .from('community_members')
        .select('community_slug')
        .eq('user_id', user.id);

      if (error) {
        console.error('Failed to check community membership:', error);
        setErrorMessage(error.message || 'Could not verify community membership.');
        return;
      }

      const slugs = new Set((data || []).map((row) => row.community_slug));
      setJoinedSlugs(slugs);
    } catch (err) {
      console.error('Exception checking community membership:', err);
      setErrorMessage(err?.message || 'Could not verify community membership.');
    } finally {
      setIsLoadingMembership(false);
    }
  }, [user?.id]);

  const fetchMessages = useCallback(async () => {
    if (!activeCommunity) return;
    setIsLoadingMessages(true);
    try {
      const { data, error } = await supabase
        .from('community_messages')
        .select('id, community_slug, user_id, author_name, content, created_at')
        .eq('community_slug', activeCommunity.slug)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Failed to load community messages:', error);
        setErrorMessage(error.message || 'Could not load community messages.');
        return;
      }

      setMessages(data || []);
    } catch (err) {
      console.error('Exception loading community messages:', err);
      setErrorMessage(err?.message || 'Could not load community messages.');
    } finally {
      setIsLoadingMessages(false);
    }
  }, [activeCommunity]);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage('');
    fetchMemberCounts();
    fetchMembership();
  }, [isOpen, fetchMemberCounts, fetchMembership]);

  useEffect(() => {
    if (!isOpen || !activeCommunity) return undefined;
    setErrorMessage('');
    fetchMessages();

    const channel = supabase
      .channel(`community-messages-${activeCommunity.slug}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'community_messages',
          filter: `community_slug=eq.${activeCommunity.slug}`,
        },
        () => {
          fetchMessages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isOpen, activeCommunity, fetchMessages]);

  useEffect(() => {
    if (isOpen && messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onClose();
  };

  const handleSignInClick = () => {
    handleClose();
    onOpenAuthModal?.();
  };

  const handleJoinCommunity = async () => {
    if (!user?.id || !activeCommunity) {
      handleSignInClick();
      return;
    }

    setErrorMessage('');
    setIsMutatingMembership(true);
    try {
      const { error } = await supabase.from('community_members').insert({
        community_slug: activeCommunity.slug,
        user_id: user.id,
      });

      if (error) {
        console.error('Join community failed:', error);
        setErrorMessage(error.message || `Could not join ${activeCommunity.name}.`);
        return;
      }

      await Promise.all([fetchMembership(), fetchMemberCounts()]);
    } catch (err) {
      console.error('Join community exception:', err);
      setErrorMessage(err?.message || `Could not join ${activeCommunity.name}.`);
    } finally {
      setIsMutatingMembership(false);
    }
  };

  const handleLeaveCommunity = async () => {
    if (!user?.id || !activeCommunity) return;

    setErrorMessage('');
    setIsMutatingMembership(true);
    try {
      const { error } = await supabase
        .from('community_members')
        .delete()
        .eq('community_slug', activeCommunity.slug)
        .eq('user_id', user.id);

      if (error) {
        console.error('Leave community failed:', error);
        setErrorMessage(error.message || `Could not leave ${activeCommunity.name}.`);
        return;
      }

      await Promise.all([fetchMembership(), fetchMemberCounts()]);
    } catch (err) {
      console.error('Leave community exception:', err);
      setErrorMessage(err?.message || `Could not leave ${activeCommunity.name}.`);
    } finally {
      setIsMutatingMembership(false);
    }
  };

  const handlePostMessage = async (e) => {
    e.preventDefault();
    if (!user?.id || !isMember || !activeCommunity) return;

    const trimmedContent = draftMessage.trim();
    if (!trimmedContent || trimmedContent.length > 1000) return;

    setErrorMessage('');
    setIsPosting(true);
    try {
      const { error } = await supabase.from('community_messages').insert({
        community_slug: activeCommunity.slug,
        user_id: user.id,
        author_name: getSafeAuthorName(user),
        content: trimmedContent,
      });

      if (error) {
        console.error('Post message failed:', error);
        setErrorMessage(error.message || 'Could not post message.');
        return;
      }

      setDraftMessage('');
      await fetchMessages();
    } catch (err) {
      console.error('Post message exception:', err);
      setErrorMessage(err?.message || 'Could not post message.');
    } finally {
      setIsPosting(false);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (!user?.id || !messageId) return;

    setErrorMessage('');
    setDeletingMessageId(messageId);
    try {
      const { error } = await supabase
        .from('community_messages')
        .delete()
        .eq('id', messageId)
        .eq('user_id', user.id);

      if (error) {
        console.error('Delete message failed:', error);
        setErrorMessage(error.message || 'Could not delete message.');
        return;
      }

      await fetchMessages();
    } catch (err) {
      console.error('Delete message exception:', err);
      setErrorMessage(err?.message || 'Could not delete message.');
    } finally {
      setDeletingMessageId(null);
    }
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
                <span>
                  Privacy-first communities (1 per destination) — phone numbers &amp; emails are never shared.
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {user ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736] py-1 pr-3 pl-1.5 text-xs font-bold text-[#FFFBF2]">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-extrabold text-[#FFFBF2] ${getAvatarGradient(
                    getSafeAuthorName(user)
                  )}`}
                >
                  {getInitials(getSafeAuthorName(user))}
                </span>
                <span>{getSafeAuthorName(user)}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSignInClick}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3.5 py-1.5 text-xs font-bold text-[#FFFBF2] shadow-md transition hover:brightness-110"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign in with Google</span>
              </button>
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

        {/* Main Split Layout: Strict 9 Destination Communities + Active Lounge */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          {/* Desktop Sidebar / Mobile Horizontal Community Pills (Strictly 9 Destinations) */}
          <aside className="shrink-0 border-b border-[#FFFBF2]/15 bg-[#140E24]/70 md:w-72 md:overflow-y-auto md:border-r md:border-b-0">
            <p className="hidden px-4 pt-4 pb-2 text-[10px] font-extrabold tracking-widest text-[#D8D0E8] uppercase md:block">
              9 Destination Communities
            </p>
            <div className="flex gap-2 overflow-x-auto px-3 py-2.5 md:flex-col md:px-2.5 md:py-1">
              {DESTINATION_COMMUNITIES.map((community) => {
                const active = community.slug === activeCommunity?.slug;
                const count = memberCounts[community.slug] ?? 0;
                const joined = Boolean(user && joinedSlugs.has(community.slug));
                return (
                  <button
                    key={community.slug}
                    type="button"
                    onClick={() => setActiveSlug(community.slug)}
                    className={`flex shrink-0 cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md'
                        : 'text-[#D8D0E8] hover:bg-[#1F1736] hover:text-[#FFFBF2]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate">{community.tripTitle}</span>
                      {joined && (
                        <span
                          className={`mt-0.5 block text-[10px] font-semibold ${
                            active ? 'text-[#FFFBF2]/90' : 'text-[#10B981]'
                          }`}
                        >
                          Joined
                        </span>
                      )}
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        active ? 'bg-black/25 text-[#FFFBF2]' : 'bg-[#1F1736] text-[#FACC15]'
                      }`}
                    >
                      {count} {count === 1 ? 'Member' : 'Members'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Community Lounge */}
          <div className="flex min-h-0 flex-1 flex-col bg-[#1F1736]/50">
            {/* Community Banner & Join / Leave Control */}
            <div className="shrink-0 border-b border-[#FFFBF2]/15 px-5 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-extrabold text-[#FFFBF2]">
                      {activeCommunity.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FFFBF2]/15 bg-[#140E24]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#FACC15]">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {activeMemberCount} {activeMemberCount === 1 ? 'Member' : 'Members'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8D0E8]">
                    {activeCommunity.description}
                  </p>
                  {onSelectTrip && (
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        onSelectTrip(activeCommunity.tripId);
                      }}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#14B8A6]/35 bg-[#14B8A6]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#14B8A6] transition hover:bg-[#14B8A6] hover:text-[#140E24]"
                    >
                      <span>View {activeCommunity.tripTitle} Trip</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {user && isMember && (
                  <button
                    type="button"
                    onClick={handleLeaveCommunity}
                    disabled={isMutatingMembership}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#FFFBF2]/20 bg-[#140E24]/80 px-3 py-1.5 text-xs font-bold text-[#D8D0E8] transition hover:border-[#E11D74]/60 hover:text-[#FFFBF2] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isMutatingMembership ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Leave Circle</span>
                  </button>
                )}
              </div>

              {errorMessage && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E11D74]/50 bg-[#E11D74]/15 px-3.5 py-2 text-xs font-medium text-[#FFFBF2]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>

            {/* Messages Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {isLoadingMessages ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 py-12 text-xs text-[#D8D0E8]">
                  <Loader2 className="h-6 w-6 animate-spin text-[#F59E0B]" aria-hidden="true" />
                  <span>Loading community messages...</span>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#FFFBF2]/15 bg-[#140E24]/45 px-6 py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#F59E0B]">
                    <MessageSquare className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed font-medium text-[#D8D0E8]">
                    No posts yet. Join this circle and be the first traveler to start the conversation!
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isOwn = Boolean(user?.id && msg.user_id === user.id);
                  const authorLabel = msg.author_name || 'Traveler';
                  return (
                    <div
                      key={msg.id}
                      className="flex items-start gap-3 rounded-2xl border border-[#FFFBF2]/10 bg-[#140E24]/70 p-3.5"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-extrabold text-[#FFFBF2] shadow-md ${getAvatarGradient(
                          authorLabel
                        )}`}
                        aria-hidden="true"
                      >
                        {getInitials(authorLabel)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-display text-xs font-bold text-[#FFFBF2]">
                              {authorLabel}
                            </span>
                            <span className="text-[10px] font-medium text-[#D8D0E8]/75">
                              {formatTimestamp(msg.created_at)}
                            </span>
                          </div>

                          {isOwn && (
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(msg.id)}
                              disabled={deletingMessageId === msg.id}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E11D74]/35 bg-[#E11D74]/10 px-2 py-0.5 text-[10px] font-bold text-[#FACC15] transition hover:border-[#E11D74] hover:bg-[#E11D74] hover:text-[#FFFBF2] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingMessageId === msg.id ? (
                                <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                              ) : (
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                        <p className="mt-1.5 whitespace-pre-wrap break-words text-xs leading-relaxed text-[#FFFBF2]/90">
                          {msg.content}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Auth + Join Gated Composer */}
            <div className="shrink-0 border-t border-[#FFFBF2]/15 bg-[#140E24]/85 px-4 py-3.5">
              {!user ? (
                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <div className="flex items-center gap-2 text-xs text-[#D8D0E8]">
                    <Lock className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>Sign in to join {activeCommunity.name} and message fellow travelers.</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignInClick}
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-2.5 text-xs font-extrabold text-[#FFFBF2] shadow-md transition hover:brightness-110 sm:w-auto"
                  >
                    <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign in with Google to Join &amp; Post</span>
                  </button>
                </div>
              ) : !isMember ? (
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    disabled
                    value=""
                    placeholder={`Join ${activeCommunity.name} to unlock posting...`}
                    aria-label="Message input locked until you join this community"
                    className="min-w-0 flex-1 cursor-not-allowed rounded-xl border border-[#FFFBF2]/10 bg-[#1F1736]/60 px-3.5 py-2.5 text-xs text-[#D8D0E8]/60 placeholder:text-[#D8D0E8]/50"
                  />
                  <button
                    type="button"
                    onClick={handleJoinCommunity}
                    disabled={isLoadingMembership || isMutatingMembership}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-4 py-2.5 text-xs font-extrabold text-[#140E24] shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isMutatingMembership || isLoadingMembership ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Join {activeCommunity.name}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePostMessage} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      maxLength={1000}
                      value={draftMessage}
                      onChange={(e) => setDraftMessage(e.target.value)}
                      placeholder={`Message ${activeCommunity.name} as ${getSafeAuthorName(user)}...`}
                      aria-label={`Write a message in ${activeCommunity.name}`}
                      className="min-w-0 flex-1 rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] px-3.5 py-2.5 text-xs text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#14B8A6] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isPosting || !draftMessage.trim()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#14B8A6] px-4 py-2.5 text-xs font-extrabold text-[#140E24] shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPosting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>Post</span>
                    </button>
                  </div>
                  <div className="flex justify-end pr-1 text-[10px] text-[#D8D0E8]/70">
                    <span>{draftMessage.length}/1000</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
