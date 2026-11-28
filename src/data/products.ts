export type Category =
  | 'Study & Notes'
  | 'Cute Planners'
  | 'Botanical'
  | 'Creator & Packs';

export interface ProductGalleryItem {
  src: string;
  label: string;
}

export interface ProductEdition {
  id: string;
  slug: string;
  objectType?: 'book' | 'sticker-sheet';
  gumroadOrder?: number;
  liveOnGumroad?: boolean;
  title: string;
  shortTitle: string;
  creator: string;
  handle: string;
  category: Category;
  pagesLabel: string;
  themesLabel: string;
  compatibility: string;
  price: string;
  isFree?: boolean;
  year: number;
  rating: string;
  coverColor: string;
  spineColor: string;
  endpaperColor: string;
  spineTextColor: string;
  endpaperTextColor: string;
  image: string;
  coverFit: 'portrait' | 'contain';
  interiorImage?: string;
  gallery: ProductGalleryItem[];
  highlights: string[];
  note: string;
  gumroadUrl: string;
  baseTilt: number;
  seed: number;
}

export const GUMROAD_PROFILE_URL = 'https://hibamalik3.gumroad.com';
export const GUMROAD_AVATAR_URL =
  'https://public-files.gumroad.com/e517zwub3yy0dy7y6z2wcfm86goy';

export const CATEGORIES: Category[] = [
  'Study & Notes',
  'Cute Planners',
  'Botanical',
  'Creator & Packs',
];

const RAW_TILTS = [-14, 11, -9, 14, -12, 9, -16, 11, -7, 15, -11, 8];

export const PRODUCTS: ProductEdition[] = [
  {
    id: 'clean-girl-stickers',
    slug: 'gdahjp',
    objectType: 'sticker-sheet',
    gumroadOrder: 1,
    liveOnGumroad: true,
    title: '500+ Clean Girl Digital Stickers | Aesthetic GoodNotes & Notability Sticker Pack',
    shortTitle: '500+ Clean Girl Digital Stickers',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Creator & Packs',
    pagesLabel: '500+ Pre-Cropped PNGs',
    themesLabel: 'Neutral · Floral · Girly · Minimalist',
    compatibility: 'GoodNotes, Notability & Xodo',
    price: '$2.99',
    year: 2026,
    rating: '5.0',
    coverColor: '#f5efe9',
    spineColor: '#b79f93',
    endpaperColor: '#2d2420',
    spineTextColor: '#fffaf5',
    endpaperTextColor: '#f5efe9',
    image: 'https://public-files.gumroad.com/1s9p6lx6t8qyqm6f2kgdq4l5fcyp',
    coverFit: 'contain',
    interiorImage:
      'https://public-files.gumroad.com/doe1o66x5oogg4vdxsaak9iebg2w',
    gallery: [
      {
        src: 'https://public-files.gumroad.com/1s9p6lx6t8qyqm6f2kgdq4l5fcyp',
        label: 'Gumroad Cover · 500+ Clean Girl Digital Stickers',
      },
      {
        src: 'https://public-files.gumroad.com/doe1o66x5oogg4vdxsaak9iebg2w',
        label: 'Sticker Sheet Preview · Neutral & Aesthetic Icons',
      },
      {
        src: 'https://public-files.gumroad.com/b8s5eocx2qz2m4ad71qd27v21k13',
        label: 'Sticker Sheet Preview · Floral & Minimalist Elements',
      },
      {
        src: '/assets/aistudio/Clean_Girl_Realistic_Sticker_Sheet_9ac69310.png',
        label: 'High-Res Clean Girl Realistic Sticker Sheet',
      },
    ],
    highlights: [
      '500+ high-quality PNG digital stickers with transparent backgrounds',
      'Pre-cropped stickers ready to drag and drop into GoodNotes & Notability',
      'Clean-girl, neutral, floral, girly, and minimalist aesthetic elements',
      'Instant digital download for iPad, tablet, and desktop planning',
    ],
    note: 'Add a soft, feminine, and organized touch to your digital planner with 500+ pre-cropped transparent PNG stickers crafted for GoodNotes, Notability, journals, and mood boards.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}/l/gdahjp`,
    baseTilt: RAW_TILTS[0],
    seed: Math.sin(0 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'sage-navy-notebook',
    slug: 'jqhhu',
    gumroadOrder: 2,
    liveOnGumroad: true,
    title: 'Sage & Navy Clean Girl Digital Notebook | 120 Pages + 500+ Aesthetic Stickers',
    shortTitle: 'Sage & Navy Clean Girl Notebook',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Botanical',
    pagesLabel: '120 Pages + 500+ Stickers',
    themesLabel: 'Sage green & navy botanical',
    compatibility: 'GoodNotes, Notability & Xodo',
    price: '$12',
    year: 2026,
    rating: '4.9',
    coverColor: '#224c5c',
    spineColor: '#153440',
    endpaperColor: '#f4f1ea',
    spineTextColor: '#f4f1ea',
    endpaperTextColor: '#224c5c',
    image: '/assets/aistudio/g3cfmpd34bh6ler6tgbqxf6ybwi0_de94ec3c.webp',
    coverFit: 'portrait',
    interiorImage:
      'https://public-files.gumroad.com/xmd3el35u2o9uxcprli9tivx8p5b',
    gallery: [
      {
        src: '/assets/aistudio/g3cfmpd34bh6ler6tgbqxf6ybwi0_de94ec3c.webp',
        label: 'Gumroad Cover · White Lily Sage & Navy Edition',
      },
      {
        src: 'https://public-files.gumroad.com/xmd3el35u2o9uxcprli9tivx8p5b',
        label: 'Notebook Overview · 120 Pages & Coastal Botanical Designs',
      },
      {
        src: 'https://public-files.gumroad.com/8pkg1udm6w831qo8do40lklf7vmr',
        label: 'Page Layouts · Lined, Dotted, Grid & Planner Pages',
      },
      {
        src: 'https://public-files.gumroad.com/604sa3bg4id1b6pf6fjp584b1g6k',
        label: 'Included 500+ Navy & Sage Aesthetic Sticker Pack',
      },
    ],
    highlights: [
      '1 digital notebook with 120 lined, dotted, grid, blank & planner pages',
      '500+ navy blue and sage green pre-cropped PNG aesthetic stickers',
      'Botanical, coastal, and calm minimalist clean-girl page designs',
      'Instant PDF & PNG download for GoodNotes, Notability & Xodo',
    ],
    note: 'Designed for GoodNotes, Notability, and PDF annotation apps with 120 calming botanical pages and 500+ matching navy and sage green clean-girl digital stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}/l/jqhhu`,
    baseTilt: RAW_TILTS[1],
    seed: Math.sin(1 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'black-clean-girl-notebook',
    slug: 'lkmpkw',
    gumroadOrder: 3,
    liveOnGumroad: true,
    title: 'Black Clean Girl Digital Notebook | 120 Pages + 500+ Aesthetic Stickers',
    shortTitle: 'Black Clean Girl Notebook',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Study & Notes',
    pagesLabel: '120 Pages + 500+ Stickers',
    themesLabel: 'Dark mode & neutral minimal',
    compatibility: 'GoodNotes, Notability & Xodo',
    price: '$12',
    year: 2026,
    rating: '4.9',
    coverColor: '#121316',
    spineColor: '#050506',
    endpaperColor: '#f19cb4',
    spineTextColor: '#f4f1ea',
    endpaperTextColor: '#141414',
    image: 'https://public-files.gumroad.com/0yzit3wonpi2nnu3epqx67qtbord',
    coverFit: 'portrait',
    interiorImage:
      'https://public-files.gumroad.com/nmiustah4bqx8i5m2fec8aurjzm8',
    gallery: [
      {
        src: 'https://public-files.gumroad.com/0yzit3wonpi2nnu3epqx67qtbord',
        label: 'Gumroad Cover · Black Clean Girl Digital Notebook',
      },
      {
        src: 'https://public-files.gumroad.com/nmiustah4bqx8i5m2fec8aurjzm8',
        label: 'Dark-Mode Minimalist Page Styles Overview',
      },
      {
        src: '/assets/aistudio/61obawcxpfxstj4xqlkl7t8uoher_4cf53ec0.webp',
        label: 'Obsidian Wildflower · Stay Strong Angel Cover',
      },
      {
        src: '/assets/aistudio/1_06435c61.png',
        label: 'Obsidian Wildflower · Classic Notebook Cover',
      },
      {
        src: 'https://public-files.gumroad.com/bvhpcpi2xddjehfx0q5nit8xi7at',
        label: 'Included 500+ Black Aesthetic PNG Stickers',
      },
    ],
    highlights: [
      '1 sleek dark-mode digital notebook with 120 versatile pages',
      '500+ black & neutral aesthetic pre-cropped PNG stickers',
      'Lined, dotted, grid, blank, and structured planner-style templates',
      'Built for GoodNotes, Notability, Xodo & dark-mode study notes',
    ],
    note: 'Stay organized in sleek dark-mode minimalism: 120 lined, dotted, grid, blank, and planner pages paired with 500+ pre-cropped black aesthetic digital stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}/l/lkmpkw`,
    baseTilt: RAW_TILTS[2],
    seed: Math.sin(2 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'flowery-clean-girl-notebook',
    slug: 'kbxock',
    gumroadOrder: 4,
    liveOnGumroad: true,
    title: 'Flowery Clean Girl Digital Notebook | 120 Pages + 500+ Aesthetic Stickers',
    shortTitle: 'Flowery Clean Girl Notebook',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Botanical',
    pagesLabel: '120 Pages + 500+ Stickers',
    themesLabel: 'Floral feminine · 120 pages',
    compatibility: 'GoodNotes, Notability & Xodo',
    price: '$12',
    year: 2026,
    rating: '4.9',
    coverColor: '#f6f1ea',
    spineColor: '#c9939e',
    endpaperColor: '#2d2326',
    spineTextColor: '#fffaf8',
    endpaperTextColor: '#f6f1ea',
    image: 'https://public-files.gumroad.com/vd1o3z51xvzkbdsgwwej9xff5hg4',
    coverFit: 'portrait',
    interiorImage: '/assets/aistudio/2_a1cd6dc5.png',
    gallery: [
      {
        src: 'https://public-files.gumroad.com/vd1o3z51xvzkbdsgwwej9xff5hg4',
        label: 'Gumroad Cover · Flowery Clean Girl Digital Notebook',
      },
      {
        src: 'https://public-files.gumroad.com/t7ai9b6x0ji9tebzksnkiu9b0a9f',
        label: 'Inside Floral Pages · 120 Hyperlinked & Printable Sheets',
      },
      {
        src: 'https://public-files.gumroad.com/mb9q4bq562bm5bkvoirmki69ojqn',
        label: 'Lined, Dotted, Grid & Floral Planner Spreads',
      },
      {
        src: '/assets/aistudio/121_cde4780a.png',
        label: 'Ivory Wildflower · Stay Strong Angel Cover',
      },
      {
        src: '/assets/aistudio/1__2__7b64a5a0.png',
        label: 'Ivory Wildflower · Notebook Cover',
      },
      {
        src: '/assets/aistudio/2_a1cd6dc5.png',
        label: 'Cherry Blossom Lined Notes Page',
      },
      {
        src: 'https://public-files.gumroad.com/1nhaxj1m7hfumg0nc9uushsf425g',
        label: '500+ Clean Girl Floral Stickers · Set 1',
      },
      {
        src: 'https://public-files.gumroad.com/1cz256sjxihub41hnhuu5eu9gcza',
        label: '500+ Clean Girl Floral Stickers · Set 2',
      },
      {
        src: 'https://public-files.gumroad.com/s8fzn6fv643owgwxuqwzzy3ugq9t',
        label: '500+ Clean Girl Floral Stickers · Set 3',
      },
    ],
    highlights: [
      '1 floral digital notebook with 120 soft, feminine minimalist pages',
      '500+ clean-girl aesthetic pre-cropped PNG stickers included',
      'Lined, dotted, grid, blank & cherry-blossom notes pages',
      'Instant digital download for GoodNotes, Notability & tablet study',
    ],
    note: 'Soft, feminine floral digital notebook featuring 120 lined, dotted, grid, blank, and planner pages plus 500+ pre-cropped clean-girl stickers for calm daily organization.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}/l/kbxock`,
    baseTilt: RAW_TILTS[3],
    seed: Math.sin(3 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'matcha-stickers',
    slug: 'free-matcha-aesthetic-stickers',
    objectType: 'sticker-sheet',
    title: 'Free Matcha Aesthetic Stickers | 3 Cozy Coquette & Organized Era Sheets',
    shortTitle: 'Matcha Aesthetic Stickers',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Creator & Packs',
    pagesLabel: '3 Matcha Sheets + Bonus',
    themesLabel: 'Iced Matcha · Satin Bows · Desk',
    compatibility: 'GoodNotes & Procreate',
    price: 'Free',
    isFree: true,
    year: 2026,
    rating: '5.0',
    coverColor: '#eef3e6',
    spineColor: '#768d5e',
    endpaperColor: '#25311e',
    spineTextColor: '#f9fbf5',
    endpaperTextColor: '#e4edd8',
    image: '/assets/aistudio/Sheet_1_White_BG_8aaf88cb.jpg',
    coverFit: 'contain',
    interiorImage: '/assets/aistudio/Sheet_2_White_BG_42b8da26.jpg',
    gallery: [
      {
        src: '/assets/aistudio/Sheet_1_White_BG_8aaf88cb.jpg',
        label: 'Sheet 1 · Iced Matcha, Satin Bows & Croissant',
      },
      {
        src: '/assets/aistudio/Sheet_2_White_BG_42b8da26.jpg',
        label: 'Sheet 2 · Dream Plan Achieve, Matcha & Headphones',
      },
      {
        src: '/assets/aistudio/Sheet_3_White_BG_cb39bce7.jpg',
        label: 'Sheet 3 · More Matcha Please & In My Organized Era',
      },
    ],
    highlights: [
      '100% Free aesthetic sticker pack for @hibamalik3 followers',
      '3 full high-resolution white-background matcha & pastel sticker sheets',
      'Features iced matcha lattes, satin bows, totes, laptops & cozy affirmations',
      'Ready to crop or drop into GoodNotes, Notability & Canva',
    ],
    note: 'Free community gift featuring 3 full matcha-green & blush sticker sheets packed with iced matcha lattes, satin ribbons, MacBook icons, and cozy affirmations.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}/l/gdahjp`,
    baseTilt: RAW_TILTS[4],
    seed: Math.sin(4 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'biology-study',
    slug: 'biology-study-planner',
    title: 'Biology Study Planner | 185 Undated Hyperlinked Pages + 40 Stickers',
    shortTitle: 'Biology Study Planner',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Study & Notes',
    pagesLabel: '185 pages',
    themesLabel: '4 themes · 40 stickers',
    compatibility: 'GoodNotes & Notability',
    price: '$9',
    year: 2026,
    rating: '4.9',
    coverColor: '#eeebe3',
    spineColor: '#4c5746',
    endpaperColor: '#232820',
    spineTextColor: '#f7f5ef',
    endpaperTextColor: '#dce3d5',
    image:
      '/assets/aistudio/Pinterest_pin_01_biology_study_planner_1991522b.jpg',
    coverFit: 'portrait',
    interiorImage: '/assets/aistudio/Listing_02_whats_inside_86ffe658.jpg',
    gallery: [
      {
        src: '/assets/aistudio/Pinterest_pin_01_biology_study_planner_1991522b.jpg',
        label: 'Dark Academia Study Cover',
      },
      {
        src: '/assets/aistudio/Listing_01_hero_e61e42c3.jpg',
        label: 'Full Collection Overview',
      },
      {
        src: '/assets/aistudio/Pinterest_pin_02_dark_academia_science_notes_2186a438.jpg',
        label: 'Dark Academia Science Notes',
      },
      {
        src: '/assets/aistudio/Listing_02_whats_inside_86ffe658.jpg',
        label: '185 Undated, Hyperlinked Pages',
      },
      {
        src: '/assets/aistudio/Listing_03_themes_7ea6fd20.jpg',
        label: '4 Scholarly Themes Included',
      },
      {
        src: '/assets/aistudio/Listing_04_features_d0ef27a6.jpg',
        label: 'Science-Ready Lab & Exam Trackers',
      },
      {
        src: '/assets/aistudio/Listing_05_stickers_9359838a.jpg',
        label: '40 Vintage Scientific Stickers',
      },
      {
        src: '/assets/aistudio/Listing_06_what_you_get_ef16e072.jpg',
        label: 'What You Get in Every Download',
      },
    ],
    highlights: [
      '185 undated, hyperlinked academic & lab planning pages',
      '4 scholarly color themes: Botanical Sage, Parchment, Ocean & Dark Academia',
      'Cornell notes, specimen logs, GPA calculator & revision timetables',
      'Includes 40 vintage scientific transparent PNG stickers',
    ],
    note: 'Undated, hyperlinked academic planner built for biology majors: 185 pages, 4 scholarly themes, lab prep, specimen logs, GPA calculators & 40 scientific stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[5],
    seed: Math.sin(5 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'chimmy-planner',
    slug: 'chimmy-digital-planner',
    title: 'Chimmy Digital Planner | Hyperlinked Monthly, Weekly & Habit PDF',
    shortTitle: 'Chimmy Digital Planner',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Cute Planners',
    pagesLabel: 'Hyperlinked PDF + PNG',
    themesLabel: 'Monthly · Weekly · Habit · Goals',
    compatibility: 'Tablet & Printable PDF',
    price: '$8',
    year: 2026,
    rating: '4.8',
    coverColor: '#fff4c4',
    spineColor: '#e0b01d',
    endpaperColor: '#1e1b14',
    spineTextColor: '#1a1710',
    endpaperTextColor: '#fde05e',
    image: '/assets/aistudio/Chimmy_Digital_Planner_Thumbnail_e2a7651c.png',
    coverFit: 'contain',
    interiorImage: '/assets/aistudio/Chimmy_Digital_Planner_Showcase_def0a710.png',
    gallery: [
      {
        src: '/assets/aistudio/Chimmy_Digital_Planner_Thumbnail_e2a7651c.png',
        label: 'Chimmy Digital Planner Thumbnail',
      },
      {
        src: '/assets/aistudio/Chimmy_Digital_Planner_Showcase_def0a710.png',
        label: 'Full Monthly, Weekly, Daily & Habit Showcase',
      },
      {
        src: '/assets/aistudio/Chimmy_Digital_Planner_Promo_Sheet_01a5ca4b.png',
        label: 'Hyperlinked Tabs & Printable Promo Sheet',
      },
    ],
    highlights: [
      'Hyperlinked monthly, weekly, daily, goals & notes tabs',
      'Includes printable PDF & high-resolution transparent PNG cover elements',
      'Bright sunny yellow layout with habit tracker & priority blocks',
    ],
    note: 'Bright, cheerful, and hyperlinked — monthly calendars, weekly priority blocks, daily to-dos, habit circles, and short/long-term goal sheets with printable PDFs.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[6],
    seed: Math.sin(6 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'cute-bunny',
    slug: 'cute-bunny-digital-planner',
    title: 'Cute Bunny Digital Planner | 212 Undated Pages + 140 Bunny Stickers',
    shortTitle: 'Cute Bunny Planner',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Cute Planners',
    pagesLabel: '212 pages',
    themesLabel: '6 themes · 140 stickers',
    compatibility: 'GoodNotes & Notability',
    price: '$11',
    year: 2026,
    rating: '4.9',
    coverColor: '#fdf2c5',
    spineColor: '#e5b869',
    endpaperColor: '#3a2b22',
    spineTextColor: '#2b211a',
    endpaperTextColor: '#fdf2c5',
    image: '/assets/aistudio/Listing_01_hero_2b3d1a9e.jpg',
    coverFit: 'contain',
    gallery: [
      {
        src: '/assets/aistudio/Listing_01_hero_2b3d1a9e.jpg',
        label: 'Cute Bunny Planner — Full Listing Hero',
      },
    ],
    highlights: [
      '212 undated hyperlinked pages in butter-cream gingham aesthetic',
      '6 soft pastel themes with habit, wellness & mood logs',
      '140 pre-cropped PNG bunny stickers included',
    ],
    note: 'Butter-cream gingham hyperlinked planner with 212 undated pages per edition, 6 pastel color themes, habit & mood logs, and 140 PNG bunny stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[7],
    seed: Math.sin(7 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'mallo-puppy',
    slug: 'mallo-dreamy-puppy-planner',
    title: "Mallo's Dreamy Puppy Planner | 212 Pages + 140 Stickers + 6 GIFs",
    shortTitle: "Mallo's Puppy Planner",
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Cute Planners',
    pagesLabel: '212 pages',
    themesLabel: '5 themes · 140 stickers + 6 GIFs',
    compatibility: 'GoodNotes & Notability',
    price: '$12',
    year: 2026,
    rating: '4.9',
    coverColor: '#e6def5',
    spineColor: '#8d7bb8',
    endpaperColor: '#252033',
    spineTextColor: '#ffffff',
    endpaperTextColor: '#e6def5',
    image: '/assets/aistudio/Listing_01_hero_dbdcf75e.jpg',
    coverFit: 'contain',
    gallery: [
      {
        src: '/assets/aistudio/Listing_01_hero_dbdcf75e.jpg',
        label: "Mallo's Dreamy Puppy Planner Overview",
      },
    ],
    highlights: [
      '212 undated pages across 5 dreamy floral gingham themes',
      'Includes budget, reading, meal & daily journal spreads',
      '140 PNG stickers + 6 looping animated GIF stickers',
    ],
    note: 'Soft floral gingham digital planner starring Mallo the puppy. Includes 5 dreamy color themes, hyperlinked tabs, budget & journal spreads, plus 6 animated GIFs.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[8],
    seed: Math.sin(8 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'cat-content',
    slug: 'cat-content-planner',
    title: 'Cat Content Planner | Social Media Calendar + 40 Calico Stickers',
    shortTitle: 'Cat Content Planner',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Creator & Packs',
    pagesLabel: '184 pages',
    themesLabel: '4 themes · 40 stickers',
    compatibility: 'Creators & Small Biz',
    price: '$10',
    year: 2026,
    rating: '4.8',
    coverColor: '#f9e1cf',
    spineColor: '#d98a5b',
    endpaperColor: '#2d221c',
    spineTextColor: '#fffaf5',
    endpaperTextColor: '#f9e1cf',
    image: '/assets/aistudio/Listing_01_hero_8d91849a.jpg',
    coverFit: 'contain',
    gallery: [
      {
        src: '/assets/aistudio/Listing_01_hero_8d91849a.jpg',
        label: 'Cat Content Planner — Social Media Studio',
      },
      {
        src: '/assets/aistudio/Listing_01_hero_04a62d64.jpg',
        label: "Companion · Rocco's Bold Planner Edition",
      },
      {
        src: '/assets/aistudio/Listing_03_themes_f4dc4495.jpg',
        label: '5 Bold Floral Gingham Theme Swatches',
      },
    ],
    highlights: [
      '184 creator planning pages for IG, TikTok, YouTube & Pinterest',
      'Includes content batching boards, analytics & brand collab logs',
      '40 illustrated calico cat PNG stickers across 4 warm themes',
    ],
    note: 'Plan IG, TikTok, YouTube, Pinterest & FB posts with batching boards, analytics logs, brand collab trackers and 40 illustrated calico cat stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[9],
    seed: Math.sin(9 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'minimal-floral',
    slug: 'minimal-floral-digital-planner',
    title: 'Minimal Floral Digital Planner | 212 Calm Botanical Pages',
    shortTitle: 'Minimal Floral Planner',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Botanical',
    pagesLabel: '212 pages',
    themesLabel: '4 themes · 44 floral stickers',
    compatibility: 'GoodNotes & Notability',
    price: '$9',
    year: 2026,
    rating: '4.9',
    coverColor: '#e7ebe3',
    spineColor: '#6f7c6b',
    endpaperColor: '#242922',
    spineTextColor: '#f7f5f0',
    endpaperTextColor: '#e7ebe3',
    image: '/assets/aistudio/Listing_01_hero_8f71c6a2.jpg',
    coverFit: 'contain',
    gallery: [
      {
        src: '/assets/aistudio/Listing_01_hero_8f71c6a2.jpg',
        label: 'Minimal Floral Planner — Full Overview',
      },
    ],
    highlights: [
      '212 undated hyperlinked pages with delicate botanical line art',
      '4 serene nature-inspired color themes + daily reflection prompts',
      'Includes 44 hand-drawn floral transparent PNG stickers',
    ],
    note: 'Bloom where you are planted. Calm botanical line art meets 212 undated hyperlinked pages, daily reflection prompts, and 44 delicate floral stickers.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[10],
    seed: Math.sin(10 * 91.7) * 0.5 + 0.5,
  },
  {
    id: 'digital-notebook-64',
    slug: 'tabbed-digital-notebook',
    title: 'Tabbed Digital Notebook | 64 Templates & Pastel Blue Collection',
    shortTitle: 'Tabbed Digital Notebook',
    creator: 'Hiba Malik',
    handle: '@hibamalik3',
    category: 'Study & Notes',
    pagesLabel: '64 templates',
    themesLabel: '16 tab colors · Pastel collection',
    compatibility: 'GoodNotes & Notability',
    price: '$7',
    year: 2026,
    rating: '4.8',
    coverColor: '#eedbd5',
    spineColor: '#9b6b62',
    endpaperColor: '#2d1f1c',
    spineTextColor: '#fffaf8',
    endpaperTextColor: '#eedbd5',
    image: '/assets/aistudio/Listing_01_hero_86019dbc.jpg',
    coverFit: 'contain',
    interiorImage:
      '/assets/aistudio/Pastel_Blue_Digital_Notebook_Collection_ed8c4654.png',
    gallery: [
      {
        src: '/assets/aistudio/Listing_01_hero_86019dbc.jpg',
        label: 'Tabbed Digital Notebook — 64 Page Templates',
      },
      {
        src: '/assets/aistudio/Pastel_Blue_Digital_Notebook_Collection_ed8c4654.png',
        label: 'Pastel Blue 6×8 Printable Lined Notebook Collection',
      },
    ],
    highlights: [
      '16 color-coded hyperlinked subject tabs for rapid note switching',
      '64 ruled, Cornell, grid, dot & diagram page templates',
      'Includes bonus Pastel Blue floral 6×8 lined notebook sheets',
    ],
    note: 'A richly structured 16-tab digital notebook with 64 ruled, Cornell, grid, and diagram templates — ideal for medical, science, and visual note-taking.',
    gumroadUrl: `${GUMROAD_PROFILE_URL}`,
    baseTilt: RAW_TILTS[11],
    seed: Math.sin(11 * 91.7) * 0.5 + 0.5,
  },
];
