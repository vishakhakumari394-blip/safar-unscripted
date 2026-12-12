import { useEffect, useRef } from 'react';
import { CheckCircle2, Download, FileText, PhoneCall, ShieldAlert, X } from 'lucide-react';

export default function OfflinePackModal({ isOpen, onClose, trip, offlinePack }) {
  const dialogRef = useRef(null);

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

  if (!trip || !offlinePack) return null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="offline-pack-title"
      className="safar-dialog"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736] text-[#FFFBF2] shadow-2xl">
        <div className="border-b border-[#FFFBF2]/15 bg-[#140E24] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/60">
                <FileText className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
              </span>
              <div>
                <h1 id="offline-pack-title" className="font-display text-lg font-extrabold text-[#FFFBF2]">
                  Offline Travel Pack — {trip.title}
                </h1>
                <p className="text-xs text-[#D8D0E8]">
                  Zero-signal survival summary • Save or print before departure
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close offline travel pack modal"
              className="cursor-pointer rounded-full p-1.5 text-[#D8D0E8] hover:bg-[#1F1736]/75 hover:text-[#FFFBF2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="max-h-[70dvh] space-y-5 overflow-y-auto p-6">
          {/* 1. Offline Route Summary */}
          <div>
            <h2 className="font-display text-sm font-bold tracking-wider text-[#F59E0B] uppercase">
              1. Offline Route Summary ({trip.duration})
            </h2>
            <div className="mt-2.5 space-y-2">
              {trip.itinerary.map((step) => (
                <div
                  key={step.day}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/70 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-[#F59E0B]">{step.day}:</span>{' '}
                    <span className="font-semibold text-[#FFFBF2]">{step.title}</span>
                  </div>
                  <span className="font-semibold text-[#F59E0B]">
                    {step.altitudeOrStop} • {step.distanceKm}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Emergency Escalation Numbers */}
          <div>
            <h2 className="font-display flex items-center gap-1.5 text-sm font-bold tracking-wider text-[#F59E0B] uppercase">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              2. Emergency Escalation Numbers
            </h2>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {offlinePack.emergencyNumbers.map((em) => (
                <div
                  key={em.role}
                  className="rounded-xl border border-[#FFFBF2]/15 bg-[#140E24] px-3.5 py-2.5 text-xs"
                >
                  <p className="font-semibold text-[#D8D0E8]">{em.role}</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-[#F59E0B]">{em.number}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Standardized Pre-Departure Checklist */}
          <div>
            <h2 className="font-display flex items-center gap-1.5 text-sm font-bold tracking-wider text-[#F59E0B] uppercase">
              <ShieldAlert className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              3. Pre-Departure Offline Checklist
            </h2>
            <ul className="mt-2.5 space-y-2 text-xs text-[#D8D0E8]">
              {offlinePack.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-[#FFFBF2]/15 bg-[#140E24]/65 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#FFFBF2]/15 bg-[#140E24] px-6 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#F59E0B]/35 bg-[#140E24]/70 px-4 py-2 text-xs font-bold text-[#FFFBF2] hover:border-[#F59E0B]"
          >
            <Download className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#E11D74] px-5 py-2 text-xs font-bold text-[#FFFBF2] hover:from-[#E11D74] hover:to-[#FACC15]"
          >
            Close Preview
          </button>
        </div>
      </div>
    </dialog>
  );
}
