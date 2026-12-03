import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getImageSlot } from '../data/images';

/**
 * Accessible image lightbox with keyboard navigation (Left/Right/Esc),
 * focus trap, focus restoration, touch swipe, and body scroll lock.
 */
export function Lightbox({
  isOpen,
  slots = [],
  currentIndex = 0,
  onIndexChange,
  onClose,
  projectTitle = 'Project',
  openerRef,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const touchStartX = useRef(null);

  const total = slots.length;
  const safeIndex = total > 0 ? ((currentIndex % total) + total) % total : 0;
  const activeSlot = slots[safeIndex];
  const asset = activeSlot ? getImageSlot(activeSlot) : null;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    onIndexChange((safeIndex - 1 + total) % total);
  }, [onIndexChange, safeIndex, total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    onIndexChange((safeIndex + 1) % total);
  }, [onIndexChange, safeIndex, total]);

  const handleClose = useCallback(() => {
    onClose();
    requestAnimationFrame(() => {
      openerRef?.current?.focus();
    });
  }, [onClose, openerRef]);

  // Body scroll lock, keyboard shortcuts, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move initial focus to close button
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, goPrev, goNext, handleClose]);

  if (!isOpen || total === 0) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} gallery lightbox — image ${safeIndex + 1} of ${total}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-charcoal/95 text-ivory backdrop-blur-sm"
    >
      {/* Top bar: counter & close */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-5 border-b border-ivory/10">
        <div className="flex items-center gap-4">
          <span className="label-uppercase text-sand">
            {projectTitle}
          </span>
          <span
            aria-live="polite"
            className="text-xs tracking-[0.18em] text-ivory/80"
          >
            {safeIndex + 1} / {total}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-sand hover:text-sand cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Center image stage */}
      <div
        className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="hidden sm:inline-flex absolute left-4 lg:left-8 z-10 h-12 w-12 items-center justify-center border border-ivory/25 bg-charcoal/70 text-ivory transition-colors hover:border-sand hover:text-sand cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}

        {asset?.ready ? (
          <img
            src={asset.src}
            srcSet={asset.srcSet}
            sizes="92vw"
            width={asset.width}
            height={asset.height}
            alt={asset.alt}
            className="max-h-[75vh] max-w-full w-auto h-auto object-contain select-none"
          />
        ) : (
          <div className="flex h-72 w-full max-w-xl items-center justify-center border border-ivory/20 bg-charcoal text-sand/80">
            <span className="label-uppercase">{activeSlot}</span>
          </div>
        )}

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="hidden sm:inline-flex absolute right-4 lg:right-8 z-10 h-12 w-12 items-center justify-center border border-ivory/25 bg-charcoal/70 text-ivory transition-colors hover:border-sand hover:text-sand cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Bottom bar: caption & mobile nav */}
      <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-t border-ivory/10">
        <p className="text-xs sm:text-sm text-ivory/80 truncate">
          {asset?.alt || activeSlot}
        </p>

        {total > 1 && (
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
