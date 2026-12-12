import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  Calendar,
  CheckCircle2,
  Compass,
  Mountain,
  RotateCcw,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import {
  DIETARY_PREFERENCES,
  TRIPS,
  WIZARD_TRIP_PROFILES,
  WIZARD_VIBES,
} from '../data/tripsData';
import EditorialMotionBackdrop from './EditorialMotionBackdrop';
import SafeImage from './SafeImage';
import SectionTitle from './SectionTitle';

const DURATION_OPTIONS = [
  { id: 'any', label: 'Any Duration (4–14 Days)' },
  { id: 'short', label: 'Short Escape (4 Days)' },
  { id: 'mid', label: 'Mid-Length (6–8 Days)' },
  { id: 'grand', label: 'Grand Circuit (11–14 Days)' },
];

const GROUP_PREFERENCES = [
  { id: 'campus-cohort', label: 'Campus Cohort', hint: 'Travel with mixed verified college peers' },
  { id: 'women-only', label: 'Women-Only Batch', hint: 'Female trip lead & women-only squad' },
  { id: 'solo-beginner', label: 'Solo Beginner-Friendly', hint: 'Gentle pacing & easy buddy pairing' },
];

const GEAR_OPTIONS = [
  { id: 'own', label: 'I Have My Own Gear' },
  { id: 'rental', label: 'Need Rental Kit at Base' },
  { id: 'essentials', label: 'Only Essentials / Undecided' },
];

export default function PlanTripWizard({ onSelectTrip }) {
  const [step, setStep] = useState(1);
  const [vibe, setVibe] = useState('snow-trek');
  const [maxBudget, setMaxBudget] = useState(20000);
  const [durationPref, setDurationPref] = useState('any');
  const [groupPref, setGroupPref] = useState('campus-cohort');
  const [gearPref, setGearPref] = useState('rental');
  const [dietaryPref, setDietaryPref] = useState(DIETARY_PREFERENCES[0]);

  const recommendations = useMemo(() => {
    const scored = TRIPS.map((trip) => {
      const profile = WIZARD_TRIP_PROFILES[trip.id];
      let score = 0;
      const reasons = [];

      if (profile.vibes.includes(vibe)) {
        score += 45;
        const vibeObj = WIZARD_VIBES.find((v) => v.id === vibe);
        if (vibeObj) reasons.push(vibeObj.label);
      }

      if (trip.basePrice <= maxBudget) {
        score += 25;
        reasons.push('Within Budget');
      } else {
        score -= Math.min(20, Math.round((trip.basePrice - maxBudget) / 1000) * 3);
      }

      if (durationPref === 'any' || profile.durationBucket === durationPref) {
        score += 15;
        if (durationPref !== 'any') reasons.push(`${trip.duration} Fit`);
      }

      if (groupPref === 'women-only' && profile.womenOnlyReady) {
        score += 10;
        reasons.push('Women-Only Batches');
      } else if (groupPref === 'solo-beginner' && profile.soloBeginnerFriendly) {
        score += 15;
        reasons.push('Beginner-Friendly');
      } else if (groupPref === 'campus-cohort') {
        score += 10;
        reasons.push('Active Campus Cohort');
      }

      return { trip, score, reasons };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [vibe, maxBudget, durationPref, groupPref]);

  const handleReset = () => {
    setStep(1);
    setVibe('snow-trek');
    setMaxBudget(20000);
    setDurationPref('any');
    setGroupPref('campus-cohort');
    setGearPref('rental');
    setDietaryPref(DIETARY_PREFERENCES[0]);
  };

  return (
    <section
      id="plan-your-trip"
      className="bg-mist-slate relative overflow-hidden py-16 sm:py-22"
    >
      <EditorialMotionBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Context & Progress Rail */}
            <div className="flex flex-col justify-between border-b border-[#FFFBF2]/15 bg-[#140E24] p-8 text-[#FFFBF2] sm:p-10 lg:col-span-4 lg:border-r lg:border-b-0">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-3 py-1 text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  Plan Your Trip
                </span>
                <div className="mt-4">
                  <SectionTitle
                    lead="Match Your"
                    accent="Journey"
                    subtitle="4 quick taps across our 9 verified escapes."
                    className="text-3xl"
                  />
                </div>

                {/* Stepper */}
                <ol className="mt-8 space-y-3">
                  {[
                    { num: 1, title: 'Vibe' },
                    { num: 2, title: 'Budget & Days' },
                    { num: 3, title: 'Squad Style' },
                    { num: 4, title: 'Gear & Meals' },
                  ].map((s) => {
                    const isCurrent = step === s.num;
                    const isDone = step > s.num;
                    return (
                      <li key={s.num}>
                        <button
                          type="button"
                          onClick={() => setStep(s.num)}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                            isCurrent
                              ? 'bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md shadow-[#E11D74]/30'
                              : isDone
                                ? 'bg-[#1F1736]/75 text-[#FFFBF2] hover:bg-[#1F1736]'
                                : 'text-[#D8D0E8] hover:bg-[#1F1736]/75'
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                              isCurrent
                                ? 'bg-[#140E24] text-[#F59E0B]'
                                : isDone
                                  ? 'bg-[#FFFBF2] text-[#140E24]'
                                  : 'bg-[#1F1736]/75 text-[#FFFBF2]'
                            }`}
                          >
                            {isDone ? '✓' : s.num}
                          </span>
                          <span>{s.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-8 rounded-2xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-4 text-xs text-[#D8D0E8]">
                {dietaryPref} • Max <strong className="text-[#F59E0B]">₹{maxBudget.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            {/* Right Interactive Wizard Panel */}
            <div className="flex flex-col justify-between p-8 text-[#FFFBF2] sm:p-10 lg:col-span-8">
              {step === 1 && (
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                    Step 1 of 4
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FFFBF2]">
                    Pick Your Vibe
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {WIZARD_VIBES.map((item) => {
                      const active = vibe === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setVibe(item.id)}
                          className={`cursor-pointer rounded-2xl border p-5 text-left transition-all hover:-translate-y-0.5 ${
                            active
                              ? 'border-[#F59E0B] bg-[#F59E0B]/15 ring-2 ring-[#F59E0B]/30'
                              : 'border-[#FFFBF2]/15 bg-[#140E24]/65 hover:border-[#F59E0B]/35'
                          }`}
                        >
                          <p className="font-display text-base font-bold text-[#FFFBF2]">
                            {item.label}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#D8D0E8]">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                    Step 2 of 4
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FFFBF2]">
                    Set your student budget &amp; duration
                  </h3>

                  <div className="mt-6 space-y-6">
                    <div className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/65 p-5">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="wizard-budget"
                          className="text-xs font-bold tracking-wider text-[#D8D0E8] uppercase"
                        >
                          Target Budget Per Student
                        </label>
                        <span className="font-display text-xl font-extrabold text-[#F59E0B]">
                          Up to ₹{maxBudget.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <input
                        id="wizard-budget"
                        type="range"
                        min="6000"
                        max="28000"
                        step="500"
                        value={maxBudget}
                        onChange={(e) => setMaxBudget(Number(e.target.value))}
                        className="mt-4 w-full accent-[#E11D74]"
                      />
                      <div className="mt-1.5 flex justify-between text-[11px] font-medium text-[#D8D0E8]">
                        <span>₹6,000</span>
                        <span>₹15,000</span>
                        <span>₹28,000</span>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
                        Preferred Trip Duration
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {DURATION_OPTIONS.map((opt) => {
                          const active = durationPref === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setDurationPref(opt.id)}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors ${
                                active
                                  ? 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md shadow-[#E11D74]/30'
                                  : 'border-[#FFFBF2]/15 bg-[#140E24]/65 text-[#FFFBF2] hover:border-[#F59E0B]/35'
                              }`}
                            >
                              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                    Step 3 of 4
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FFFBF2]">
                    How do you want to travel?
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-4">
                    {GROUP_PREFERENCES.map((grp) => {
                      const active = groupPref === grp.id;
                      return (
                        <button
                          key={grp.id}
                          type="button"
                          onClick={() => setGroupPref(grp.id)}
                          className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all ${
                            active
                              ? 'border-[#F59E0B] bg-[#F59E0B]/15 ring-2 ring-[#F59E0B]/25'
                              : 'border-[#FFFBF2]/15 bg-[#140E24]/65 hover:border-[#F59E0B]/35'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#F59E0B]">
                              <Users className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                              <p className="font-display text-base font-bold text-[#FFFBF2]">
                                {grp.label}
                              </p>
                              <p className="text-xs text-[#D8D0E8]">{grp.hint}</p>
                            </div>
                          </div>
                          {active && (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
                    Step 4 of 4
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FFFBF2]">
                    Gear rental &amp; dietary needs
                  </h3>

                  <div className="mt-6 space-y-6">
                    <div>
                      <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
                        <Backpack className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                        Gear / Travel Essentials Preference
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {GEAR_OPTIONS.map((g) => {
                          const active = gearPref === g.id;
                          return (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() => setGearPref(g.id)}
                              className={`cursor-pointer rounded-xl border px-4 py-3 text-left text-xs font-bold transition-colors ${
                                active
                                  ? 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2] shadow-md shadow-[#E11D74]/30'
                                  : 'border-[#FFFBF2]/15 bg-[#140E24]/65 text-[#FFFBF2] hover:border-[#F59E0B]/35'
                              }`}
                            >
                              {g.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="wizard-dietary"
                        className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D8D0E8] uppercase"
                      >
                        <Utensils className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                        Dietary Preference
                      </label>
                      <select
                        id="wizard-dietary"
                        value={dietaryPref}
                        onChange={(e) => setDietaryPref(e.target.value)}
                        className="mt-2 w-full cursor-pointer rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/85 px-4 py-3 text-sm font-semibold text-[#FFFBF2] focus:border-[#F59E0B] focus:outline-none"
                      >
                        {DIETARY_PREFERENCES.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#140E24] text-[#FFFBF2]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#D8D0E8] uppercase">
                        Your Curated Matches (9 Journeys)
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FFFBF2]">
                        Recommended Trips
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FFFBF2]/15 bg-[#140E24]/75 px-3.5 py-1.5 text-xs font-bold text-[#FFFBF2] hover:border-[#F59E0B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retake Wizard
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {recommendations.map(({ trip, reasons }, idx) => (
                      <div
                        key={trip.id}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/70 transition-all duration-200 hover:-translate-y-1 hover:border-[#F59E0B]/55 hover:shadow-xl"
                      >
                        <div>
                          <div className="relative h-32 overflow-hidden">
                            <SafeImage
                              src={trip.heroImage}
                              alt={trip.title}
                              loading="lazy"
                              width="600"
                              height="400"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <span className="absolute top-2.5 left-2.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-2.5 py-0.5 text-[10px] font-bold text-[#FFFBF2] shadow-sm">
                              #{idx + 1} Match
                            </span>
                          </div>
                          <div className="p-4">
                            <p className="font-display text-base font-extrabold text-[#FFFBF2]">
                              {trip.title}
                            </p>
                            <p className="mt-0.5 text-[11px] font-semibold text-[#D8D0E8]">
                              {trip.duration} • {trip.scopeBadge}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-1">
                              {reasons.slice(0, 3).map((r) => (
                                <span
                                  key={r}
                                  className="rounded-full border border-[#FFFBF2]/15 bg-[#1F1736]/75 px-2 py-0.5 text-[10px] font-bold text-[#F59E0B]"
                                >
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-[#FFFBF2]/15 p-4">
                          <p className="font-display text-lg font-extrabold text-[#FFFBF2]">
                            ₹{trip.basePrice.toLocaleString('en-IN')}{' '}
                            <span className="text-[11px] font-semibold text-[#D8D0E8]">+ 5% GST</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => onSelectTrip(trip.id)}
                            className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-3 py-2 text-xs font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
                          >
                            <span>View Full Itinerary</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-[#FFFBF2]/15 pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/70 px-4 py-2.5 text-xs font-bold text-[#FFFBF2] hover:bg-[#1F1736]/75"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8D0E8]">
                    <Compass className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                    Takes 20 seconds
                  </span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-6 py-2.5 text-xs font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : step === 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-6 py-2.5 text-xs font-bold text-[#FFFBF2] shadow-md shadow-[#E11D74]/30 transition-colors hover:from-[#E11D74] hover:to-[#FACC15] hover:text-[#140E24]"
                  >
                    <Mountain className="h-4 w-4" aria-hidden="true" />
                    <span>Show Matching Trips</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer text-xs font-bold text-[#F59E0B] hover:text-[#FFFBF2]"
                  >
                    Adjust Preferences
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
