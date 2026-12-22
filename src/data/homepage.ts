/**
 * CENTRALIZED HOMEPAGE CONFIGURATION
 * -----------------------------------
 * Edit THIS single file to swap your personal portrait, photos,
 * artwork, copy, stats, fun facts, contact links, or sticker placements.
 *
 * To replace any image:
 *   1. Drop your image into `public/assets/portraits/` or `public/assets/placeholders/`
 *   2. Update the `src` property on the matching entry below.
 */

export type PlaceholderSlotId =
  | 'mainPortrait'
  | 'secondaryPhoto'
  | 'heroProject'
  | 'eventPhoto'
  | 'taekwondoPhoto'
  | 'artworkPhoto'
  | 'travelPhoto'
  | 'projectSnapshot'
  | 'unicefGroup1'
  | 'unicefGroup2'
  | 'unicefGroup3'
  | 'funFactAviators'
  | 'funFactSweater';

export interface PlaceholderSlot {
  id: PlaceholderSlotId;
  /** Set to a path like '/assets/portraits/main-portrait.jpg' once ready. Leave null to render the intentional placeholder frame. */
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
  /** Typography treatment for the caption below the frame */
  noteStyle?: 'hand' | 'editorial';
  /** If true, renders as a transparent cutout without a hard photo frame once `src` is provided */
  cutoutMode?: boolean;
}

export const PLACEHOLDER_SLOTS: Record<PlaceholderSlotId, PlaceholderSlot> = {
  mainPortrait: {
    id: 'mainPortrait',
    src: '/assets/portraits/main-portrait.jpg',
    label: '[YOUR PORTRAIT HERE]',
    sublabel: 'portrait · 3:4',
    alt: 'Drishti Arora smiling in a peach lehenga holding a bouquet of red roses',
    aspectRatio: '3 / 4',
    fileHint: 'public/assets/portraits/main-portrait.jpg',
    accent: '#164BFF',
    note: 'yes, i keep the roses too',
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
    note: "hi, that's me",
    cutoutMode: false,
  },
  eventPhoto: {
    id: 'eventPhoto',
    src: '/assets/placeholders/event-01.jpg',
    label: '[EVENT PHOTOGRAPH]',
    sublabel: 'India Innovates 2026 · 4:3',
    alt: 'Drishti Arora and team seated together at India Innovates 2026',
    aspectRatio: '4 / 3',
    fileHint: 'public/assets/placeholders/event-01.jpg',
    accent: '#164BFF',
    note: 'chaotic good energy',
    noteStyle: 'editorial',
  },
  taekwondoPhoto: {
    id: 'taekwondoPhoto',
    src: '/assets/placeholders/taekwondo-medal.jpg',
    label: '[TAEKWONDO PHOTOGRAPH]',
    sublabel: 'SGFI state silver medal · 4:3',
    alt: 'Drishti Arora in a white Taekwondo dobok wearing her SGFI State Silver Medal',
    aspectRatio: '4 / 3',
    fileHint: 'public/assets/placeholders/taekwondo-medal.jpg',
    accent: '#FF3B1F',
    note: 'actual medal proof',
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
  unicefGroup1: {
    id: 'unicefGroup1',
    src: '/assets/placeholders/unicef-01.jpg',
    label: '[UNICEF YUWAAH]',
    sublabel: 'young peoples action team · 3:4',
    alt: 'Drishti Arora standing in front of a blue UNICEF backdrop with event pass',
    aspectRatio: '3 / 4',
    fileHint: 'public/assets/placeholders/unicef-01.jpg',
    accent: '#164BFF',
    note: 'UNICEF YuWaah',
  },
  unicefGroup2: {
    id: 'unicefGroup2',
    src: '/assets/placeholders/unicef-02.jpg',
    label: '[BETWEEN CALLS]',
    sublabel: 'headphones & lanyard · 4:3',
    alt: 'Drishti Arora wearing black headphones and a purple lanyard in a glass-walled office',
    aspectRatio: '4 / 3',
    fileHint: 'public/assets/placeholders/unicef-02.jpg',
    accent: '#0D0D0D',
    note: 'between meetings',
  },
  unicefGroup3: {
    id: 'unicefGroup3',
    src: '/assets/placeholders/unicef-03.jpg',
    label: '[BEHIND THE SCENES]',
    sublabel: 'set build · pink room',
    alt: 'Drishti Arora smiling on a bamboo ladder inside a bright pink room with DRISHTI label',
    aspectRatio: '16 / 7',
    fileHint: 'public/assets/placeholders/unicef-03.jpg',
    accent: '#FF3B9A',
    note: 'on-set energy',
  },
  funFactAviators: {
    id: 'funFactAviators',
    src: '/assets/placeholders/aviators.jpg',
    label: '[MINI DRISHTI]',
    sublabel: 'archival evidence · 4:5',
    alt: 'Childhood throwback photograph of Drishti Arora wearing oversized aviator sunglasses',
    aspectRatio: '4 / 5',
    fileHint: 'public/assets/placeholders/aviators.jpg',
    accent: '#FFC226',
    note: 'no such thing as overdressing',
  },
  funFactSweater: {
    id: 'funFactSweater',
    src: '/assets/placeholders/sweater.jpg',
    label: '[COZY MODE]',
    sublabel: 'off-duty · 4:3',
    alt: 'Drishti Arora smiling in a cream knit sweater',
    aspectRatio: '4 / 3',
    fileHint: 'public/assets/placeholders/sweater.jpg',
    accent: '#FF3B1F',
    note: '10x intensity, even on rest days',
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

export const HERO_CTA = {
  buttonText: "Got money? I've got questionable ideas.",
  supportingText: "Let's make something happen.",
  targetHref: '#contact',
} as const;

export const NAV_ITEMS = [
  { id: 'nav-home', label: 'drishti*', href: '#top' },
  { id: 'nav-work', label: 'work', href: '#work' },
  { id: 'nav-about', label: 'about', href: '#about' },
  { id: 'nav-more', label: 'more', href: '#archive' },
] as const;

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  accent: '#164BFF' | '#FF3B1F' | '#FFC226' | '#0D0D0D' | '#FF3B9A' | '#8DC61E';
}

export const CONTACT_SECTION = {
  eyebrow: '04 / hire me, fund something, or say hi',
  headingLead: "Let's make",
  headingSerif: 'something happen.',
  intro:
    "Whether you need someone to build partnerships, run a room of 5,000+ people, or turn a weird half-sentence idea into a real event, pick a channel below.",
  calLink: 'https://cal.com/drishti-arora',
  socials: [
    {
      id: 'social-cal',
      label: 'Cal.com',
      handle: 'cal.com/drishti-arora',
      href: 'https://cal.com/drishti-arora',
      accent: '#FF3B1F',
    },
    {
      id: 'social-linkedin',
      label: 'LinkedIn',
      handle: 'in/drishti-arora1',
      href: 'https://www.linkedin.com/in/drishti-arora1/',
      accent: '#164BFF',
    },
    {
      id: 'social-x',
      label: 'X (Twitter)',
      handle: '@drishti_arora',
      href: 'https://x.com/drishti_arora',
      accent: '#0D0D0D',
    },
    {
      id: 'social-instagram',
      label: 'Instagram',
      handle: '@drishti._.arora',
      href: 'https://www.instagram.com/drishti._.arora/',
      accent: '#FF3B9A',
    },
    {
      id: 'social-threads',
      label: 'Threads',
      handle: '@drishti._.arora',
      href: 'https://www.threads.com/@drishti._.arora',
      accent: '#0D0D0D',
    },
    {
      id: 'social-github',
      label: 'GitHub',
      handle: 'Drishti-arora01',
      href: 'https://github.com/Drishti-arora01/',
      accent: '#8DC61E',
    },
  ] as SocialLink[],
} as const;

export const TERMS_MODAL_DATA = {
  title: 'Terms & Conditions of Knowing Drishti',
  subtitle: 'Section 404: legally non-binding, spiritually accurate.',
  clauses: [
    'She is constantly high. High on copium, but will hype you like nobody else.',
    'Probably too excited to handle the one person you need at an event to make the vibe.',
    'May introduce you to someone who changes your life. Or someone who needs your introduction.',
    'Strongly believes overdressing is not a crime.',
    'Will probably keep a random object from an event that happened three years ago.',
    'Has an unhealthy amount of enthusiasm for interesting people and interesting projects.',
  ],
} as const;

/**
 * Typewriter introduction paragraphs.
 * Conversational, human, zero corporate jargon, zero em dashes.
 */
export const INTRO_HEADING = {
  lead: 'This is me,',
  serif: 'and this is what I do.',
};

export const INTRO_PARAGRAPHS: string[] = [
  "Hi, I'm Drishti. If you were expecting a tidy résumé with three bullet points about synergy, you took a wrong turn on the internet. I make things, organize loud rooms full of curious people, pitch wild ideas until sponsors say yes, and occasionally disappear into a sketchbook or a half-baked website at 2 a.m.",
  "Most days I'm bouncing between tech, design, communities, and events: learning in public, mentoring students who remind me why starting is fun, and collecting side quests like stickers on a laptop lid. Sometimes it's hackathons. Sometimes it's partnerships. Sometimes it's just making a poster because the typography in my head won't shut up.",
  "This corner of the web is my living archive: the numbers that prove I actually ship, the random objects that feel like me, and a bunch of snapshots from things I've built or wandered into. Poke around. Click the stickers. Leave the sound on if you like tiny mechanical noises.",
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
    eyebrow: '01 / sponsorships & hackathons',
    annotation: 'cold emails, warm intros & execution',
    items: [
      {
        id: 'stat-usd-30k',
        figure: '$30,000+',
        label: 'combined value of cash & in-kind sponsorships secured',
        context: 'total sponsorships secured across partnerships (not cash raised)',
        scopeNote: 'personal',
        accent: '#FF3B1F',
        size: 'xl',
        rotation: -1.5,
      },
      {
        id: 'stat-hackathons',
        figure: '14+',
        label: 'hackathons supported',
        context: 'concept development and improvement, event operations, execution and coordination',
        scopeNote: 'personal',
        accent: '#0D0D0D',
        size: 'lg',
        rotation: -0.8,
      },
      {
        id: 'stat-hack-reach',
        figure: '15,000+',
        label: 'participants reached through hackathons',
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
    ] as ProofStat[],
  },
  events: {
    eyebrow: '03 / events & operations',
    annotation: 'events i organized & coordinated',
    items: [
      {
        id: 'stat-ii-reg',
        figure: '25K+',
        label: 'registrations for India Innovates 2026',
        context: 'an event I organized at scale',
        scopeNote: 'event',
        accent: '#FF3B1F',
        size: 'xl',
        rotation: 0.9,
      },
      {
        id: 'stat-ii-part',
        figure: '5K+',
        label: 'participants at India Innovates 2026',
        context: 'event I organized with 5K+ participants',
        scopeNote: 'event',
        accent: '#164BFF',
        size: 'lg',
        rotation: -1.4,
      },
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
    ] as ProofStat[],
  },
  maximally: {
    eyebrow: '04 / maximally & mfhop',
    annotation: 'building the organizer & partner federation',
    items: [
      {
        id: 'stat-mfhop',
        figure: '150+',
        label: 'organizers and partners in MFHOP',
        context:
          'created the Maximally Federation of hackathon organizers and partners (MFHOP), focused on concept improvement and operational execution',
        scopeNote: 'network',
        accent: '#164BFF',
        size: 'lg',
        rotation: 1.2,
      },
    ] as ProofStat[],
  },
  recognition: {
    eyebrow: '05 / achievements & selected rooms',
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
        label: 'builders at Y Combinator Startup School India',
        context: 'selected among 2,000 builders',
        scopeNote: 'recognition',
        accent: '#FF3B1F',
        size: 'lg',
        rotation: 1.0,
      },
      {
        id: 'stat-auto-olympiad',
        figure: '175 / 136K',
        label: 'National Automobile Olympiad finalist',
        context: "top 175 out of 136,000 (unfortunately I couldn't attend finals)",
        scopeNote: 'recognition',
        accent: '#FFC226',
        size: 'md',
        rotation: -1.1,
      },
      {
        id: 'stat-taekwondo',
        figure: 'SILVER',
        label: 'State Silver Medalist in Taekwondo (SGFI)',
        context: 'actual medal, actual dobok',
        scopeNote: 'recognition',
        accent: '#0D0D0D',
        size: 'md',
        rotation: 0.9,
      },
    ] as ProofStat[],
  },
};

export interface FunFactItem {
  num: string;
  title: string;
  body: string;
  accent: '#164BFF' | '#FF3B1F' | '#FFC226' | '#0D0D0D' | '#FF3B9A' | '#8DC61E';
  rotate: number;
  span?: 'wide' | 'tall' | 'normal';
}

export const FUN_FACTS: FunFactItem[] = [
  {
    num: '01',
    title: 'Nomad at heart.',
    body: "Give me a sufficiently good travel itinerary with seasonal events, interesting places and things happening around the world, and I will happily carry my suitcase everywhere. I simply don't have the money to live like a nomad yet.",
    accent: '#164BFF',
    rotate: -1.1,
    span: 'wide',
  },
  {
    num: '02',
    title: 'I collect garbage. Literally.',
    body: 'If somebody gives me a flower, I will preserve that wilted flower for as long as humanly possible. If something fun happens at a party, I might keep the champagne bottle cap as a souvenir. I have actual boxes in my wardrobe drawers filled with these things.',
    accent: '#FF3B1F',
    rotate: 1.3,
    span: 'tall',
  },
  {
    num: '03',
    title: 'There is no such thing as overdressing.',
    body: "I genuinely believe people should go all out. I think underdressing is a thing. Overdressing isn't.",
    accent: '#FF3B9A',
    rotate: -1.5,
  },
  {
    num: '04',
    title: 'Everything at 10x intensity.',
    body: "If you want to do life well, do everything at maximum intensity. Work, learning something new, building something, or partying until 5 AM: do it properly. I don't believe in doing things halfway.",
    accent: '#0D0D0D',
    rotate: 0.9,
    span: 'wide',
  },
  {
    num: '05',
    title: 'A ray full of sunshine.',
    body: 'Someone once described me as "a ray full of sunshine". I quite like that description.',
    accent: '#FFC226',
    rotate: -0.8,
  },
  {
    num: '06',
    title: 'Your favourite connector.',
    body: 'In a group setting, I naturally become the person who knows everybody. I like being the person people approach when they need something handled, or when they need an introduction to the right person.',
    accent: '#164BFF',
    rotate: 1.1,
  },
  {
    num: '07',
    title: 'My dreams are weird.',
    body: 'I have unusually vivid dreams and can sometimes lucid dream.',
    accent: '#8DC61E',
    rotate: -1.4,
  },
  {
    num: '08',
    title: 'An unnecessarily extensive music library.',
    body: "I listen to practically everything, from Ritviz to Doja Cat. I don't really believe in sticking to one genre.",
    accent: '#FF3B9A',
    rotate: 1.4,
  },
  {
    num: '09',
    title: 'Beverages over everything.',
    body: "I love experimenting with beverages. Coffee, matcha, weird sodas, whatever looks interesting. For the record: I don't drink alcohol at all.",
    accent: '#FF3B1F',
    rotate: -0.9,
  },
  {
    num: '10',
    title: 'My 10K steps are a disclaimer, not a goal.',
    body: "Most people aim for 10,000 steps a day. I average that even when I'm staying home. I walk when I'm anxious, and when I'm particularly anxious, 30,000 steps is practically a casual Tuesday. My fitness tracker has witnessed things.",
    accent: '#0D0D0D',
    rotate: 0.8,
    span: 'wide',
  },
];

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
