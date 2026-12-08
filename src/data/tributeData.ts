export type MemoryCategory = 'childhood' | 'journeys' | 'moments';

export interface MemoryItem {
  id: string;
  title: string;
  eraLabel: string;
  category: MemoryCategory;
  caption: string;
  imageUrl: string;
  objectPosition?: string;
}

export interface PersonalWish {
  id: string;
  title: string;
  theme: string;
  message: string;
  footnote: string;
}

export interface PersonalTraitNote {
  id: string;
  title: string;
  subtitle: string;
  frontNote: string;
  secretNote: string;
  codeTag: string;
}

export interface ThenNowPair {
  id: string;
  label: string;
  thenImage: string;
  thenCaption: string;
  nowImage: string;
  nowCaption: string;
}

export const LOCK_AVATAR_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.48.00_PM_a3132d07.jpeg';

export const HERO_CHILDHOOD_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.58_PM__1__db8b4b83.jpeg';

export const HERO_RECENT_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.59_PM__2__50b3f14c.jpeg';

export const THEN_NOW_PAIRS: ThenNowPair[] = [
  {
    id: 'pair-1',
    label: 'The Same Warm Eyes',
    thenImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.58_PM__1__db8b4b83.jpeg',
    thenCaption: 'Little Sahil in his winter beanie',
    nowImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.48.00_PM_a3132d07.jpeg',
    nowCaption: 'Chapter 30 · Sharp & Gracious',
  },
  {
    id: 'pair-2',
    label: 'Simplicity & Grace',
    thenImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.58_PM_8e0a9090.jpeg',
    thenCaption: 'Traditional cap & quiet confidence',
    nowImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.55_PM_4a702df3.jpeg',
    nowCaption: 'Blessed days in Madinah',
  },
  {
    id: 'pair-3',
    label: 'Curiosity to Confidence',
    thenImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.57_PM_cc75671e.jpeg',
    thenCaption: 'Toy in hand, ready to explore',
    nowImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.56_PM_20f8fa38.jpeg',
    nowCaption: 'Celebrating life’s milestones',
  },
];

export const SAHIL_MEMORIES: MemoryItem[] = [
  // Childhood (3)
  {
    id: 'child-1',
    title: 'Little Winter Explorer',
    eraLabel: 'Childhood',
    category: 'childhood',
    caption:
      'Bundled up in your checkered blue sweater and cozy knit beanie—still my favorite little version of you.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.58_PM__1__db8b4b83.jpeg',
    objectPosition: 'object-center',
  },
  {
    id: 'child-2',
    title: 'Doorway Smile',
    eraLabel: 'Early Years',
    category: 'childhood',
    caption:
      'Tiny sandals, bright eyes, and a little green toy in hand—you already had the sweetest spark.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.57_PM_cc75671e.jpeg',
    objectPosition: 'object-center',
  },
  {
    id: 'child-3',
    title: 'Growing Up With Grace',
    eraLabel: 'School Days',
    category: 'childhood',
    caption:
      'Calm, polite, and carrying that same gentle gaze that never changed as you grew.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.58_PM_8e0a9090.jpeg',
    objectPosition: 'object-top',
  },

  // Journeys & Umrah (4)
  {
    id: 'journey-1',
    title: 'Peace in Madinah',
    eraLabel: 'Umrah Journey',
    category: 'journeys',
    caption:
      'Inside Masjid al-Nabawi—one of the purest, most peaceful memories of your life.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.55_PM_4a702df3.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'journey-2',
    title: 'Miqat Qarn al-Manazil',
    eraLabel: 'Sacred Night',
    category: 'journeys',
    caption:
      'Standing in Ihram beneath the night lights—may Allah invite you back again and again.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.53_PM_8a2032bd.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'journey-3',
    title: 'Ihram Reflections',
    eraLabel: 'Umrah',
    category: 'journeys',
    caption:
      'A quiet moment before beginning a journey full of prayers and gratitude.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.54_PM_7e009dc0.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'journey-4',
    title: 'Stadium Floodlights',
    eraLabel: 'Match Night',
    category: 'journeys',
    caption:
      'Cheering with the Zalmi flag in hand—no one brings better energy to a match night than you.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.48.00_PM__1__0775088e.jpeg',
    objectPosition: 'object-top',
  },

  // Style & Moments (11)
  {
    id: 'moment-1',
    title: 'Midnight Bow Tie',
    eraLabel: 'Black-Tie',
    category: 'moments',
    caption:
      'Always effortless when it counts—sharp, poised, and looking your absolute best.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.48.00_PM_a3132d07.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-2',
    title: 'The Royal Armchair',
    eraLabel: 'Celebration',
    category: 'moments',
    caption:
      'Emerald and gold tailoring—calm confidence written all over this frame.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.59_PM__2__50b3f14c.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-3',
    title: 'Gold Tie & Smile',
    eraLabel: 'Festive Evening',
    category: 'moments',
    caption:
      'Caught mid-smile—this is the warm, genuine Sahil everyone loves being around.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.59_PM__1__6d2db3f5.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-4',
    title: 'Rooftop Dinner Lights',
    eraLabel: 'Dinner Out',
    category: 'moments',
    caption:
      'City lights, great food on the way, and your favorite kind of evening.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.48_PM_c267a7f4.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-5',
    title: 'Flowers & Milestone',
    eraLabel: 'Special Day',
    category: 'moments',
    caption:
      'Suit, sunglasses, and fresh flowers—always showing up with warmth and class.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.56_PM_20f8fa38.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-6',
    title: 'Golden Waistcoat',
    eraLabel: 'Traditional',
    category: 'moments',
    caption:
      'White kurta and patterned gold waistcoat—traditional elegance suits you effortlessly.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.59_PM_45d5a125.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-7',
    title: 'Home & Heritage',
    eraLabel: 'Classic',
    category: 'moments',
    caption:
      'Grounded, humble, and always ready with a helping hand.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.49_PM_d1ab7f19.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-8',
    title: 'Rolled Sleeves',
    eraLabel: 'Afternoon Out',
    category: 'moments',
    caption:
      'Taking a breather from code and screens to enjoy the day outside.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.50_PM_0e34ac3d.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-9',
    title: 'Aviators & Breeze',
    eraLabel: 'Daytime',
    category: 'moments',
    caption:
      'Sun out, sunglasses on—probably already thinking about where to travel or eat next.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.52_PM_e2d88d86.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-10',
    title: 'Stepping Forward',
    eraLabel: 'Promenade',
    category: 'moments',
    caption:
      'Steady stride into your 30th year—may every step lead somewhere wonderful.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.51_PM_53412a3b.jpeg',
    objectPosition: 'object-top',
  },
  {
    id: 'moment-11',
    title: 'The Salute',
    eraLabel: 'Lighthearted',
    category: 'moments',
    caption:
      'A playful salute that shows the fun, spirited side behind your serious focus.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.47.54_PM__1__561cc618.jpeg',
    objectPosition: 'object-top',
  },
];

export const PERSONAL_TRAIT_NOTES: PersonalTraitNote[] = [
  {
    id: 'trait-1',
    title: 'The Quiet Genius',
    subtitle: 'Developer & Problem Solver',
    frontNote:
      'You never make noise about how hard you work—you just sit down, focus, and build things that actually matter.',
    secretNote:
      'Secret note: I genuinely admire your patience when debugging at midnight and how proud you look when it finally runs.',
    codeTag: 'craft: "builder"',
  },
  {
    id: 'trait-2',
    title: 'The Road & Horizon',
    subtitle: 'Travel & Umrah Soul',
    frontNote:
      'Whether it is a stadium night, a spontaneous drive, or standing peacefully in Madinah, you soak in every place with gratitude.',
    secretNote:
      'Secret note: May your 30th year bring safe journeys, new stamps, and another blessed return to the Haramain.',
    codeTag: 'compass: "always_exploring"',
  },
  {
    id: 'trait-3',
    title: 'The Table Connoisseur',
    subtitle: 'True Food Lover',
    frontNote:
      'You treat good food as an experience—never rushing a proper biryani, sizzling BBQ, or a warm cup of chai.',
    secretNote:
      'Secret note: Today you get zero rules and extra dessert—your only job is to eat your absolute favorite meal.',
    codeTag: 'fuel: "chai_and_feasts"',
  },
  {
    id: 'trait-4',
    title: 'The Heart Behind It All',
    subtitle: 'Warm, Loyal & Grounded',
    frontNote:
      'From that little boy in the blue sweater to the man you are today, your kindness and loyalty have never wavered.',
    secretNote:
      'Secret note: Having you in life makes ordinary days lighter and big milestones unforgettable.',
    codeTag: 'core: "pure_gold"',
  },
];

// All multiple wishes written personally from ONE person to Sahil Ali
export const INITIAL_PERSONAL_WISHES: PersonalWish[] = [
  {
    id: 'pw-1',
    title: 'Wish 01 · Endless Peace & Barakah',
    theme: 'For Your Heart',
    message:
      'Before anything else, I pray Allah keeps your heart at peace, protects your smile, and fills your 30th year with quiet contentment and countless blessings.',
    footnote: 'Always in my duas',
  },
  {
    id: 'pw-2',
    title: 'Wish 02 · Big Wins in Your Code',
    theme: 'For Your Craft',
    message:
      'I wish you breakthroughs on every project you touch, clean deployments without midnight headaches, and career milestones that make you proud of every late hour you put in.',
    footnote: 'Keep building brilliance',
  },
  {
    id: 'pw-3',
    title: 'Wish 03 · New Roads & Blessed Travels',
    theme: 'For Your Wanderlust',
    message:
      'May your bags stay ready for the places you have always wanted to see—mountain mornings, scenic highways, and peaceful journeys that refresh your soul.',
    footnote: 'Safe miles ahead',
  },
  {
    id: 'pw-4',
    title: 'Wish 04 · Every Table Full of Joy',
    theme: 'For the Foodie in You',
    message:
      'I wish you unhurried dinners, the crispiest parathas, rich biryani, late-night chai runs, and laughter around every single plate you share this year.',
    footnote: 'Save me a bite',
  },
  {
    id: 'pw-5',
    title: 'Wish 05 · Strength & Good Health',
    theme: 'For Every Morning',
    message:
      'Above all achievements, I wish you steady health, restful sleep after busy weeks, and the energy to keep showing up for the people who adore you.',
    footnote: 'Take care of yourself',
  },
  {
    id: 'pw-6',
    title: 'Wish 06 · Never Lose That Childlike Spark',
    theme: 'For 30 & Beyond',
    message:
      'Looking at your childhood photos, I hope the little boy in the knit cap inside you never stops being curious, playful, and genuinely happy on his birthday.',
    footnote: 'Happy 9th December',
  },
];

export const DEFAULT_BIRTHDAY_LETTER = {
  greeting: 'Dear Sahil,',
  paragraphs: [
    'Happy 30th Birthday! Putting this little space together for you made me pause and look through your photos—from that adorable little boy in the checkered blue sweater and tiny sandals, to the confident, kind-hearted man standing tall today.',
    'What makes you truly special is not just how smart you are as a developer or how cleanly you figure things out when others get stuck—it is how grounded, warm, and genuine you remain through everything. You work hard without boasting, care deeply without making a show of it, and turn simple moments like good food or a late drive into memories worth keeping.',
    'Looking at your Umrah pictures alongside your childhood snapshots reminds me how beautifully your life has unfolded. My prayer for your 30th year is simple: may Allah keep your path bright, your code flowing, your travels safe, your plate always full of what you love, and your heart surrounded by peace.',
    'Thank you for being exactly who you are. No matter how many years pass since 9 December 1997, I will always be cheering the loudest for your happiness.',
  ],
  closing: 'With all my prayers and warmest wishes,',
  signature: 'Made with love, just for you — Happy 30th Birthday Sahil!',
};

export const STORAGE_KEYS = {
  PERSONAL_WISHES: 'sahil_bday_personal_wishes_v4',
  LETTER: 'sahil_bday_letter_v4',
};
