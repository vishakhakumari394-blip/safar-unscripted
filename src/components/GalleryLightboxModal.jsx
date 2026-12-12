import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImage from './SafeImage';

export default function GalleryLightboxModal({
  isOpen,
  images,
  activeIndex,
  title,
  onChangeIndex,
  onClose,
}) {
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

  useEffect(() => {
    if (!isOpen || !images || images.length === 0) return;
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, images, onChangeIndex]);

  if (!images || images.length === 0) return null;
  const currentUrl = images[activeIndex] || images[0];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="lightbox-title"
      className="safar-dialog-wide"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFBF2]/15 bg-[#140E24] text-[#FFFBF2] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#FFFBF2]/15 bg-[#140E24] px-5 py-3.5">
          <div>
            <h1 id="lightbox-title" className="font-display text-base font-bold sm:text-lg">
              {title} — Photo Gallery
            </h1>
            <p className="text-xs text-[#F59E0B]">
              Photo {activeIndex + 1} of {images.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photo lightbox"
            className="cursor-pointer rounded-full border border-[#FFFBF2]/15 bg-[#1F1736] p-2 text-[#FFFBF2] transition-colors hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex h-[52vh] items-center justify-center bg-[#140E24] sm:h-[62vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentUrl}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full w-full"
            >
              <SafeImage
                src={currentUrl}
                alt={`${title} gallery image ${activeIndex + 1}`}
                className="h-full w-full object-contain"
              />
            </motion.div>
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 p-2.5 text-[#FFFBF2] backdrop-blur-md transition hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full border border-[#F59E0B]/35 bg-[#1F1736]/75 p-2.5 text-[#FFFBF2] backdrop-blur-md transition hover:bg-gradient-to-r from-[#F59E0B] to-[#E11D74] hover:text-[#FFFBF2]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Thumbnail Strip */}
        <div className="flex items-center justify-center gap-2.5 overflow-x-auto border-t border-[#FFFBF2]/15 bg-[#140E24] px-4 py-3">
          {images.map((imgUrl, idx) => (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`Jump to photo ${idx + 1}`}
              className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                idx === activeIndex
                  ? 'scale-105 border-[#F59E0B]'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <SafeImage
                src={imgUrl}
                alt={`${title} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
