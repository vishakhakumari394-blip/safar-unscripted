import { useEffect, useRef, useState } from 'react';
import { MessageSquarePlus, Star, X } from 'lucide-react';
import { TRAVELLER_TYPES, TRIPS } from '../data/tripsData';

export default function ShareStoryModal({ isOpen, onClose, onAddStory, studentUser }) {
  const dialogRef = useRef(null);
  const [studentName, setStudentName] = useState(studentUser?.name || '');
  const [college, setCollege] = useState(studentUser?.college || '');
  const [tripId, setTripId] = useState(TRIPS[0].id);
  const [travellerType, setTravellerType] = useState(TRAVELLER_TYPES[0]);
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [story, setStory] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (studentUser) {
      setStudentName((p) => p || studentUser.name);
      setCollege((p) => p || studentUser.college);
    }
  }, [studentUser]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setError('');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!studentName.trim() || !college.trim() || !headline.trim() || !story.trim()) {
      setError('Please complete your name, college, headline, and story.');
      return;
    }

    const matchedTrip = TRIPS.find((t) => t.id === tripId) || TRIPS[0];
    onAddStory({
      id: `st-${Date.now()}`,
      studentName: studentName.trim(),
      college: college.trim(),
      tripId: matchedTrip.id,
      tripTitle: matchedTrip.title,
      travellerType,
      rating,
      headline: headline.trim(),
      story: story.trim(),
      dateLabel: 'Verified Student',
    });

    setHeadline('');
    setStory('');
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="share-story-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        <div className="border-b border-[#FFFBF2]/15 bg-[#140E24] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/60">
                <MessageSquarePlus className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </span>
              <div>
                <h1 id="share-story-title" className="font-display text-lg font-extrabold text-[#FFFBF2]">
                  Share Your Unscripted Story
                </h1>
                <p className="text-xs text-[#D8D0E8]">
                  Help fellow students choose confidently from our 9 journeys
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close story modal"
              className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[75dvh] space-y-3.5 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="story-name"
                className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
              >
                Your Name
              </label>
              <input
                id="story-name"
                type="text"
                autoFocus
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Kabir Sharma"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="story-college"
                className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
              >
                College / University
              </label>
              <input
                id="story-college"
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g., IIT Delhi / DU"
                className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="story-destination"
                className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
              >
                Destination (9 Journeys Only)
              </label>
              <select
                id="story-destination"
                value={tripId}
                onChange={(e) => setTripId(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3 py-2.5 text-sm font-semibold text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
              >
                {TRIPS.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#140E24] text-[#FFFBF2]">
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="story-type"
                className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
              >
                Traveller Type
              </label>
              <select
                id="story-type"
                value={travellerType}
                onChange={(e) => setTravellerType(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3 py-2.5 text-sm font-semibold text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
              >
                {TRAVELLER_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#140E24] text-[#FFFBF2]">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="mb-1 block text-xs font-semibold text-[#D8D0E8]">Rating</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="cursor-pointer rounded-lg p-1 hover:bg-[#F59E0B]/15"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= rating ? 'fill-[#FACC15] text-[#F59E0B]' : 'text-[#FFFBF2]/40'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="story-headline"
              className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
            >
              Story Headline
            </label>
            <input
              id="story-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g., Sunrise at 13,800 ft with zero hidden costs"
              className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="story-body"
              className="mb-1 block text-xs font-semibold text-[#D8D0E8]"
            >
              Your Experience
            </label>
            <textarea
              id="story-body"
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Share stay quality, peer cohort vibe, and tips..."
              className="w-full rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/80 px-3.5 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#D8D0E8]/60 focus:border-[#F59E0B] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/15 px-3 py-2 text-xs font-medium text-[#F59E0B]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-4 py-3 text-sm font-bold text-[#FFFBF2] shadow-md hover:from-[#E11D74] hover:to-[#FACC15]"
          >
            Publish Verified Story
          </button>
        </form>
      </div>
    </dialog>
  );
}
