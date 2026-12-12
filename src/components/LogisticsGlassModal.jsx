import { useEffect, useRef } from 'react';
import {
  Activity,
  Briefcase,
  Building2,
  Clock,
  Compass,
  Flag,
  MapPin,
  Mountain,
  Plane,
  Route,
  Train,
  Utensils,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LogisticsGlassModal({ isOpen, onClose, trip }) {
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

  if (!trip) return null;

  const qf = trip.quickFacts;
  const items = [
    { icon: Compass, label: 'Region / State', value: qf.region },
    { icon: Mountain, label: 'Max Altitude / Circuit', value: qf.maxAltitudeOrCircuit },
    { icon: Activity, label: 'Difficulty / Pace', value: qf.difficulty },
    { icon: Clock, label: 'Duration', value: qf.duration },
    { icon: Route, label: 'Trail / Route Type', value: qf.routeType },
    { icon: Building2, label: 'Stay Type', value: qf.stayType },
    { icon: Utensils, label: 'Meals', value: qf.meals },
    { icon: Train, label: 'Nearest Rail Head', value: qf.nearestRailHead },
    { icon: Plane, label: 'Nearest Airport', value: qf.nearestAirport },
    { icon: MapPin, label: 'Pickup Point & Time', value: qf.pickupPointTime },
    { icon: Flag, label: 'Drop Point & Time', value: qf.dropPointTime },
    { icon: Briefcase, label: 'Cloakroom / Storage', value: qf.cloakroomStorage },
  ];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="logistics-modal-title"
      className="safar-dialog-wide"
    >
      <div className="max-h-[90dvh] overflow-y-auto rounded-3xl border border-[#FFFBF2]/15 bg-[#1F1736]/95 p-6 text-[#FFFBF2] shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#FFFBF2]/15 pb-4">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-[#F59E0B] uppercase">
              Full Expedition Specs
            </span>
            <h3 id="logistics-modal-title" className="font-display mt-1 text-2xl font-extrabold">
              12 Logistics — {trip.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close 12 logistics modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#FFFBF2]/15 bg-[#140E24]/70 text-[#FFFBF2] transition hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="rounded-2xl border border-[#FFFBF2]/15 bg-[#140E24]/70 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-bold tracking-wider text-[#F59E0B] uppercase">
                    {item.label}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-snug font-semibold text-[#FFFBF2]">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </dialog>
  );
}
