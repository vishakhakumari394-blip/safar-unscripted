import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Filter,
  MessageSquarePlus,
  Quote,
  Star,
} from 'lucide-react';
import { TRAVELLER_TYPES, TRIPS } from '../data/tripsData';
import SectionTitle from './SectionTitle';
import ShareStoryModal from './ShareStoryModal';

export default function StudentReviewsView({
  stories,
  onAddStory,
  onSelectTrip,
  studentUser,
  isStandalonePage = false,
  onOpenStandalone,
  onBackHome,
}) {
  const [destinationFilter, setDestinationFilter] = useState('all');
  const [travellerFilter, setTravellerFilter] = useState('all');
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);

  const filteredStories = useMemo(() => {
    return stories.filter((s) => {
      const matchesDest = destinationFilter === 'all' || s.tripId === destinationFilter;
      const matchesType = travellerFilter === 'all' || s.travellerType === travellerFilter;
      return matchesDest && matchesType;
    });
  }, [stories, destinationFilter, travellerFilter]);

  const displayedStories = isStandalonePage ? filteredStories : filteredStories.slice(0, 6);

  return (
    <section
      id="student-stories"
      className={isStandalonePage ? 'bg-editorial-forest min-h-[70vh] py-10 sm:py-14' : 'mt-14'}
    >
      <div className={isStandalonePage ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' : ''}>
        {isStandalonePage && onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#F59E0B] hover:text-[#FACC15]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        )}

        {/* Header + Action */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Verified Student Reviews & Stories"
            lead="Verified"
            accent="Stories"
            subtitle="Filter memories across our 9 student journeys."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            {!isStandalonePage && onOpenStandalone && (
              <button
                type="button"
                onClick={onOpenStandalone}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-4 py-2.5 text-xs font-bold text-[#FFFBF2] transition-colors hover:border-[#F59E0B] hover:text-[#FACC15]"
              >
                <span>Open Full Stories Page ({stories.length})</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsStoryModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-2.5 text-xs font-bold text-[#FFFBF2] shadow-sm transition-all hover:from-[#E11D74] hover:to-[#FACC15]"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>Share Your Unscripted Story</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-3.5 shadow-sm backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
            <Filter className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <span>Filter Stories:</span>
          </div>

          <select
            aria-label="Filter stories by destination"
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            className="cursor-pointer rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3 py-2 text-xs font-bold text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
          >
            <option value="all" className="bg-[#140E24] text-[#FFFBF2]">
              All 9 Destinations
            </option>
            {TRIPS.map((t) => (
              <option key={t.id} value={t.id} className="bg-[#140E24] text-[#FFFBF2]">
                {t.title}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-1.5">
            {['all', ...TRAVELLER_TYPES].map((type) => {
              const active = travellerFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTravellerFilter(type)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2]'
                      : 'border border-[#FFFBF2]/15 bg-[#140E24]/60 text-[#D8D0E8] hover:text-[#FFFBF2]'
                  }`}
                >
                  {type === 'all' ? 'All Travellers' : type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reviews Grid */}
        {displayedStories.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#F59E0B]/35 bg-[#1F1736]/75 p-8 text-center text-sm text-[#D8D0E8]">
            No stories match that exact combination yet.{' '}
            <button
              type="button"
              onClick={() => {
                setDestinationFilter('all');
                setTravellerFilter('all');
              }}
              className="cursor-pointer font-bold text-[#F59E0B] underline"
            >
              Reset story filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedStories.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.3) }}
                className="flex flex-col justify-between rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 px-2.5 py-0.5 text-[11px] font-bold text-[#F59E0B]">
                      {item.travellerType}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#FACC15] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display mt-3 text-base font-bold text-[#FFFBF2]">
                    {item.headline}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-[#D8D0E8]">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span>{item.story}</span>
                  </p>
                </div>

                <footer className="mt-5 flex items-center justify-between border-t border-[#FFFBF2]/15 pt-3.5 text-xs">
                  <div>
                    <p className="font-bold text-[#FFFBF2]">{item.studentName}</p>
                    <p className="text-[11px] text-[#D8D0E8]">{item.college}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTrip(item.tripId)}
                    className="cursor-pointer rounded-lg border border-[#FFFBF2]/15 bg-[#140E24]/70 px-2.5 py-1 text-[11px] font-bold text-[#F59E0B] transition-colors hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
                  >
                    {item.tripTitle} →
                  </button>
                </footer>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ShareStoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
        studentUser={studentUser}
        onAddStory={(newStory) => {
          setDestinationFilter('all');
          setTravellerFilter('all');
          onAddStory(newStory);
        }}
      />
    </section>
  );
}
