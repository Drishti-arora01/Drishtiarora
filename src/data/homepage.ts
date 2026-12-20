/**
 * CENTRALIZED HOMEPAGE CONFIGURATION
 * -----------------------------------
 * Edit THIS single file to swap your personal portrait, photos,
 * artwork, copy, stats, or sticker placements.
 *
 * To replace any placeholder image:
 *   1. Drop your image into `public/assets/portraits/` or `public/assets/placeholders/`
 *   2. Change `src: null` below to `src: '/assets/portraits/your-file.png'`
 */

export type PlaceholderSlotId =
  | 'mainPortrait'
  | 'secondaryPhoto'
  | 'heroProject'
  | 'eventPhoto'
  | 'artworkPhoto'
  | 'travelPhoto'
  | 'projectSnapshot';

export interface PlaceholderSlot {
  id: PlaceholderSlotId;
  /** Set to a path like '/assets/portraits/main-portrait.png' once ready. Leave null to render the intentional placeholder frame. */
  src: string | null;
  label: string;
  sublabel: string;
  alt: string;
  aspectRatio: string;
  /** File path hint displayed on the placeholder frame */
  fileHint: string;
  /** Visual accent color used for subtle registration/tape marks (canvas stays pure #FFFFFF) */
  accent: '#164BFF' | '#FF3B1F' | '#FFC226' | '#0D0D0D' | '#FF3B9A' | '#8DC61E';
  note?: string;
  /** If true, renders as a transparent cutout without a hard photo frame once `src` is provided */
  cutoutMode?: boolean;
}

export const PLACEHOLDER_SLOTS: Record<PlaceholderSlotId, PlaceholderSlot> = {
  mainPortrait: {
    id: 'mainPortrait',
    src: '/assets/portraits/main-portrait.jpg',
    label: '[YOUR PORTRAIT HERE]',
    sublabel: 'portrait · 3:4',
    alt: 'Drishti Arora smiling in front of a blue UNICEF backdrop',
    aspectRatio: '3 / 4',
    fileHint: 'public/assets/portraits/main-portrait.jpg',
    accent: '#164BFF',
    note: 'UNICEF YuWaah · hello!',
    cutoutMode: false,
  },
  heroProject: {
    id: 'heroProject',
    src: '/assets/placeholders/project-01.jpg',
    label: '[PROJECT IMAGE]',
    sublabel: 'hackathon poster · 1:1',
    alt: 'Nexus Hacks 2026 AI x Robotics Hackathon poster by Phaser.in',
    aspectRatio: '1 / 1',
    fileHint: 'public/assets/placeholders/project-01.jpg',
    accent: '#FF3B1F',
    note: 'latest obsession',
  },
  secondaryPhoto: {
    id: 'secondaryPhoto',
    src: '/assets/placeholders/secondary-photo.jpg',
    label: '[PERSONAL PHOTO / CUTOUT]',
    sublabel: 'candid moment · 4:5',
    alt: 'Drishti Arora smiling in a blue and cream smiley knit cardigan',
    aspectRatio: '4 / 5',
    fileHint: 'public/assets/placeholders/secondary-photo.jpg',
    accent: '#FF3B9A',
    note: 'hi, that’s me',
    cutoutMode: false,
  },
  eventPhoto: {
    id: 'eventPhoto',
    src: '/assets/placeholders/event-01.jpg',
    label: '[EVENT PHOTOGRAPH]',
    sublabel: 'room full of builders · 4:3',
    alt: 'Drishti Arora and friends seated together at India Innovates 2026',
    aspectRatio: '4 / 3',
    fileHint: 'public/assets/placeholders/event-01.jpg',
    accent: '#164BFF',
    note: 'chaotic good energy',
  },
  artworkPhoto: {
    id: 'artworkPhoto',
    src: '/assets/placeholders/artwork-01.jpg',
    label: '[ARTWORK PLACEHOLDER]',
    sublabel: 'sketch portrait · 4:5',
    alt: 'Pencil-sketch style portrait illustration of Drishti Arora',
    aspectRatio: '4 / 5',
    fileHint: 'public/assets/placeholders/artwork-01.jpg',
    accent: '#FF3B1F',
    note: 'made at 2am',
  },
  travelPhoto: {
    id: 'travelPhoto',
    src: '/assets/placeholders/travel-01.jpg',
    label: '[TRAVEL PHOTOGRAPH]',
    sublabel: 'late night desk · 16:9',
    alt: 'Drishti Arora working under a warm desk lamp with notebook and laptop',
    aspectRatio: '16 / 9',
    fileHint: 'public/assets/placeholders/travel-01.jpg',
    accent: '#FFC226',
    note: 'mid-idea mode',
  },
  projectSnapshot: {
    id: 'projectSnapshot',
    src: '/assets/placeholders/project-02.jpg',
    label: '[PROJECT IMAGE]',
    sublabel: 'celestial mehndi · 4:5',
    alt: 'Drishti Arora smiling while showing sun, moon, and star henna art on her hand',
    aspectRatio: '4 / 5',
    fileHint: 'public/assets/placeholders/project-02.jpg',
    accent: '#8DC61E',
    note: 'hand-drawn everything',
  },
};

/**
 * Processed objects and die-cut stickers stored locally under `public/assets/`.
 * Originals are kept untouched in `public/assets/references/`.
 */
export const VISUAL_ASSETS = {
  headlineChair: '/assets/processed/headline-chair.png',
  keycapOrange: '/assets/processed/keycap-orange.png',
  camera: '/assets/processed/camera.png',
  coldBrew: '/assets/processed/cold-brew.png',
  cdrom: '/assets/processed/cdrom.png',
  floppyLime: '/assets/processed/floppy-lime.png',
  typewriter: '/assets/processed/typewriter.png',
  ticketArchive: '/assets/processed/ticket-archive.png',
  flowerVermilion: '/assets/stickers/flower-vermilion.png',
  starCobalt: '/assets/stickers/star-cobalt.png',
  smileyPink: '/assets/stickers/smiley-pink.png',
  stampDelhi: '/assets/stickers/stamp-delhi.png',
} as const;

export const SITE_META = {
  brand: 'drishti*',
  tagline: 'the archive of all the random sh*t i do.',
  email: 'drishtiarora342@gmail.com',
  location: 'india · online everywhere',
  year: '2026',
  philosophy: 'make the internet feel personal again.',
} as const;

export const NAV_ITEMS = [
  { id: 'nav-home', label: 'drishti*', href: '#top', cursor: 'HOME' },
  { id: 'nav-work', label: 'work', href: '#work', cursor: 'NUMBERS' },
  { id: 'nav-about', label: 'about', href: '#about', cursor: 'STORY' },
  { id: 'nav-more', label: 'more', href: '#archive', cursor: 'SLOTS' },
] as const;

/**
 * Typewriter introduction paragraphs.
 * Conversational, human, zero corporate jargon.
 */
export const INTRO_HEADING = {
  lead: 'This is me,',
  serif: 'and this is what I do.',
};

export const INTRO_PARAGRAPHS: string[] = [
  "Hi, I'm Drishti. If you were expecting a tidy résumé with three bullet points about synergy, you took a wrong turn on the internet. I make things, organize loud rooms full of curious people, pitch wild ideas until sponsors say yes, and occasionally disappear into a sketchbook or a half-baked website at 2 a.m.",
  "Most days I'm bouncing between tech, design, communities, and events — learning in public, mentoring students who remind me why starting is fun, and collecting side quests like stickers on a laptop lid. Sometimes it's hackathons. Sometimes it's partnerships. Sometimes it's just making a poster because the typography in my head won't shut up.",
  "This corner of the web is my living archive: the numbers that prove I actually ship, the random objects that feel like me, and a bunch of blank frames I'm slowly filling in. Poke around. Click the stickers. Leave the sound on if you like tiny mechanical noises.",
];

export interface ProofStat {
  id: string;
  figure: string;
  unit?: string;
  label: string;
  context: string;
  scopeNote: 'personal' | 'network' | 'event' | 'recognition';
  accent: '#164BFF' | '#FF3B1F' | '#FFC226' | '#0D0D0D' | '#FF3B9A' | '#8DC61E';
  size: 'xl' | 'lg' | 'md';
  rotation: number;
}

export const STAT_GROUPS = {
  sponsorships: {
    eyebrow: '01 / sponsorships & growth',
    annotation: 'cold emails, warm intros & persistence',
    items: [
      {
        id: 'stat-usd-30k',
        figure: '$30K+',
        label: 'in cash & in-kind sponsorships closed',
        context: 'across partnerships I personally pitched & closed',
        scopeNote: 'personal',
        accent: '#FF3B1F',
        size: 'xl',
        rotation: -1.5,
      },
      {
        id: 'stat-inr-25l',
        figure: '₹25L+',
        label: 'sponsorships closed at Maximally alone',
        context: 'personal sponsorship contribution',
        scopeNote: 'personal',
        accent: '#164BFF',
        size: 'lg',
        rotation: 1.2,
      },
      {
        id: 'stat-hackathons',
        figure: '14+',
        label: 'hackathons supported through Maximally',
        context: 'behind the scenes keeping things funded & moving',
        scopeNote: 'personal',
        accent: '#0D0D0D',
        size: 'md',
        rotation: -0.8,
      },
      {
        id: 'stat-hack-reach',
        figure: '15,000+',
        label: 'participants reached through those hackathons',
        context: 'overall hackathon program reach',
        scopeNote: 'event',
        accent: '#FFC226',
        size: 'lg',
        rotation: 0.7,
      },
    ] as ProofStat[],
  },
  communities: {
    eyebrow: '02 / communities & education',
    annotation: 'people > slideshows',
    items: [
      {
        id: 'stat-judges',
        figure: '60+',
        label: 'leaders in my global judge network',
        context: 'builders, operators & mentors I brought into the orbit',
        scopeNote: 'network',
        accent: '#164BFF',
        size: 'lg',
        rotation: -1,
      },
      {
        id: 'stat-phaser',
        figure: '1,200+',
        label: 'students reached through Phaser',
        context: 'community & workshop reach',
        scopeNote: 'event',
        accent: '#FF3B9A',
        size: 'lg',
        rotation: 1.4,
      },
      {
        id: 'stat-offline',
        figure: '30+',
        label: 'offline sessions',
        context: 'actual rooms, actual whiteboards',
        scopeNote: 'personal',
        accent: '#0D0D0D',
        size: 'md',
        rotation: -1.8,
      },
      {
        id: 'stat-online',
        figure: '10+',
        label: 'online sessions',
        context: 'screens, Q&As & late-night demos',
        scopeNote: 'personal',
        accent: '#FF3B1F',
        size: 'md',
        rotation: 1.1,
      },
      {
        id: 'stat-mentored',
        figure: '100+',
        label: 'students mentored one-on-one',
        context: 'portfolio reviews, prep & honest advice',
        scopeNote: 'personal',
        accent: '#8DC61E',
        size: 'lg',
        rotation: -0.6,
      },
      {
        id: 'stat-mfhop',
        figure: '150+',
        label: 'members in the MFHOP community',
        context: 'community cohort size',
        scopeNote: 'network',
        accent: '#164BFF',
        size: 'md',
        rotation: 1.6,
      },
    ] as ProofStat[],
  },
  events: {
    eyebrow: '03 / events & operations',
    annotation: 'clipboards, walkie-talkies & iced coffee',
    items: [
      {
        id: 'stat-edge-city',
        figure: '400+',
        label: 'founders & attendees coordinated at Edge City India',
        context: 'on-ground operations & coordination',
        scopeNote: 'personal',
        accent: '#0D0D0D',
        size: 'lg',
        rotation: -0.9,
      },
      {
        id: 'stat-ii-reg',
        figure: '25K+',
        label: 'registrations for India Innovates 2026',
        context: 'total event registrations',
        scopeNote: 'event',
        accent: '#FF3B1F',
        size: 'xl',
        rotation: 0.9,
      },
      {
        id: 'stat-ii-part',
        figure: '5K+',
        label: 'participants at India Innovates 2026',
        context: 'total on-ground / active event participants',
        scopeNote: 'event',
        accent: '#164BFF',
        size: 'lg',
        rotation: -1.4,
      },
    ] as ProofStat[],
  },
  recognition: {
    eyebrow: '04 / selected & somehow let in',
    annotation: 'still grateful, still winging it',
    items: [
      {
        id: 'stat-unicef',
        figure: '43 / ~6,000',
        label: "UNICEF YuWaah's Young People's Action Team",
        context: 'selected as one of 43 members from nearly 6,000 applicants',
        scopeNote: 'recognition',
        accent: '#164BFF',
        size: 'lg',
        rotation: -0.7,
      },
      {
        id: 'stat-yc',
        figure: '2,000',
        label: 'builders — Y Combinator Startup School India',
        context: 'selected among 2,000 builders',
        scopeNote: 'recognition',
        accent: '#FF3B1F',
        size: 'lg',
        rotation: 1.0,
      },
    ] as ProofStat[],
  },
};

export interface StickerConfig {
  id: string;
  src: string;
  alt: string;
  width: number;
  initialRotate: number;
  caption?: string;
  sound: 'pop' | 'shutter' | 'flick' | 'mechanical';
  draggable?: boolean;
  /** Desktop positioning percentage relative to hero stage */
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  zIndex?: number;
}

export const HERO_STICKERS: StickerConfig[] = [
  {
    id: 'stk-star-cobalt',
    src: VISUAL_ASSETS.starCobalt,
    alt: 'Cobalt blue risograph starburst sticker',
    width: 80,
    initialRotate: -14,
    sound: 'pop',
    draggable: true,
    top: '9%',
    left: '20%',
    zIndex: 8,
  },
  {
    id: 'stk-flower-vermilion',
    src: VISUAL_ASSETS.flowerVermilion,
    alt: 'Vermilion risograph flower sticker',
    width: 82,
    initialRotate: 12,
    sound: 'pop',
    draggable: true,
    bottom: '16%',
    left: '27%',
    zIndex: 9,
  },
  {
    id: 'stk-smiley-pink',
    src: VISUAL_ASSETS.smileyPink,
    alt: 'Playful bubblegum pink smiley sticker',
    width: 72,
    initialRotate: -9,
    sound: 'pop',
    draggable: true,
    top: '51%',
    right: '24%',
    zIndex: 9,
  },
  {
    id: 'stk-stamp-delhi',
    src: VISUAL_ASSETS.stampDelhi,
    alt: 'Archive Delhi 2026 cobalt blue rubber stamp',
    width: 102,
    initialRotate: 11,
    sound: 'flick',
    draggable: true,
    top: '3%',
    right: '23%',
    zIndex: 6,
  },
  {
    id: 'stk-cdrom',
    src: VISUAL_ASSETS.cdrom,
    alt: 'Holographic CD-R disc with marker smiley',
    width: 96,
    initialRotate: -18,
    sound: 'mechanical',
    draggable: true,
    bottom: '5%',
    right: '19%',
    zIndex: 7,
  },
];
