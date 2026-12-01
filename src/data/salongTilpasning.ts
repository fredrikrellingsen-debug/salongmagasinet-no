import type {
  SalongGalleryImage,
  SalongPackage,
  SalongTemplateDemo,
  SalongTreatment,
} from './salongMaler';

export interface SalongTypePreset {
  id: string;
  label: string;
  defaultLocation: string;
  heroImage?: string;
  heroAlt?: string;
  galleryImages?: SalongGalleryImage[];
  tagline: string;
  treatments: SalongTreatment[];
  packages: SalongPackage[];
}

export const SALONG_TYPE_PRESETS: SalongTypePreset[] = [
  {
    id: 'standard',
    label: 'Standard for malen',
    defaultLocation: '',
    tagline: '',
    treatments: [],
    packages: [],
  },
  {
    id: 'frisor',
    label: 'Frisørsalong',
    defaultLocation: 'Sentrum',
    heroImage: '/images/salong/frisor-interior.webp',
    heroAlt: 'Lys skandinavisk frisørsalong med eikebenker og dagslys',
    galleryImages: [
      { src: '/images/salong/frisor-interior.webp', alt: 'Lys frisørsalong med eikebenker', caption: 'Klipp & konsultasjon' },
      { src: '/images/salong/frisor-produkter.webp', alt: 'Hårpleieflasker og sakser på eikehylle', caption: 'Farge & balayage' },
      { src: '/images/salong/frisor-vask.webp', alt: 'Rolig hårvask-sone med linhåndklær', caption: 'Kur & massasje' },
    ],
    tagline: 'Skreddersydd klipp, naturlig farge og god tid i stolen',
    treatments: [
      {
        category: 'Klipp',
        name: 'Dameklipp inkl. vask og føn',
        duration: '60 min',
        price: '990 kr',
        description: 'Personlig konsultasjon, vask, hodebunnsmassasje og skreddersydd klipp.',
      },
      {
        category: 'Klipp',
        name: 'Herreklipp inkl. vask og styling',
        duration: '45 min',
        price: '740 kr',
        description: 'Presis klipp med saks og maskin tilpasset hårtype og stil.',
      },
      {
        category: 'Farge & Balayage',
        name: 'Balayage / striper med gloss',
        duration: '150 min',
        price: '2 490 kr',
        description: 'Myke overganger og glansfull finish som vokser naturlig ut.',
      },
      {
        category: 'Kur',
        name: 'Intensiv hårkur ved vasken',
        duration: '20 min',
        price: '390 kr',
        description: 'Fukt- og proteinkur med varmt håndkle og rolig massasje.',
      },
    ],
    packages: [
      {
        name: 'Klipp + glansbehandling',
        duration: '90 min',
        price: '1 690 kr',
        includes: 'Klipp, glansskyll, kur og føn',
      },
      {
        name: 'Balayage + klipp',
        duration: '180 min',
        price: '2 990 kr',
        includes: 'Full fargebehandling, gloss og klipp',
      },
    ],
  },
  {
    id: 'hudpleie',
    label: 'Hudpleie',
    defaultLocation: 'Sentrum',
    heroImage: '/images/salong/hudpleie-rom.webp',
    heroAlt: 'Rolig skandinavisk hudpleierom med hvit behandlingsbenk i lin',
    galleryImages: [
      { src: '/images/salong/hudpleie-rom.webp', alt: 'Behandlingsrom i varme sandtoner', caption: 'Ansiktsbehandling' },
      { src: '/images/salong/hudpleie-serum.webp', alt: 'Hudpleieserum i frostet glass på travertin', caption: 'Aktiv hudpleie' },
      { src: '/images/salong/spa-velvare.webp', alt: 'Lyst skandinavisk klinikkinteriør', caption: 'Bryn, vipper & ro' },
    ],
    tagline: 'Målrettet hudpleie, glød og skånsomme behandlinger tilpasset huden din',
    treatments: [
      {
        category: 'Ansiktsbehandling',
        name: 'Signatur ansiktsbehandling',
        duration: '60 min',
        price: '1 290 kr',
        description: 'Hudanalyse, dyprens, tilpasset maske og beroligende massasje.',
      },
      {
        category: 'Bryn & Vipper',
        name: 'Vippeløft og brynsforming med farge',
        duration: '60 min',
        price: '1 250 kr',
        description: 'Naturlig løft og definerte bryn som rammer inn ansiktet.',
      },
      {
        category: 'Medisinsk hudpleie',
        name: 'Kjemisk peeling – glød & struktur',
        duration: '40 min',
        price: '1 390 kr',
        description: 'Skånsom fornyelse av hudoverflaten, alltid tilpasset hudtype.',
      },
      {
        category: 'Massasje',
        name: 'Ansikts- og nakkemassasje',
        duration: '45 min',
        price: '920 kr',
        description: 'Løser opp spenninger og gir frisk sirkulasjon og glød.',
      },
    ],
    packages: [
      {
        name: 'Glød & Bryn',
        duration: '75 min',
        price: '1 690 kr',
        includes: 'Ansiktsbehandling + brynform og farge',
      },
      {
        name: 'Fukt & Avspenning',
        duration: '90 min',
        price: '1 890 kr',
        includes: 'Barrierebehandling + rygg- og nakkemassasje',
      },
    ],
  },
  {
    id: 'barbershop',
    label: 'Barbershop',
    defaultLocation: 'Sentrum',
    heroImage: '/images/salong/barber-interior.webp',
    heroAlt: 'Mørk moderne barbershop med klassiske svarte skinnstoler',
    galleryImages: [
      { src: '/images/salong/barber-interior.webp', alt: 'Mørk moderne barbershop', caption: 'Fade & herreklipp' },
      { src: '/images/salong/barber-detaljer.webp', alt: 'Barberkost, kniv og varme håndklær', caption: 'Hot Towel & skjegg' },
      { src: '/images/salong/frisor-produkter.webp', alt: 'Grooming-produkter på trehylle', caption: 'Styling & skjeggpleie' },
    ],
    tagline: 'Skarpe fades, klassisk herreklipp og skjeggtrim med varmt håndkle',
    treatments: [
      {
        category: 'Klipp',
        name: 'Skin Fade / Taper Fade',
        duration: '45 min',
        price: '650 kr',
        description: 'Presis overgang, klipp på topp og finish med valgfri styling.',
      },
      {
        category: 'Skjegg',
        name: 'Skjeggtrim & knivlinjer',
        duration: '30 min',
        price: '390 kr',
        description: 'Forming, skarpe konturer og nærende skjeggolje.',
      },
      {
        category: 'Hot Towel',
        name: 'Tradisjonell Hot Towel Shave',
        duration: '40 min',
        price: '540 kr',
        description: 'Varme håndklær, skum og klassisk barbering med kniv.',
      },
      {
        category: 'Kombo',
        name: 'Klipp + Skjeggtrim Kombo',
        duration: '70 min',
        price: '940 kr',
        description: 'Komplett behandling med klipp, skjeggforming og varmt håndkle.',
      },
    ],
    packages: [
      {
        name: 'Full Grooming Kombo',
        duration: '75 min',
        price: '990 kr',
        includes: 'Skin fade eller klassisk klipp + skjeggtrim + Hot Towel',
      },
    ],
  },
  {
    id: 'negler-vipper',
    label: 'Negler & Vipper',
    defaultLocation: 'Sentrum',
    heroImage: '/images/salong/spa-velvare.webp',
    heroAlt: 'Lyst skandinavisk neglestudio med rent manikyrbord og varmt lys',
    galleryImages: [
      { src: '/images/salong/spa-velvare.webp', alt: 'Minimalistisk neglestudio og manikyrbord', caption: 'Manikyr & BIAB' },
      { src: '/images/salong/hudpleie-serum.webp', alt: 'Pleieprodukter på travertin', caption: 'Neglepleie & oljer' },
      { src: '/images/salong/hudpleie-rom.webp', alt: 'Lyst behandlingsrom for vipper og bryn', caption: 'Vipper & bryn' },
    ],
    tagline: 'Holdbar gellack, BIAB-forsterkning, vippeløft og naturlige bryn',
    treatments: [
      {
        category: 'Negler',
        name: 'Gellack manikyr inkl. neglebånd',
        duration: '50 min',
        price: '690 kr',
        description: 'Nøye stell av neglebånd, valgfri farge og slitesterk glans.',
      },
      {
        category: 'Negler',
        name: 'BIAB forsterkning av egne negler',
        duration: '65 min',
        price: '890 kr',
        description: 'Bygger styrke på naturlige negler med ren, delikat finish.',
      },
      {
        category: 'Vipper & Bryn',
        name: 'Vippeløft med farge og keratin',
        duration: '50 min',
        price: '950 kr',
        description: 'Naturlig bøy og fyldigere uttrykk uten extensions.',
      },
      {
        category: 'Vipper & Bryn',
        name: 'Brynsløft + farge og form',
        duration: '45 min',
        price: '890 kr',
        description: 'Myke, velformede bryn som holder fasongen i ukesvis.',
      },
    ],
    packages: [
      {
        name: 'Negler + Vipper Kombo',
        duration: '100 min',
        price: '1 490 kr',
        includes: 'Gellack manikyr + vippeløft med farge',
      },
    ],
  },
  {
    id: 'spa-massasje',
    label: 'Spa & Massasje',
    defaultLocation: 'Sentrum',
    heroImage: '/images/salong/frisor-vask.webp',
    heroAlt: 'Rolig skandinavisk velvære-lounge med varme toner og linhåndklær',
    galleryImages: [
      { src: '/images/salong/frisor-vask.webp', alt: 'Avslappende spa-lounge med myke stoler', caption: 'Avspenning & lounge' },
      { src: '/images/salong/hudpleie-rom.webp', alt: 'Behandlingsrom med lin og keramikk', caption: 'Massasje & kropp' },
      { src: '/images/salong/spa-velvare.webp', alt: 'Rolig spa-interiør med levende lys', caption: 'Pakker & gavekort' },
    ],
    tagline: 'Rolige massasjebehandlinger, fotpleie og gjennomtenkte velværepakker',
    treatments: [
      {
        category: 'Massasje',
        name: 'Aromamassasje – full kropp',
        duration: '60 min',
        price: '1 190 kr',
        description: 'Varm olje og rolige grep for dyp avspenning og bedre søvn.',
      },
      {
        category: 'Massasje',
        name: 'Klassisk rygg- og nakkemassasje',
        duration: '40 min',
        price: '840 kr',
        description: 'Effektiv behandling mot stive skuldre, nakke og kontorrygg.',
      },
      {
        category: 'Fotpleie',
        name: 'Spa-pedikyr med fotbad og massasje',
        duration: '60 min',
        price: '940 kr',
        description: 'Mykgjørende fotbad, stell av negler, peeling og avslappende fotmassasje.',
      },
      {
        category: 'Ansikt',
        name: 'Avslappende spa-ansiktsbehandling',
        duration: '50 min',
        price: '1 150 kr',
        description: 'Rens, fuktmaske og lang, beroligende ansikts- og hodebunnsmassasje.',
      },
    ],
    packages: [
      {
        name: 'Halvdags Ro-pakke',
        duration: '120 min',
        price: '2 190 kr',
        includes: 'Aromamassasje + spa-ansiktsbehandling + urtete i loungen',
      },
      {
        name: 'Skulderfri-pakken',
        duration: '75 min',
        price: '1 390 kr',
        includes: 'Rygg- og nakkemassasje + fotbad og fotmassasje',
      },
    ],
  },
];

export function deriveSalongShort(name: string, fallback: string): string {
  const cleaned = name.trim();
  if (!cleaned) return fallback;
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function slugifySalongDomain(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? `${base}.no` : 'din-salong.no';
}

export function buildCustomizedSalongDemo(
  base: SalongTemplateDemo,
  customSalonName?: string,
  customTypeId?: string,
  customLocation?: string
): SalongTemplateDemo {
  const salonName = customSalonName?.trim() || base.salonName;
  const isCustomSalon = Boolean(customSalonName?.trim());
  const preset = SALONG_TYPE_PRESETS.find((t) => t.id === customTypeId);
  const usePreset = Boolean(preset && preset.id !== 'standard');

  const domain = isCustomSalon
    ? slugifySalongDomain(salonName)
    : base.demoEmail.split('@')[1] || 'salong-demo.no';
  const salonShort = isCustomSalon ? deriveSalongShort(salonName, base.salonShort) : base.salonShort;
  const location =
    customLocation?.trim() ||
    (usePreset && preset?.defaultLocation ? `${preset.defaultLocation}` : base.location);
  const address = customLocation?.trim()
    ? `${customLocation.trim()} · Din forhåndsvisning`
    : isCustomSalon
    ? `${location} · Din forhåndsvisning`
    : base.address;

  const tagline = usePreset && preset ? preset.tagline : base.tagline;

  let heroTitle = base.heroTitle;
  if (isCustomSalon || usePreset) {
    if (base.slug === 'barbershop') {
      heroTitle = `VELKOMMEN TIL ${salonName.toUpperCase()}`;
    } else if (base.slug === 'hudpleieklinikk') {
      heroTitle = usePreset && preset
        ? `${preset.label} og velvære hos ${salonName}`
        : `Skreddersydde behandlinger hos ${salonName}`;
    } else if (base.slug === 'spa-velvare') {
      heroTitle = `Et pusterom hos ${salonName} – bestill time eller gavekort`;
    } else {
      heroTitle = `Velkommen til ${salonName}`;
    }
  }

  const heroSubtitle =
    isCustomSalon || usePreset
      ? `Se oppdatert behandlingsmeny, priser og åpningstider hos ${salonName}${usePreset && preset ? ` (${preset.label.toLowerCase()})` : ''}, og bestill ledig time direkte på nett.`
      : base.heroSubtitle;

  return {
    ...base,
    salonName,
    salonShort,
    badgeText: isCustomSalon ? 'Din forhåndsvisning' : base.badgeText,
    location,
    address,
    tagline,
    heroTitle,
    heroSubtitle,
    heroImage: usePreset && preset?.heroImage ? preset.heroImage : base.heroImage,
    heroAlt: usePreset && preset?.heroAlt ? preset.heroAlt : base.heroAlt,
    galleryImages:
      usePreset && preset?.galleryImages && preset.galleryImages.length > 0
        ? preset.galleryImages
        : base.galleryImages,
    demoEmail: `hei@${domain}`,
    treatments:
      usePreset && preset && preset.treatments.length > 0 ? preset.treatments : base.treatments,
    packages:
      usePreset && preset && preset.packages.length > 0 ? preset.packages : base.packages,
  };
}
