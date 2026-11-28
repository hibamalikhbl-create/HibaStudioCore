import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Bookmark,
  Expand,
  X,
} from 'lucide-react';
import {GUMROAD_PROFILE_URL, ProductEdition} from '../data/products';

interface FocusPanelProps {
  product: ProductEdition;
  activeIndex: number;
  totalActive: number;
  isCoverOpen: boolean;
  isOnShelf: boolean;
  onToggleCover: () => void;
  onAddToShelf: (btnEl: HTMLButtonElement | null) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const FocusPanel: React.FC<FocusPanelProps> = ({
  product,
  activeIndex,
  totalActive,
  isCoverOpen,
  isOnShelf,
  onToggleCover,
  onAddToShelf,
  onClose,
  onPrev,
  onNext,
}) => {
  const [selectedSheetIdx, setSelectedSheetIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedSheetIdx(0);
    setLightboxOpen(false);
  }, [product.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        e.preventDefault();
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        e.stopImmediatePropagation();
        e.preventDefault();
        setSelectedSheetIdx((i) => (i + 1) % product.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopImmediatePropagation();
        e.preventDefault();
        setSelectedSheetIdx(
          (i) => (i - 1 + product.gallery.length) % product.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen, product.gallery.length]);

  const currentSheet = product.gallery[selectedSheetIdx] || product.gallery[0];

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {/* Close button top left */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close product focus view"
        className="pointer-events-auto fixed top-5 left-5 sm:top-7 sm:left-7 z-50 w-11 h-11 rounded-full bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center shadow-lg hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Side panel (desktop left: 56%) / bottom sheet (mobile <760px) */}
      <aside
        key={product.id}
        className="pointer-events-auto fixed left-4 right-4 bottom-16 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-[55%] md:right-8 lg:right-14 max-w-[560px] max-h-[60vh] md:max-h-[88vh] overflow-y-auto focus-stagger bg-[var(--surface)]/92 md:bg-transparent backdrop-blur-md md:backdrop-blur-none p-4 sm:p-5 md:p-0 rounded-2xl md:rounded-none border border-[var(--line)] md:border-none"
      >
        <div className="text-[12px] uppercase tracking-[0.14em] font-medium text-[var(--mute)] flex items-center gap-2 flex-wrap">
          <span>
            {product.liveOnGumroad && product.gumroadOrder
              ? `Live on Gumroad · #0${product.gumroadOrder}`
              : `${product.category} · ${product.year} Edition`}
          </span>
          {product.isFree && (
            <span className="font-bold text-emerald-700 dark:text-emerald-400 tracking-[0.12em]">
              · Free Download
            </span>
          )}
        </div>

        <h2 className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--ink)] mt-1.5 text-[24px] md:text-[clamp(28px,3vw,42px)]">
          {product.title}
        </h2>

        <p className="text-[13px] md:text-[14px] text-[var(--mute)] mt-1.5">
          by {product.creator} ·{' '}
          <a
            href={GUMROAD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
          >
            {product.handle}
          </a>
          {product.liveOnGumroad && (
            <span className="ml-1.5 opacity-80">
              · gumroad.com/l/{product.slug}
            </span>
          )}
        </p>

        {/* Hairline meta row */}
        <div className="grid grid-cols-3 gap-3 py-2.5 md:py-3 my-3 md:my-4 border-y border-[var(--line)]">
          <div>
            <div className="text-[11px] text-[var(--mute)] uppercase tracking-wider">
              What&apos;s Inside
            </div>
            <div className="text-[13px] md:text-[14px] font-medium text-[var(--ink)] mt-0.5 tabular-nums truncate">
              {product.pagesLabel}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--mute)] uppercase tracking-wider">
              Compatibility
            </div>
            <div className="text-[13px] md:text-[14px] font-medium text-[var(--ink)] mt-0.5 truncate">
              {product.compatibility}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--mute)] uppercase tracking-wider">
              Price · Rating
            </div>
            <div className="text-[13px] md:text-[14px] font-semibold text-[var(--ink)] mt-0.5 tabular-nums">
              <span
                className={
                  product.isFree
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : ''
                }
              >
                {product.isFree ? 'Free ($0)' : product.price}
              </span>{' '}
              · {product.rating}★
            </div>
          </div>
        </div>

        {/* Description note */}
        <p className="hidden md:block text-[14px] leading-[1.55] text-[var(--ink)]/85 mb-3">
          {product.note}
        </p>

        {/* Detailed What's Included List */}
        {product.highlights.length > 0 && (
          <ul className="hidden md:grid grid-cols-1 gap-1.5 mb-4 text-[13px] text-[var(--ink)]/80">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 mt-1 shrink-0 text-[var(--mute)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Full Rightful Images Gallery Strip */}
        {product.gallery.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-[var(--mute)]">
                Full Artwork &amp; Sheets ({product.gallery.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="text-[12px] font-medium text-[var(--ink)] hover:opacity-75 inline-flex items-center gap-1 transition-opacity"
              >
                <Expand className="w-3.5 h-3.5" />
                <span>View full size</span>
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {product.gallery.map((sheet, idx) => {
                const selected = idx === selectedSheetIdx;
                return (
                  <button
                    key={sheet.src}
                    type="button"
                    onClick={() => {
                      setSelectedSheetIdx(idx);
                      setLightboxOpen(true);
                    }}
                    title={`${sheet.label} — click to view full image`}
                    className={`group relative shrink-0 w-20 h-16 md:w-24 md:h-[74px] rounded-lg overflow-hidden border bg-white transition-all p-1 ${
                      selected
                        ? 'border-[var(--ink)] ring-2 ring-[var(--ink)]/20'
                        : 'border-[var(--line)] hover:border-[var(--ink)]/45'
                    }`}
                  >
                    <img
                      src={sheet.src}
                      alt={sheet.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
            {currentSheet && (
              <div className="text-[11px] text-[var(--mute)] mt-1 truncate">
                {currentSheet.label}
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={product.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[13px] md:text-[14px] font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <span>
              {product.isFree
                ? 'Get Free on Gumroad'
                : product.liveOnGumroad
                  ? 'Buy on Gumroad'
                  : 'View Store on Gumroad'}
            </span>
            <span className="tabular-nums opacity-80">
              {product.isFree ? 'Free' : product.price}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onToggleCover}
            className="h-11 px-4 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-[13px] md:text-[14px] font-medium inline-flex items-center gap-2 hover:border-[var(--ink)]/40 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {product.objectType === 'sticker-sheet'
                ? isCoverOpen
                  ? 'Back to Sheet 1'
                  : 'Peel to Sheet 2'
                : isCoverOpen
                  ? 'Close cover'
                  : 'Preview inside'}
            </span>
          </button>

          <button
            type="button"
            onClick={(e) => onAddToShelf(e.currentTarget)}
            className={`h-11 px-4 rounded-full text-[13px] md:text-[14px] font-medium inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
              isOnShelf
                ? 'bg-emerald-600 text-white border border-emerald-600'
                : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]/40'
            }`}
          >
            {isOnShelf ? (
              <>
                <Check className="w-4 h-4" />
                <span>On your shelf</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save to shelf</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Prev / Next controls at bottom center */}
      <div className="pointer-events-auto fixed bottom-4 md:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous edition"
          className="w-10 h-10 rounded-full bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] flex items-center justify-center hover:border-[var(--ink)]/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-[12px] font-medium text-[var(--mute)] tabular-nums px-1">
          {activeIndex + 1} / {totalActive}
        </span>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next edition"
          className="w-10 h-10 rounded-full bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] flex items-center justify-center hover:border-[var(--ink)]/40 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Full Uncropped Sheet Lightbox */}
      {lightboxOpen && currentSheet && (
        <div
          className="pointer-events-auto fixed inset-0 z-90 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.shortTitle} — ${currentSheet.label}`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-size sheet viewer"
            className="fixed top-5 right-5 sm:top-7 sm:right-7 w-11 h-11 rounded-full bg-white text-[#141414] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-[92vw] max-h-[76vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentSheet.src}
              alt={currentSheet.label}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[76vh] object-contain rounded-xl bg-white shadow-2xl"
            />
          </div>

          <div
            className="mt-4 flex items-center gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {product.gallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedSheetIdx(
                    (i) =>
                      (i - 1 + product.gallery.length) % product.gallery.length
                  )
                }
                aria-label="Previous sheet"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="text-center">
              <div className="text-[13px] font-medium">
                {currentSheet.label}
              </div>
              {product.gallery.length > 1 && (
                <div className="text-[11px] text-white/70 tabular-nums mt-0.5">
                  {selectedSheetIdx + 1} / {product.gallery.length}
                </div>
              )}
            </div>
            {product.gallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedSheetIdx((i) => (i + 1) % product.gallery.length)
                }
                aria-label="Next sheet"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
