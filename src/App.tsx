import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {ArrowRight, ListOrdered} from 'lucide-react';
import {
  CATEGORIES,
  Category,
  PRODUCTS,
  ProductEdition,
} from './data/products';
import {Book3D} from './components/Book3D';
import {MiniBook} from './components/MiniBook';
import {TopBar} from './components/TopBar';
import {FocusPanel} from './components/FocusPanel';
import {CatalogOrderDrawer} from './components/CatalogOrderDrawer';
import {HolidayPromoModal} from './components/HolidayPromoModal';

type LayoutMode = 'orbit' | 'grid';

interface SpringState {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  s: number;
  o: number;
  open: number;
}

interface BookPhysics {
  p: SpringState;
  v: SpringState;
  tilt: number;
  seed: number;
  released: boolean;
}

interface RingPoint {
  x: number;
  y: number;
  len: number;
}

const STIFFNESS: SpringState = {
  x: 120,
  y: 120,
  z: 140,
  rx: 160,
  ry: 160,
  rz: 120,
  s: 170,
  o: 90,
  open: 110,
};

const DAMPING: SpringState = {
  x: 17,
  y: 17,
  z: 20,
  rx: 18,
  ry: 18,
  rz: 15,
  s: 21,
  o: 19,
  open: 20,
};

const THROW_TOASTS = [
  'Nice throw.',
  'It always comes back.',
  'Gravity: optional.',
];

function normalizeText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function buildSuperellipseRing(
  W: number,
  H: number,
  isMobile: boolean
): {points: RingPoint[]; totalLen: number} {
  const N = 720;
  const cx = 0.5 * W;
  const cy = 0.53 * H;
  const rx = isMobile ? 0.5 * W : 0.42 * W;
  const ry = isMobile ? 0.42 * H : 0.43 * H;

  const points: RingPoint[] = [];
  let totalLen = 0;
  let prevX = 0;
  let prevY = 0;

  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const ct = Math.cos(t);
    const st = Math.sin(t);
    const x = cx + rx * Math.sign(ct) * Math.pow(Math.abs(ct), 0.5);
    const y = cy + ry * Math.sign(st) * Math.pow(Math.abs(st), 0.5);

    if (i > 0) {
      totalLen += Math.hypot(x - prevX, y - prevY);
    }
    points.push({x, y, len: totalLen});
    prevX = x;
    prevY = y;
  }

  return {points, totalLen};
}

function sampleRing(
  ring: {points: RingPoint[]; totalLen: number},
  uInput: number
): {x: number; y: number} {
  const u = ((uInput % 1) + 1) % 1;
  const target = u * ring.totalLen;
  const pts = ring.points;

  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].len <= target) lo = mid;
    else hi = mid;
  }

  const a = pts[lo];
  const b = pts[hi];
  const span = b.len - a.len || 1;
  const frac = (target - a.len) / span;
  return {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
  };
}

function getBookDimensions(W: number): {
  bw: number;
  bh: number;
  d: number;
  isMobile: boolean;
} {
  const isMobile = W < 760;
  const bw = isMobile
    ? Math.min(0.3 * W, 140)
    : Math.min(230, Math.max(130, 0.128 * W));
  const bh = bw * 1.327;
  const d = bw * 0.085;
  return {bw, bh, d, isMobile};
}

export default function App() {
  // Light / Dark theme state
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('hibamalik_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // ignore storage errors
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('hibamalik_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // App interaction state
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('orbit');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [shelfIds, setShelfIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('hibamalik_shelf');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [shelfBump, setShelfBump] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [followMessage, setFollowMessage] = useState<string>('');
  const [followEmail, setFollowEmail] = useState<string>('');

  // Persist shelf
  useEffect(() => {
    try {
      localStorage.setItem('hibamalik_shelf', JSON.stringify(shelfIds));
    } catch {
      // ignore
    }
  }, [shelfIds]);

  // Body focus class
  useEffect(() => {
    if (focusIndex !== null) document.body.classList.add('focus');
    else document.body.classList.remove('focus');
  }, [focusIndex]);

  // Toast helper
  const toastTimerRef = useRef<number | null>(null);
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2200);
  }, []);

  // Filtered indices
  const activeMask = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return PRODUCTS.map((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (!q) return true;
      const galleryLabels = p.gallery.map((g) => g.label).join(' ');
      const highlightsText = p.highlights.join(' ');
      const hay = normalizeText(
        `${p.title} ${p.shortTitle} ${p.slug} ${p.creator} ${p.category} ${
          p.pagesLabel
        } ${p.themesLabel} ${
          p.isFree ? 'free gratis $0' : p.price
        } ${galleryLabels} ${highlightsText}`
      );
      return hay.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const searchResults = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      const galleryLabels = p.gallery.map((g) => g.label).join(' ');
      const highlightsText = p.highlights.join(' ');
      return normalizeText(
        `${p.title} ${p.shortTitle} ${p.slug} ${p.creator} ${p.category} ${
          p.pagesLabel
        } ${
          p.isFree ? 'free gratis $0' : p.price
        } ${galleryLabels} ${highlightsText}`
      ).includes(q);
    });
  }, [searchQuery]);

  const activeIndices = useMemo(
    () =>
      activeMask
        .map((ok, i) => (ok ? i : -1))
        .filter((i) => i !== -1),
    [activeMask]
  );

  // Refs for DOM & Physics
  const stageRef = useRef<HTMLDivElement>(null);
  const bookElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const shadowElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const shelfButtonRef = useRef<HTMLButtonElement>(null);

  const dimsRef = useRef<{
    W: number;
    H: number;
    bw: number;
    bh: number;
    d: number;
    isMobile: boolean;
    ring: {points: RingPoint[]; totalLen: number};
  }>({
    W: typeof window !== 'undefined' ? window.innerWidth : 1440,
    H: typeof window !== 'undefined' ? window.innerHeight : 900,
    bw: 180,
    bh: 239,
    d: 15,
    isMobile: false,
    ring: buildSuperellipseRing(1440, 900, false),
  });

  // Initialize book physics states at headline center for intro burst
  const physicsRef = useRef<BookPhysics[]>(
    PRODUCTS.map((p) => {
      const cx =
        typeof window !== 'undefined' ? window.innerWidth * 0.5 : 720;
      const cy =
        typeof window !== 'undefined' ? window.innerHeight * 0.46 : 420;
      const base: SpringState = {
        x: cx,
        y: cy,
        z: 0,
        rx: 0,
        ry: 0,
        rz: p.baseTilt,
        s: 0.15,
        o: 0,
        open: 0,
      };
      return {
        p: {...base},
        v: {x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0, open: 0},
        tilt: p.baseTilt,
        seed: p.seed,
        released: false,
      };
    })
  );

  // Mutable live refs read inside rAF
  const liveStateRef = useRef({
    layoutMode: 'orbit' as LayoutMode,
    activeMask: PRODUCTS.map(() => true),
    activeIndices: PRODUCTS.map((_, i) => i),
    focusIndex: null as number | null,
    isCoverOpen: false,
    hoverIndex: null as number | null,
    mx: 0.5,
    my: 0.5,
    pointerX: -9999,
    pointerY: -9999,
    phase: 0,
    phaseV: 0,
    startTime: performance.now(),
    dragBook: null as {
      index: number;
      startX: number;
      startY: number;
      lastX: number;
      lastY: number;
      vx: number;
      vy: number;
      dist: number;
      active: boolean;
    } | null,
    dragBg: null as {
      lastX: number;
    } | null,
  });

  useEffect(() => {
    liveStateRef.current.layoutMode = layoutMode;
  }, [layoutMode]);

  useEffect(() => {
    liveStateRef.current.activeMask = activeMask;
    liveStateRef.current.activeIndices = activeIndices;
  }, [activeMask, activeIndices]);

  useEffect(() => {
    liveStateRef.current.focusIndex = focusIndex;
  }, [focusIndex]);

  useEffect(() => {
    liveStateRef.current.isCoverOpen = isCoverOpen;
  }, [isCoverOpen]);

  // Open a book in Focus view (with 650ms cover open delay)
  const coverTimerRef = useRef<number | null>(null);
  const openBook = useCallback((index: number) => {
    if (coverTimerRef.current) window.clearTimeout(coverTimerRef.current);
    setIsCoverOpen(false);
    setFocusIndex(index);
    liveStateRef.current.hoverIndex = null;
    coverTimerRef.current = window.setTimeout(() => {
      setIsCoverOpen(true);
    }, 650);
  }, []);

  const closeFocus = useCallback(() => {
    if (coverTimerRef.current) window.clearTimeout(coverTimerRef.current);
    setIsCoverOpen(false);
    setFocusIndex(null);
  }, []);

  // Keyboard navigation in Focus mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (focusIndex === null) return;
      if (e.key === 'Escape') {
        closeFocus();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const list =
          activeIndices.length > 0
            ? activeIndices
            : PRODUCTS.map((_, i) => i);
        const pos = list.indexOf(focusIndex);
        if (pos === -1) return;
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextPos = (pos + delta + list.length) % list.length;
        openBook(list[nextPos]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusIndex, activeIndices, closeFocus, openBook]);

  // Keyboard enter/space on book element
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{index: number}>).detail;
      if (detail && typeof detail.index === 'number') {
        openBook(detail.index);
      }
    };
    window.addEventListener('book-open-key', handler);
    return () => window.removeEventListener('book-open-key', handler);
  }, [openBook]);

  // Toggle layout mode with velocity kick
  const toggleLayoutMode = useCallback((next?: LayoutMode) => {
    setLayoutMode((prev) => {
      const target = next ?? (prev === 'orbit' ? 'grid' : 'orbit');
      if (target !== prev) {
        physicsRef.current.forEach((b) => {
          b.v.rz += (Math.random() - 0.5) * 180;
          b.v.z += 90 + Math.random() * 140;
        });
      }
      return target;
    });
  }, []);

  // Shuffle ring on mini-book click
  const handleShuffle = useCallback(() => {
    liveStateRef.current.phaseV += 0.35;
    physicsRef.current.forEach((b) => {
      b.tilt = (Math.random() - 0.5) * 34;
      b.v.rz += (Math.random() - 0.5) * 260;
      b.v.z += 120 + Math.random() * 160;
    });
    showToast('Shelf shuffled');
  }, [showToast]);

  // Add to shelf with parabolic fly clone
  const handleAddToShelf = useCallback(
    (btnEl: HTMLButtonElement | null) => {
      if (focusIndex === null) return;
      const product = PRODUCTS[focusIndex];
      const already = shelfIds.includes(product.id);

      if (already) {
        setShelfIds((prev) => prev.filter((id) => id !== product.id));
        showToast('Removed from shelf');
        return;
      }

      setShelfIds((prev) => [...prev, product.id]);

      const bookEl = bookElsRef.current[focusIndex];
      const shelfBtn = shelfButtonRef.current;
      if (bookEl && shelfBtn) {
        const fromRect = bookEl.getBoundingClientRect();
        const toRect = shelfBtn.getBoundingClientRect();

        const clone = document.createElement('div');
        clone.className = 'fly-clone';
        const isSheet = product.objectType === 'sticker-sheet';
        clone.style.width = `${
          isSheet
            ? Math.min(146, fromRect.width * 0.65)
            : Math.min(120, fromRect.width * 0.55)
        }px`;
        clone.style.height = `${
          isSheet
            ? Math.min(102, fromRect.height * 0.44)
            : Math.min(160, fromRect.height * 0.55)
        }px`;
        clone.style.backgroundColor = product.coverColor;

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = '';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit =
          product.coverFit === 'portrait' ? 'cover' : 'contain';
        if (product.coverFit !== 'portrait') {
          img.style.backgroundColor = '#ffffff';
          img.style.padding = '4px';
        }
        clone.appendChild(img);
        document.body.appendChild(clone);

        const startX =
          fromRect.left +
          fromRect.width * 0.5 -
          parseFloat(clone.style.width) * 0.5;
        const startY =
          fromRect.top +
          fromRect.height * 0.5 -
          parseFloat(clone.style.height) * 0.5;
        const endX =
          toRect.left +
          toRect.width * 0.5 -
          parseFloat(clone.style.width) * 0.5;
        const endY =
          toRect.top +
          toRect.height * 0.5 -
          parseFloat(clone.style.height) * 0.5;
        const ctrlX = (startX + endX) * 0.5;
        const ctrlY = Math.min(startY, endY) - 140;

        const t0 = performance.now();
        const dur = 900;

        const stepFly = (now: number) => {
          const raw = Math.min(1, (now - t0) / dur);
          const u = 1 - Math.pow(1 - raw, 3);
          const inv = 1 - u;
          const x =
            inv * inv * startX + 2 * inv * u * ctrlX + u * u * endX;
          const y =
            inv * inv * startY + 2 * inv * u * ctrlY + u * u * endY;
          const scale = 1 - 0.92 * u;
          const rot = 28 * u;

          clone.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
          clone.style.opacity = `${1 - Math.max(0, (raw - 0.72) / 0.28)}`;

          if (raw < 1) {
            requestAnimationFrame(stepFly);
          } else {
            clone.remove();
            setShelfBump(true);
            window.setTimeout(() => setShelfBump(false), 450);
          }
        };
        requestAnimationFrame(stepFly);
      } else if (btnEl) {
        setShelfBump(true);
        window.setTimeout(() => setShelfBump(false), 450);
      }

      showToast(`Saved "${product.title}"`);
    },
    [focusIndex, shelfIds, showToast]
  );

  // Resize & CSS custom vars sync
  useEffect(() => {
    const updateDims = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const {bw, bh, d, isMobile} = getBookDimensions(W);
      dimsRef.current = {
        W,
        H,
        bw,
        bh,
        d,
        isMobile,
        ring: buildSuperellipseRing(W, H, isMobile),
      };
      if (stageRef.current) {
        stageRef.current.style.setProperty('--w', `${bw}px`);
        stageRef.current.style.setProperty('--h', `${bh}px`);
        stageRef.current.style.setProperty('--d', `${d}px`);
      }
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  // Global pointer & wheel handlers for parallax, drag-to-throw, stage spin
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const live = liveStateRef.current;
      const {W, H} = dimsRef.current;
      live.pointerX = e.clientX;
      live.pointerY = e.clientY;
      live.mx = W ? e.clientX / W : 0.5;
      live.my = H ? e.clientY / H : 0.5;

      // Update floating tooltip position
      if (tooltipRef.current && live.hoverIndex !== null && !live.dragBook?.active && live.focusIndex === null) {
        tooltipRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 18}px, 0)`;
      }

      if (live.dragBook) {
        const d = live.dragBook;
        const dx = e.clientX - d.lastX;
        const dy = e.clientY - d.lastY;
        d.dist += Math.hypot(dx, dy);
        d.vx = d.vx * 0.45 + dx * 0.55;
        d.vy = d.vy * 0.45 + dy * 0.55;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
        if (d.dist >= 6) {
          d.active = true;
          const el = bookElsRef.current[d.index];
          el?.classList.add('dragging');
        }
      } else if (live.dragBg && live.focusIndex === null && live.layoutMode === 'orbit') {
        const dx = e.clientX - live.dragBg.lastX;
        live.dragBg.lastX = e.clientX;
        live.phaseV += dx * 0.00018;
      }
    };

    const onPointerUp = () => {
      const live = liveStateRef.current;
      if (live.dragBook) {
        const d = live.dragBook;
        const el = bookElsRef.current[d.index];
        el?.classList.remove('dragging');

        if (d.active) {
          const b = physicsRef.current[d.index];
          b.v.x = Math.max(-2800, Math.min(2800, d.vx * 60));
          b.v.y = Math.max(-2800, Math.min(2800, d.vy * 60));
          b.v.rz += d.vx * 8;
          const msg =
            THROW_TOASTS[Math.floor(Math.random() * THROW_TOASTS.length)];
          showToast(msg);
        } else {
          openBook(d.index);
        }
        live.dragBook = null;
      }
      live.dragBg = null;
    };

    const onWheel = (e: WheelEvent) => {
      const live = liveStateRef.current;
      if (live.focusIndex !== null || live.layoutMode !== 'orbit') return;
      live.phaseV += (e.deltaY + e.deltaX) * 0.00009;
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('wheel', onWheel, {passive: true});

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('wheel', onWheel);
    };
  }, [openBook, showToast]);

  // Single requestAnimationFrame spring-physics loop (4 substeps/frame)
  useEffect(() => {
    let rafId = 0;
    let lastNow = performance.now();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stepSpring = (
      b: BookPhysics,
      key: keyof SpringState,
      target: number,
      dtSub: number
    ) => {
      const k = STIFFNESS[key];
      const c = DAMPING[key];
      const force = (target - b.p[key]) * k - b.v[key] * c;
      b.v[key] += force * dtSub;
      b.p[key] += b.v[key] * dtSub;
    };

    const tick = (now: number) => {
      const rawDt = Math.min(0.033, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const elapsed = (now - liveStateRef.current.startTime) / 1000;
      const live = liveStateRef.current;
      const {W, H, bw, bh, isMobile, ring} = dimsRef.current;

      // Orbit drift + wheel/drag momentum decay
      if (live.focusIndex === null && live.layoutMode === 'orbit') {
        const drift = prefersReduced ? 0 : 0.035;
        live.phase += (drift + live.phaseV) * rawDt * 6;
        live.phaseV *= Math.pow(0.93, rawDt * 60);
      } else {
        live.phaseV *= 0.85;
      }

      const activeList = live.activeIndices;
      const activeCount = activeList.length || 1;
      const gridCols = isMobile ? 3 : 6;
      const gridScale = Math.min(isMobile ? 0.6 : 0.78, (0.24 * H) / bh);
      const gridGapX = isMobile ? 16 : 36;
      const gridGapY = isMobile ? 18 : 34;
      const cellW = bw * gridScale + gridGapX;
      const cellH = bh * gridScale + gridGapY;

      const subSteps = 4;
      const dtSub = rawDt / subSteps;

      const depthOrder: {index: number; zSort: number}[] = [];

      for (let i = 0; i < PRODUCTS.length; i++) {
        const b = physicsRef.current[i];

        // Intro staggered release
        const releaseTime = 0.25 + i * 0.07;
        if (!b.released && elapsed >= releaseTime) {
          b.released = true;
        }

        if (!b.released) {
          b.p.x = 0.5 * W;
          b.p.y = 0.46 * H;
          b.p.s = 0.15;
          b.p.o = 0;
          depthOrder.push({index: i, zSort: -500});
          continue;
        }

        // If currently dragged directly by pointer
        if (live.dragBook && live.dragBook.active && live.dragBook.index === i) {
          const d = live.dragBook;
          b.p.x = d.lastX;
          b.p.y = d.lastY;
          b.p.z = 110;
          b.p.s = 1.1;
          b.p.o = 1;
          b.p.rz = b.tilt + Math.max(-28, Math.min(28, d.vx * 2.2));
          b.p.ry = Math.max(-36, Math.min(36, d.vx * 3));
          b.p.rx = Math.max(-36, Math.min(36, -d.vy * 3));
          b.p.open = 0.04;
          b.v = {x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0, open: 0};
          depthOrder.push({index: i, zSort: 500});
          continue;
        }

        // Compute target state
        let tx = 0.5 * W;
        let ty = 0.5 * H;
        let tz = 0;
        let trx = (live.my - 0.5) * -16;
        let try_ = (live.mx - 0.5) * 22;
        let trz = b.tilt;
        let ts = 1;
        let to = 1;
        let topen = 0;

        const isActive = live.activeMask[i];

        if (live.focusIndex !== null) {
          if (i === live.focusIndex) {
            if (isMobile) {
              ts = Math.min(1.05, (0.28 * H) / bh);
              tx = 0.5 * W;
              ty = 0.27 * H;
              tz = 100;
              trz = 0;
              try_ = -8 + (live.mx - 0.5) * 6;
              trx = (live.my - 0.5) * -4;
            } else {
              ts = Math.min(1.6, (0.56 * H) / bh);
              tx = Math.max(
                bw * ts * 0.55 + 30,
                0.53 * W - (bw * ts) / 2 - 24
              );
              ty = 0.5 * H;
              tz = 120;
              trz = 0;
              try_ = -12 + (live.mx - 0.5) * 8;
              trx = (live.my - 0.5) * -6;
            }
            topen = live.isCoverOpen ? 0.92 : 0.06;
          } else {
            // Fly outward along angle from center
            const ang = Math.atan2(b.p.y - 0.5 * H, b.p.x - 0.5 * W);
            tx = 0.5 * W + Math.cos(ang) * 0.68 * W;
            ty = 0.5 * H + Math.sin(ang) * 0.68 * H;
            tz = -140;
            ts = 0.72;
            to = 0;
          }
        } else if (!isActive) {
          // Inactive filtered book falls below screen
          tx = b.p.x;
          ty = H + 1.2 * bh;
          tz = -80;
          trz = b.tilt * 2.5;
          ts = 0.75;
          to = 0;
        } else if (live.layoutMode === 'grid') {
          const activePos = activeList.indexOf(i);
          const totalRows = Math.ceil(activeCount / gridCols);
          const row = Math.floor(activePos / gridCols);
          const col = activePos % gridCols;
          const itemsInRow =
            row === totalRows - 1
              ? activeCount - row * gridCols
              : gridCols;

          const rowWidth = (itemsInRow - 1) * cellW;
          const gridHeight = (totalRows - 1) * cellH;
          const centerGridY = isMobile ? 0.63 * H : 0.66 * H;

          tx =
            0.5 * W -
            rowWidth * 0.5 +
            col * cellW +
            (live.mx - 0.5) * -14 * (0.6 + b.seed * 0.6);
          ty =
            centerGridY -
            gridHeight * 0.5 +
            row * cellH +
            (live.my - 0.5) * -10 * (0.6 + b.seed * 0.6);
          ts = gridScale;
          trz = b.tilt * 0.28;
          trx = (live.my - 0.5) * -10;
          try_ = (live.mx - 0.5) * 14;
        } else {
          // Orbit layout on arc-length-parameterized superellipse
          const activePos = activeList.indexOf(i);
          const u = live.phase / (Math.PI * 2) + activePos / activeCount;
          const pt = sampleRing(ring, u);
          tx = pt.x;
          ty = pt.y;

          // Top clearance so wordmark & search bar stay clear
          const dxTop = Math.abs(tx - 0.5 * W);
          if (ty < 0.5 * H && dxTop < 0.2 * W) {
            const factor = Math.cos((dxTop / (0.2 * W)) * (Math.PI * 0.5));
            ty -= factor * (0.17 * H + 0.35 * bh);
            ts *= 1 - 0.25 * factor;
          }

          // Parallax, bob & sway
          const depth = 0.6 + b.seed * 0.8;
          tx += (live.mx - 0.5) * -38 * depth;
          ty += (live.my - 0.5) * -26 * depth;
          if (!prefersReduced) {
            ty += Math.sin(elapsed * 0.7 + i * 1.7) * 5;
            trz += Math.sin(elapsed * 0.55 + i * 1.3) * 2.2;
          }

          // Cursor repel inside 1.25 * BW
          const rdx = tx - live.pointerX;
          const rdy = ty - live.pointerY;
          const dist = Math.hypot(rdx, rdy);
          const repelRadius = 1.25 * bw;
          if (dist > 0.001 && dist < repelRadius && live.hoverIndex !== i) {
            const push = ((repelRadius - dist) / repelRadius) * 0.35 * bw;
            tx += (rdx / dist) * push;
            ty += (rdy / dist) * push;
          }

          // Hover lift & crack open
          if (live.hoverIndex === i) {
            tz = 70;
            ts *= 1.07;
            trz = b.tilt * 0.45;
            topen = 0.06;
          }
        }

        // Hover lift in Grid mode too
        if (
          live.focusIndex === null &&
          live.layoutMode === 'grid' &&
          isActive &&
          live.hoverIndex === i
        ) {
          tz = 70;
          ts *= 1.07;
          trz = 0;
          topen = 0.06;
        }

        // Integrate 4 substeps
        for (let s = 0; s < subSteps; s++) {
          stepSpring(b, 'x', tx, dtSub);
          stepSpring(b, 'y', ty, dtSub);
          stepSpring(b, 'z', tz, dtSub);
          stepSpring(b, 'rx', trx, dtSub);
          stepSpring(b, 'ry', try_, dtSub);
          stepSpring(b, 'rz', trz, dtSub);
          stepSpring(b, 's', ts, dtSub);
          stepSpring(b, 'o', to, dtSub);
          stepSpring(b, 'open', topen, dtSub);
        }

        depthOrder.push({
          index: i,
          zSort: b.p.z + (live.hoverIndex === i ? 90 : 0),
        });
      }

      // Sort depth for deterministic z-index layering
      depthOrder.sort((a, b) => a.zSort - b.zSort);

      // Apply DOM transforms
      for (let rank = 0; rank < depthOrder.length; rank++) {
        const {index} = depthOrder[rank];
        const b = physicsRef.current[index];
        const el = bookElsRef.current[index];
        const shadowEl = shadowElsRef.current[index];

        if (el) {
          el.style.transform = `translate3d(${b.p.x - bw / 2}px, ${b.p.y - bh / 2}px, ${b.p.z}px) rotateZ(${b.p.rz}deg) rotateX(${b.p.rx}deg) rotateY(${b.p.ry}deg) scale(${b.p.s})`;
          el.style.opacity = `${Math.max(0, Math.min(1, b.p.o))}`;
          el.style.zIndex = `${10 + rank}`;
          el.style.pointerEvents = b.p.o < 0.15 ? 'none' : 'auto';
          el.style.setProperty('--open', `${Math.max(0, b.p.open)}`);
          el.style.setProperty('--gx', `${b.p.ry * 1.4}`);
        }

        if (shadowEl) {
          const lift = Math.max(0, b.p.z) * 0.24;
          const shadowOpacity =
            Math.max(0, Math.min(1, b.p.o)) * Math.max(0.18, 0.52 - b.p.z * 0.0022);
          shadowEl.style.transform = `translate3d(${b.p.x - bw / 2 + 6 + lift}px, ${b.p.y - bh / 2 + 12 + lift * 1.15}px, ${b.p.z - 25}px) rotateZ(${b.p.rz}deg) scale(${b.p.s * (1 + Math.max(0, b.p.z) * 0.0008)})`;
          shadowEl.style.opacity = `${shadowOpacity}`;
          shadowEl.style.zIndex = `${5 + rank}`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Book pointer down (start drag or click)
  const handleBookPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, index: number) => {
      if (liveStateRef.current.focusIndex !== null) {
        if (liveStateRef.current.focusIndex === index) {
          setIsCoverOpen((o) => !o);
        }
        return;
      }
      e.stopPropagation();
      liveStateRef.current.dragBook = {
        index,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        vx: 0,
        vy: 0,
        dist: 0,
        active: false,
      };
    },
    []
  );

  const [hoveredProduct, setHoveredProduct] = useState<ProductEdition | null>(
    null
  );

  const handleBookEnter = useCallback((index: number) => {
    liveStateRef.current.hoverIndex = index;
    setHoveredProduct(PRODUCTS[index]);
  }, []);

  const handleBookLeave = useCallback((index: number) => {
    if (liveStateRef.current.hoverIndex === index) {
      liveStateRef.current.hoverIndex = null;
      setHoveredProduct(null);
    }
  }, []);

  // Stage background drag (spin ring or exit focus)
  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.target !== stageRef.current) return;
      if (liveStateRef.current.focusIndex !== null) {
        closeFocus();
        return;
      }
      liveStateRef.current.dragBg = {lastX: e.clientX};
    },
    [closeFocus]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<Category, number> = {
      'Study & Notes': 0,
      'Cute Planners': 0,
      Botanical: 0,
      'Creator & Packs': 0,
    };
    PRODUCTS.forEach((p) => {
      map[p.category] += 1;
    });
    return map;
  }, []);

  const activeFocusProduct =
    focusIndex !== null ? PRODUCTS[focusIndex] : null;
  const activeFocusPos =
    focusIndex !== null ? activeIndices.indexOf(focusIndex) : -1;

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Top Bar */}
      <TopBar
        totalCount={PRODUCTS.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectBook={openBook}
        allProducts={PRODUCTS}
        shelfIds={shelfIds}
        shelfBump={shelfBump}
        shelfButtonRef={shelfButtonRef}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        isFocusMode={focusIndex !== null}
        onOpenOrderDrawer={() => setOrderDrawerOpen(true)}
      />

      {/* 3D Book Stage */}
      <div
        id="stage"
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
      >
        {PRODUCTS.map((product, index) => (
          <Book3D
            key={product.id}
            product={product}
            index={index}
            bookRef={(el) => {
              bookElsRef.current[index] = el;
            }}
            shadowRef={(el) => {
              shadowElsRef.current[index] = el;
            }}
            onPointerDown={handleBookPointerDown}
            onPointerEnter={handleBookEnter}
            onPointerLeave={handleBookLeave}
          />
        ))}
      </div>

      {/* Center Hero Copy (fades during Focus mode, lifts/scales in Grid mode) */}
      <main
        className={`fixed inset-0 z-30 flex items-center justify-center px-5 pointer-events-none transition-all duration-500 ease-[var(--out)] ${
          focusIndex !== null
            ? 'opacity-0 scale-95 pointer-events-none'
            : layoutMode === 'grid'
              ? '-translate-y-[21vh] scale-[0.56]'
              : 'translate-y-0 scale-100'
        }`}
      >
        <div className="max-w-[780px] w-full text-center flex flex-col items-center">
          <h1 className="font-display font-medium tracking-[-0.045em] leading-[1.02] text-[var(--ink)] text-[clamp(36px,10.2vw,84px)] md:text-[clamp(40px,5.2vw,84px)] [text-wrap:balance]">
            <span className="line-mask">
              <span className="line-inner">One Studio for</span>
            </span>
            <span className="line-mask">
              <span className="line-inner delay-1">
                Every
                <span className="pointer-events-auto inline-block">
                  <MiniBook products={PRODUCTS} onShuffle={handleShuffle} />
                </span>
                Creative Mind.
              </span>
            </span>
          </h1>

          <p className="mt-4 text-[14px] sm:text-[16px] text-[var(--mute)] max-w-[46ch] leading-relaxed">
            Hyperlinked digital planners, watercolor notebooks &amp; free matcha stickers crafted by{' '}
            <a
              href="https://hibamalik3.gumroad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto text-[var(--ink)] underline underline-offset-4 hover:opacity-75 transition-opacity"
            >
              @hibamalik3
            </a>
            .
          </p>

          {/* Primary CTA Row */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => toggleLayoutMode()}
              className="group h-[46px] px-6 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[14px] font-medium inline-flex items-center gap-2.5 shadow-sm hover:opacity-90 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
            >
              <span>
                {layoutMode === 'grid' ? 'Back to Orbit' : 'View Collections'}
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />
            </button>

            <button
              type="button"
              onClick={() => setOrderDrawerOpen(true)}
              className="h-[46px] px-5 rounded-full bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] text-[var(--ink)] text-[14px] font-medium inline-flex items-center gap-2 hover:border-[var(--ink)]/35 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
            >
              <ListOrdered className="w-4 h-4" />
              <span>Detail &amp; Order</span>
            </button>
          </div>

          {/* 4 Category Filter Chips */}
          <div
            className="mt-4 flex flex-wrap items-center justify-center gap-2 pointer-events-auto"
            role="group"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat ? null : cat))
                  }
                  className={`h-8 px-3.5 rounded-full text-[12px] sm:text-[13px] font-medium transition-all whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-[var(--surface)] backdrop-blur-md text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]/35'
                  }`}
                >
                  {cat}{' '}
                  <span className="opacity-60 tabular-nums ml-0.5">
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Gumroad Follow Form */}
          <form
            data-gumroad-follow=""
            action="https://hibamalik3.gumroad.com/subscribe"
            method="GET"
            target="_blank"
            onSubmit={() => {
              setFollowMessage(
                `Opening Gumroad to subscribe ${followEmail || 'your email'} to @hibamalik3.`
              );
            }}
            className={`mt-4 pointer-events-auto w-full max-w-[390px] transition-opacity duration-300 ${
              layoutMode === 'grid'
                ? 'opacity-0 pointer-events-none'
                : 'opacity-100'
            }`}
          >
            <div className="flex items-center p-1 rounded-full bg-[var(--surface)] backdrop-blur-md border border-[var(--line)] focus-within:border-[var(--ink)]/40 transition-colors">
              <input
                type="email"
                name="email"
                required
                value={followEmail}
                onChange={(e) => setFollowEmail(e.target.value)}
                placeholder="Email for new planner drops"
                aria-label="Email address for @hibamalik3 updates"
                className="flex-1 min-w-0 bg-transparent px-3.5 py-1.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--mute)] focus:outline-none"
              />
              <button
                type="submit"
                className="h-8 px-4 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[12px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                Follow
              </button>
            </div>
            <p
              data-gumroad-follow-message=""
              className="mt-1.5 text-[11px] text-[var(--mute)] min-h-[16px]"
            >
              {followMessage}
            </p>
          </form>
        </div>
      </main>

      {/* Focus View Panel */}
      {activeFocusProduct && focusIndex !== null && (
        <FocusPanel
          product={activeFocusProduct}
          activeIndex={
            activeFocusPos !== -1 ? activeFocusPos : focusIndex
          }
          totalActive={
            activeFocusPos !== -1 ? activeIndices.length : PRODUCTS.length
          }
          isCoverOpen={isCoverOpen}
          isOnShelf={shelfIds.includes(activeFocusProduct.id)}
          onToggleCover={() => setIsCoverOpen((o) => !o)}
          onAddToShelf={handleAddToShelf}
          onClose={closeFocus}
          onPrev={() => {
            const list =
              activeIndices.length > 0
                ? activeIndices
                : PRODUCTS.map((_, i) => i);
            const pos = list.indexOf(focusIndex);
            const prevPos =
              pos === -1 ? 0 : (pos - 1 + list.length) % list.length;
            openBook(list[prevPos]);
          }}
          onNext={() => {
            const list =
              activeIndices.length > 0
                ? activeIndices
                : PRODUCTS.map((_, i) => i);
            const pos = list.indexOf(focusIndex);
            const nextPos = pos === -1 ? 0 : (pos + 1) % list.length;
            openBook(list[nextPos]);
          }}
        />
      )}

      {/* Hover Tooltip Pill */}
      <div
        ref={tooltipRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-70 pointer-events-none px-3.5 py-1.5 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[12px] font-medium shadow-lg whitespace-nowrap transition-opacity duration-150 ${
          hoveredProduct && focusIndex === null
            ? 'opacity-100'
            : 'opacity-0'
        }`}
      >
        {hoveredProduct && (
          <>
            {hoveredProduct.gumroadOrder && (
              <span className="opacity-60 mr-1.5 tabular-nums">
                #0{hoveredProduct.gumroadOrder}
              </span>
            )}
            <span>{hoveredProduct.shortTitle}</span>
            <span className="opacity-60 mx-1.5">·</span>
            <span
              className={`tabular-nums ${
                hoveredProduct.isFree
                  ? 'font-bold text-emerald-300 dark:text-emerald-700'
                  : 'opacity-85'
              }`}
            >
              {hoveredProduct.isFree ? 'Free' : hoveredProduct.price}
            </span>
          </>
        )}
      </div>

      {/* Bottom Corners: Hints (left) + Orbit/Grid Segmented Switch (right / center on mobile) */}
      <div
        className={`fixed bottom-5 left-5 right-5 md:left-7 md:right-7 z-40 flex items-center justify-center md:justify-between pointer-events-none transition-opacity duration-300 ${
          focusIndex !== null ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="hidden md:block text-[12px] text-[var(--mute)] pointer-events-none">
          Drag to throw · Scroll to spin · Click to open
        </div>

        <div
          className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-[var(--surface)] backdrop-blur-md border border-[var(--line)]"
          role="group"
          aria-label="Layout switcher"
        >
          <button
            type="button"
            onClick={() => toggleLayoutMode('orbit')}
            className={`h-8 px-4 rounded-full text-[12px] font-medium transition-all whitespace-nowrap shrink-0 ${
              layoutMode === 'orbit'
                ? 'bg-[var(--ink)] text-[var(--paper)]'
                : 'text-[var(--mute)] hover:text-[var(--ink)]'
            }`}
          >
            Orbit
          </button>
          <button
            type="button"
            onClick={() => toggleLayoutMode('grid')}
            className={`h-8 px-4 rounded-full text-[12px] font-medium transition-all whitespace-nowrap shrink-0 ${
              layoutMode === 'grid'
                ? 'bg-[var(--ink)] text-[var(--paper)]'
                : 'text-[var(--mute)] hover:text-[var(--ink)]'
            }`}
          >
            Grid
          </button>
        </div>
      </div>

      {/* Centered Bottom Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-16 md:bottom-8 left-1/2 -translate-x-1/2 z-80 pointer-events-none px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--paper)] text-[13px] font-medium shadow-lg transition-all duration-300 whitespace-nowrap ${
          toastMsg
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3'
        }`}
      >
        {toastMsg}
      </div>

      {/* Storefront Order & Details Drawer */}
      <CatalogOrderDrawer
        open={orderDrawerOpen}
        products={PRODUCTS}
        onClose={() => setOrderDrawerOpen(false)}
        onInspectBook={openBook}
      />

      <HolidayPromoModal />
    </div>
  );
}
