import React, {useCallback, useEffect, useId, useRef, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';

const STORAGE_KEY = 'hibamalik_holiday_promo_dismissed';
const ETSY_SHOP_URL = 'https://www.etsy.com/shop/HibaStudioCore';

export const HolidayPromoModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;
    const id = window.setTimeout(() => setOpen(true), 520);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const frame = window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        dismiss();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown, true);
      previouslyFocused?.focus?.();
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-6"
      onClick={dismiss}
    >
      <div
        className="absolute inset-0 bg-[#14110e]/48 backdrop-blur-[3px]"
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="holiday-promo-card relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface-solid)] text-[var(--ink)] shadow-[0_24px_70px_var(--shadow-tint)] outline-none"
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#245c42] via-[#c6a15a] to-[#9a3d48]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-12 h-44 w-44 rounded-full bg-[#245c42]/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[#9a3d48]/10 blur-2xl"
        />

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-solid)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative px-6 pt-6 pb-6 sm:px-8 sm:pt-7 sm:pb-7">
          <div className="flex items-center gap-2 pr-10 text-[#245c42] dark:text-[#b7d7c8]">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            >
              <path
                d="M12 2.2 13.7 8.3 20 10 13.7 11.7 12 17.8 10.3 11.7 4 10 10.3 8.3 12 2.2Z"
                fill="currentColor"
              />
              <circle cx="18.5" cy="5.2" r="1.15" fill="#9a3d48" />
            </svg>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em]">
              Seasonal studio note
            </p>
          </div>

          <h2
            id={titleId}
            className="font-display mt-3 pr-6 text-[clamp(30px,6.4vw,40px)] font-medium leading-[1.02] tracking-[-0.045em] [text-wrap:balance]"
          >
            Christmas &amp; New Year&apos;s Eve Sale ✨
          </h2>

          <p
            id={descriptionId}
            className="mt-3 max-w-[36ch] text-[14px] leading-relaxed text-[var(--mute)] sm:text-[15px]"
          >
            HibaStudioCore digital planners and templates, gathered for the
            season. Plan the holidays, close the year gently, and open a new
            one with pages made to be used.
          </p>

          <div className="mt-6 flex flex-col gap-2">
            <a
              href={ETSY_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 text-[14px] font-medium text-[var(--paper)] shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
            >
              Shop on Etsy
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={dismiss}
              className="h-10 rounded-full text-[13px] font-medium text-[var(--mute)] transition-colors hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
