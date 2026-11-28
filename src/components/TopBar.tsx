import React, {useEffect, useRef, useState} from 'react';
import {
  Bookmark,
  ListOrdered,
  Moon,
  Search,
  Sun,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {GUMROAD_PROFILE_URL, ProductEdition} from '../data/products';

interface TopBarProps {
  totalCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchResults: ProductEdition[];
  onSelectBook: (index: number) => void;
  allProducts: ProductEdition[];
  shelfIds: string[];
  shelfBump: boolean;
  shelfButtonRef: React.RefObject<HTMLButtonElement | null>;
  isDark: boolean;
  onToggleTheme: () => void;
  isFocusMode: boolean;
  onOpenOrderDrawer: () => void;
}

function normalizeText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function HighlightMatch({text, query}: {text: string; query: string}) {
  if (!query.trim()) return <>{text}</>;
  const normText = normalizeText(text);
  const normQuery = normalizeText(query.trim());
  const idx = normText.indexOf(normQuery);
  if (idx === -1) return <>{text}</>;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.trim().length);
  const after = text.slice(idx + query.trim().length);

  return (
    <>
      {before}
      <mark className="bg-[var(--highlight)] text-[var(--accent-ink)] rounded-[2px] px-0.5">
        {match}
      </mark>
      {after}
    </>
  );
}

export const TopBar: React.FC<TopBarProps> = ({
  totalCount,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectBook,
  allProducts,
  shelfIds,
  shelfBump,
  shelfButtonRef,
  isDark,
  onToggleTheme,
  isFocusMode,
  onOpenOrderDrawer,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [shelfOpen, setShelfOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const shelfWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !isFocusMode
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFocusMode]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
      if (
        shelfWrapRef.current &&
        !shelfWrapRef.current.contains(e.target as Node)
      ) {
        setShelfOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  useEffect(() => {
    setActiveIdx(0);
  }, [searchQuery]);

  const savedProducts = shelfIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is ProductEdition => Boolean(p));

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchOpen) setSearchOpen(true);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) =>
        searchResults.length ? (i + 1) % searchResults.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) =>
        searchResults.length
          ? (i - 1 + searchResults.length) % searchResults.length
          : 0
      );
    } else if (e.key === 'Enter' && searchResults.length > 0) {
      e.preventDefault();
      const target = searchResults[activeIdx] || searchResults[0];
      const idx = allProducts.findIndex((p) => p.id === target.id);
      if (idx !== -1) {
        onSelectBook(idx);
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
      searchInputRef.current?.blur();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-7 pt-4 sm:pt-5 flex items-center justify-between gap-3 pointer-events-none transition-opacity duration-300 ${
        isFocusMode ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Left counter + Storefront Order trigger */}
      <div className="hidden lg:flex items-center gap-2 text-[13px] font-medium text-[var(--mute)] tabular-nums pointer-events-auto whitespace-nowrap shrink-0">
        <button
          type="button"
          onClick={onOpenOrderDrawer}
          className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
          title="Inspect full storefront order & listing details"
        >
          <ListOrdered className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{totalCount} editions</span>
        </button>
        <span aria-hidden="true">·</span>
        <a
          href={GUMROAD_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ink)] transition-colors underline-offset-4 hover:underline"
        >
          @hibamalik3
        </a>
      </div>

      {/* Center stacked wordmark + Search pill */}
      <div className="flex items-center gap-3 sm:gap-5 mx-auto pointer-events-auto min-w-0">
        <a
          href={GUMROAD_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display font-bold text-[21px] sm:text-[25px] leading-[0.86] tracking-[-0.04em] text-[var(--ink)] shrink-0 hover:opacity-80 transition-opacity"
          aria-label="Hiba Malik on Gumroad"
        >
          <span className="block">Hiba</span>
          <span className="block">Malik</span>
        </a>

        <div
          ref={searchWrapRef}
          className="relative w-[185px] sm:w-[300px] md:w-[340px]"
        >
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[var(--mute)] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search planners, notebooks & freebies"
              aria-label="Search planners, notebooks and free stickers"
              className="w-full h-10 pl-9 pr-9 rounded-full text-[13px] bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)]/25 transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 w-6 h-6 flex items-center justify-center rounded-full text-[var(--mute)] hover:text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center justify-center absolute right-3 px-1.5 py-0.5 text-[11px] font-sans text-[var(--mute)] border border-[var(--line)] rounded">
                /
              </kbd>
            )}
          </div>

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[var(--surface-solid)] border border-[var(--line)] shadow-xl overflow-hidden z-60 max-h-[320px] overflow-y-auto">
              {searchResults.length === 0 ? (
                <div className="px-4 py-5 text-center text-[13px] text-[var(--mute)]">
                  No editions match &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                <ul role="listbox" className="py-1.5">
                  {searchResults.map((item, idx) => {
                    const globalIdx = allProducts.findIndex(
                      (p) => p.id === item.id
                    );
                    const active = idx === activeIdx;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            if (globalIdx !== -1) onSelectBook(globalIdx);
                            setSearchOpen(false);
                          }}
                          onMouseEnter={() => setActiveIdx(idx)}
                          className={`w-full px-3.5 py-2 flex items-center gap-3 text-left transition-colors ${
                            active
                              ? 'bg-black/5 dark:bg-white/10'
                              : 'hover:bg-black/5 dark:hover:bg-white/5'
                          }`}
                        >
                          <div
                            className="w-9 h-11 rounded-[3px] shrink-0 overflow-hidden border border-black/10 flex items-center justify-center"
                            style={{backgroundColor: item.coverColor}}
                          >
                            <img
                              src={item.image}
                              alt=""
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                item.coverFit === 'portrait'
                                  ? 'object-cover'
                                  : 'object-contain bg-white p-0.5'
                              }`}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-medium text-[var(--ink)] truncate">
                              <HighlightMatch
                                text={item.shortTitle}
                                query={searchQuery}
                              />
                            </div>
                            <div className="text-[12px] text-[var(--mute)] truncate">
                              <HighlightMatch
                                text={`${item.category} · ${item.pagesLabel}`}
                                query={searchQuery}
                              />
                            </div>
                          </div>
                          <span
                            className={`text-[12px] font-semibold tabular-nums shrink-0 ${
                              item.isFree
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-[var(--ink)]'
                            }`}
                          >
                            {item.isFree ? 'Free' : item.price}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right controls: Order List + Theme Toggle + My Shelf */}
      <div className="flex items-center gap-2 pointer-events-auto shrink-0">
        <button
          type="button"
          onClick={onOpenOrderDrawer}
          aria-label="Inspect storefront order and details"
          title="Storefront order & details"
          className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          <ListOrdered className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div ref={shelfWrapRef} className="relative">
          <button
            ref={shelfButtonRef}
            type="button"
            onClick={() => setShelfOpen((o) => !o)}
            className={`h-10 px-3.5 sm:px-4 rounded-full flex items-center gap-2 text-[13px] font-medium bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)]/30 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${
              shelfBump ? 'shelf-bump' : ''
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">My Shelf</span>
            <span className="tabular-nums font-semibold">
              {shelfIds.length}
            </span>
          </button>

          {shelfOpen && (
            <div className="absolute right-0 mt-2 w-[280px] rounded-2xl bg-[var(--surface-solid)] border border-[var(--line)] shadow-xl p-3 z-60">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--line)]">
                <span className="text-[12px] font-semibold text-[var(--ink)]">
                  Saved Editions ({savedProducts.length})
                </span>
                <a
                  href={GUMROAD_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-[var(--mute)] hover:text-[var(--ink)] inline-flex items-center gap-0.5"
                >
                  Gumroad <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              {savedProducts.length === 0 ? (
                <p className="py-5 text-center text-[12px] text-[var(--mute)]">
                  Open any planner, notebook or free sticker pack and click
                  &ldquo;Save to shelf&rdquo; to bookmark it here.
                </p>
              ) : (
                <ul className="space-y-1.5 max-h-[260px] overflow-y-auto">
                  {savedProducts.map((item) => {
                    const globalIdx = allProducts.findIndex(
                      (p) => p.id === item.id
                    );
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            if (globalIdx !== -1) onSelectBook(globalIdx);
                            setShelfOpen(false);
                          }}
                          className="w-full p-1.5 rounded-xl flex items-center gap-2.5 text-left hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                        >
                          <div
                            className="w-9 h-11 rounded-[3px] shrink-0 overflow-hidden border border-black/10 flex items-center justify-center"
                            style={{backgroundColor: item.coverColor}}
                          >
                            <img
                              src={item.image}
                              alt=""
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                item.coverFit === 'portrait'
                                  ? 'object-cover'
                                  : 'object-contain bg-white p-0.5'
                              }`}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-medium text-[var(--ink)] truncate">
                              {item.shortTitle}
                            </div>
                            <div className="text-[11px] text-[var(--mute)] truncate">
                              {item.category} ·{' '}
                              <span
                                className={
                                  item.isFree
                                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                    : ''
                                }
                              >
                                {item.isFree ? 'Free' : item.price}
                              </span>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
