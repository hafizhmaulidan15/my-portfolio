export type Region = 'AU' | 'NZ' | 'ID' | 'INTL';

const AU_TIMEZONES = [
  'Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane',
  'Australia/Perth', 'Australia/Adelaide', 'Australia/Hobart', 'Australia/Darwin',
  'Australia/Lord_Howe', 'Australia/Eucla', 'Australia/Broken_Hill',
];

const NZ_TIMEZONES = ['Pacific/Auckland', 'Pacific/Chatham'];

const ID_TIMEZONES = [
  'Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura',
];

export function detectRegion(): Region {
  if (typeof window === 'undefined') return 'ID';

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const lang = (navigator.language || navigator.languages?.[0] || '').toLowerCase();

    if (AU_TIMEZONES.includes(tz) || lang.startsWith('en-au')) return 'AU';
    if (NZ_TIMEZONES.includes(tz) || lang.startsWith('en-nz')) return 'NZ';
    if (ID_TIMEZONES.includes(tz) || lang.startsWith('id')) return 'ID';

    return 'INTL';
  } catch {
    return 'ID';
  }
}

export function getRegionLabel(region: Region, lang: 'en' | 'id') {
  const labels = {
    en: { AU: 'Australia', NZ: 'New Zealand', ID: 'Indonesia', INTL: 'International' },
    id: { AU: 'Australia', NZ: 'Selandia Baru', ID: 'Indonesia', INTL: 'Internasional' },
  };
  return labels[lang][region];
}

export function getRegionGreeting(region: Region, lang: 'en' | 'id') {
  const now = new Date();
  const hour = now.getHours();

  let part: 'morning' | 'afternoon' | 'evening' | 'night';
  if (hour >= 5 && hour < 11) part = 'morning';
  else if (hour >= 11 && hour < 15) part = 'afternoon';
  else if (hour >= 15 && hour < 18) part = 'evening';
  else part = 'night';

  const greetings = {
    en: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      night: 'Hello',
    },
    id: {
      morning: 'Selamat pagi',
      afternoon: 'Selamat siang',
      evening: 'Selamat sore',
      night: 'Selamat malam',
    },
  };

  return greetings[lang][part];
}

export function getHeroSubheading(region: Region, lang: 'en' | 'id') {
  const copy = {
    en: {
      AU:
        'Open to hands-on dairy processing, QC, and farm operations in regional Australia via Subclass 462 Work & Holiday visa — no employer sponsorship required.',
      NZ:
        'Open to agribusiness & dairy operations roles in New Zealand alongside a Master’s Agribusiness Management pathway.',
      ID:
        'Heading Rumah Susu Indonesia’s processing unit while running floor operations, CIP sanitation, raw milk reception testing, and predictive quality models at Mitrayasa Dairy Natural — Tasikmalaya, West Java.',
      INTL:
        'Dairy manufacturing and quality leader based in Tasikmalaya, West Java. Open to regional Australia (WHV 462, no sponsorship), New Zealand agribusiness (Master’s pathway), and Indonesia.',
    },
    id: {
      AU:
        'Terbuka untuk pengolahan susu, kendali mutu, dan operasi peternakan di Australia regional melalui visa Work & Holiday Subclass 462 — tanpa sponsor pekerja.',
      NZ:
        'Terbuka untuk peran agribisnis dan operasi susu di Selandia Baru bersamaan dengan jalur Master Agribusiness Management.',
      ID:
        'Memimpin unit pengolahan Rumah Susu Indonesia sekaligus menjalankan operasi lantai produksi, sanitasi CIP, pengujian penerimaan susu segar, dan pemodelan prediksi mutu di Mitrayasa Dairy Natural — Tasikmalaya, Jawa Barat.',
      INTL:
        'Pemimpin operasi manufaktur susu dan kendali mutu berkantor di Tasikmalaya, Jawa Barat. Terbuka untuk Australia regional (WHV 462, tanpa sponsor), agribisnis Selandia Baru (jalur Master), dan Indonesia.',
    },
  };
  return copy[lang][region];
}

export function getHeroCtaPrimary(region: Region, lang: 'en' | 'id') {
  const copy = {
    en: {
      AU: "Let's talk about AU operations",
      NZ: "Let's talk about NZ agribusiness",
      ID: 'Start a conversation',
      INTL: 'Start a conversation',
    },
    id: {
      AU: 'Ayo bicara tentang operasional AU',
      NZ: 'Ayo bicara tentang agribisnis NZ',
      ID: 'Mulai percakapan',
      INTL: 'Mulai percakapan',
    },
  };
  return copy[lang][region];
}

export function getRegionBadgeText(region: Region, lang: 'en' | 'id') {
  const copy = {
    en: {
      AU: '🇦🇺 Spotlight: Regional AU (WHV 462, no sponsorship)',
      NZ: '🇳🇿 Spotlight: NZ Agribusiness (Master’s pathway)',
      ID: '🇮🇩 Spotlight: Indonesia operations',
      INTL: '🌐 Spotlight: International',
    },
    id: {
      AU: '🇦🇺 Sorotan: Operasional AU Regional (WHV 462, tanpa sponsor)',
      NZ: '🇳🇿 Sorotan: Agribisnis NZ (jalur Master)',
      ID: '🇮🇩 Sorotan: Operasional Indonesia',
      INTL: '🌐 Sorotan: Internasional',
    },
  };
  return copy[lang][region];
}
