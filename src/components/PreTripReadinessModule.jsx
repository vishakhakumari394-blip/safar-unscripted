import { useEffect, useState } from 'react';
import {
  Activity,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldAlert,
  UserPlus,
  Users,
} from 'lucide-react';
import SectionTitle from './SectionTitle';

export default function PreTripReadinessModule({ trip, trustData, studentUser }) {
  const [joinedPeerGroup, setJoinedPeerGroup] = useState(false);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setJoinedPeerGroup(false);
    setAnswers({});
  }, [trip.id]);

  const questions = trustData.readinessQuestions || [];
  const answeredCount = Object.keys(answers).length;
  const totalScore = Object.values(answers).reduce(
    (acc, idx) => acc + (idx === 0 ? 2 : idx === 1 ? 1 : 0),
    0
  );

  let readinessBadge = null;
  if (answeredCount === questions.length && questions.length > 0) {
    if (totalScore >= 5) {
      readinessBadge = {
        label: 'Trail Ready',
        tone: 'bg-[#1F1736]/75 border-[#F59E0B]/35 text-[#FFFBF2]',
        advice: `Matched for ${trip.title}. Join the peer call for final gear check.`,
      };
    } else if (totalScore >= 3) {
      readinessBadge = {
        label: 'Light Prep Advised',
        tone: 'bg-[#F59E0B]/15 border-[#F59E0B]/35 text-[#F59E0B]',
        advice: 'Add 3× weekly stairs/brisk walks before departure.',
      };
    } else {
      readinessBadge = {
        label: '2–3 Week Conditioning',
        tone: 'bg-[#F59E0B]/15 border-[#F59E0B]/35 text-[#FFFBF2]',
        advice: 'Build steady cardio stamina with your cohort lead.',
      };
    }
  }

  return (
    <section
      id="sec-readiness"
      className="scroll-mt-36 grid grid-cols-1 gap-6 md:grid-cols-2"
    >
      {/* Campus Cohort Card */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full bg-[#1F1736]/75 blur-3xl"
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#140E24]/60 px-3 py-1 text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase">
            <Users className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            Pre-Trip Peer Call
          </span>
          <div className="mt-3">
            <SectionTitle lead="Campus" accent="Icebreaker" className="text-xl sm:text-2xl" />
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#D8D0E8]">
            {trustData.campusMeetup.title}
          </p>

          <div className="mt-4 space-y-2 rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/60 p-4 text-xs">
            <p className="flex items-center gap-2 font-semibold text-[#FFFBF2]">
              <Calendar className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <span>{trustData.campusMeetup.dateTime}</span>
            </p>
            <p className="flex items-center gap-2 text-[#D8D0E8]">
              <MapPin className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              <span>{trustData.campusMeetup.format}</span>
            </p>
            <p className="font-bold text-[#F59E0B]">
              {trustData.campusMeetup.peersRsvped + (joinedPeerGroup ? 1 : 0)} Peers RSVP’d
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-5">
          {joinedPeerGroup ? (
            <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#1F1736]/75 p-3.5 text-xs text-[#FFFBF2]">
              <div className="flex items-center gap-2 font-bold text-[#F59E0B]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Joined {trip.title} Peer Group!</span>
              </div>
              <p className="mt-1 text-[11px] text-[#D8D0E8]">
                Invite sent to {studentUser ? studentUser.email : 'your student inbox'}.
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setJoinedPeerGroup(true)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-3 text-xs font-extrabold text-[#FFFBF2] shadow-md transition hover:from-[#E11D74] hover:to-[#FACC15]"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Join Peer Group</span>
            </button>
          )}
        </div>
      </div>

      {/* 3-Question Fitness Self-Check */}
      <div className="flex flex-col justify-between rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/75 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase">
            <Activity className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            Quick Self-Check
          </span>
          <div className="mt-2">
            <SectionTitle lead="Readiness" accent="Check" className="text-xl sm:text-2xl" />
          </div>

          <div className="mt-4 space-y-3.5">
            {questions.map((item, qIdx) => (
              <div key={item.q}>
                <p className="text-xs font-bold text-[#FFFBF2]">
                  {qIdx + 1}. {item.q}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {item.options.map((opt, oIdx) => {
                    const selected = answers[qIdx] === oIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#E11D74] text-[#FFFBF2]'
                            : 'border-[#FFFBF2]/15 bg-[#140E24]/60 text-[#D8D0E8] hover:border-[#F59E0B]/50 hover:text-[#FFFBF2]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {readinessBadge && (
            <div className={`mt-4 rounded-xl border p-3 text-xs ${readinessBadge.tone}`}>
              <p className="font-extrabold">{readinessBadge.label}</p>
              <p className="mt-0.5 text-[11px] opacity-90">{readinessBadge.advice}</p>
            </div>
          )}
        </div>

        <div className="mt-4 rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-3 text-[11px] text-[#D8D0E8]">
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <p className="font-semibold text-[#FFFBF2]">
              {trustData.isHighAltitudeTrek
                ? 'Mandatory pulse-ox & acclimatization check at basecamp.'
                : 'Inform trek leads of asthma, BP, or joint history ahead of travel.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
