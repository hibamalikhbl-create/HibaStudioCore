import React, {useEffect} from 'react';
import {ArrowUpRight, BookOpen, X} from 'lucide-react';
import {
  GUMROAD_AVATAR_URL,
  GUMROAD_PROFILE_URL,
  ProductEdition,
} from '../data/products';

interface CatalogOrderDrawerProps {
  open: boolean;
  products: ProductEdition[];
  onClose: () => void;
  onInspectBook: (index: number) => void;
}

export const CatalogOrderDrawer: React.FC<CatalogOrderDrawerProps> = ({
  open,
  products,
  onClose,
  onInspectBook,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const liveCount = products.filter((p) => p.liveOnGumroad).length;

  return (
    <div
      className="fixed inset-0 z-80 bg-black/45 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Hiba Malik Gumroad storefront order and catalog details"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[540px] h-full bg-[var(--paper)] text-[var(--ink)] border-l border-[var(--line)] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-[var(--line)] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={GUMROAD_AVATAR_URL}
              alt="Hiba Malik"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[var(--line)] shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-display font-semibold text-[18px] tracking-tight truncate">
                @hibamalik3 Storefront Order
              </h2>
              <p className="text-[12px] text-[var(--mute)] truncate">
                {liveCount} live on Gumroad (#01–#04) · {products.length} total editions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close storefront order drawer"
            className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center hover:border-[var(--ink)]/40 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ordered product list */}
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--line)] px-5 sm:px-7">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="py-4 flex items-start gap-3.5"
            >
              <span className="text-[12px] font-medium tabular-nums text-[var(--mute)] w-6 pt-1 shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInspectBook(index);
                }}
                aria-label={`Inspect ${product.shortTitle} in 3D`}
                className="w-12 h-16 rounded-[4px] overflow-hidden border border-black/15 shrink-0 hover:scale-105 transition-transform"
                style={{backgroundColor: product.coverColor}}
              >
                <img
                  src={product.image}
                  alt={product.shortTitle}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    product.coverFit === 'portrait'
                      ? 'object-cover'
                      : 'object-contain bg-white p-0.5'
                  }`}
                />
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--mute)]">
                      {product.liveOnGumroad
                        ? `Live on Gumroad · /l/${product.slug}`
                        : product.isFree
                          ? 'Free Gift · Creator Pack'
                          : `${product.category} · Studio`}
                    </div>
                    <h3 className="font-display font-semibold text-[15px] leading-snug text-[var(--ink)] mt-0.5">
                      {product.title}
                    </h3>
                  </div>

                  <span
                    className={`text-[14px] font-semibold tabular-nums shrink-0 ${
                      product.isFree
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[var(--ink)]'
                    }`}
                  >
                    {product.isFree ? 'Free' : product.price}
                  </span>
                </div>

                <p className="text-[12px] text-[var(--mute)] mt-1 leading-relaxed">
                  {product.pagesLabel} · {product.compatibility} ·{' '}
                  {product.gallery.length} sheet
                  {product.gallery.length === 1 ? '' : 's'}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] font-medium">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectBook(index);
                    }}
                    className="inline-flex items-center gap-1 text-[var(--ink)] hover:opacity-70 transition-opacity"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Inspect 3D &amp; Sheets</span>
                  </button>

                  <a
                    href={product.gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--mute)] hover:text-[var(--ink)] transition-colors"
                  >
                    <span>
                      {product.liveOnGumroad
                        ? 'Open Gumroad Listing'
                        : 'Visit @hibamalik3'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-[var(--line)] flex items-center justify-between gap-3 shrink-0 bg-[var(--surface)]">
          <span className="text-[12px] text-[var(--mute)]">
            Synced with hibamalik3.gumroad.com
          </span>
          <a
            href={GUMROAD_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[12px] font-medium inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity shrink-0"
          >
            <span>Open Gumroad Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </aside>
    </div>
  );
};
