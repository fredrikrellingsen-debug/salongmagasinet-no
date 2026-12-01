export type SalongTemplateSlug =
  | 'frisorsalong'
  | 'barbershop'
  | 'hudpleieklinikk'
  | 'spa-velvare';

export interface SalongTreatment {
  category: string;
  name: string;
  duration: string;
  price: string;
  description: string;
}

export interface SalongGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface SalongTeamMember {
  name: string;
  role: string;
  specialty: string;
}

export interface SalongOpeningHour {
  days: string;
  hours: string;
}

export interface SalongPackage {
  name: string;
  duration: string;
  price: string;
  includes: string;
}

export interface SalongTemplateDemo {
  slug: SalongTemplateSlug;
  templateName: string;
  shortLabel: string;
  bestFor: string;
  summary: string;
  highlights: string[];
  salonName: string;
  salonShort: string;
  badgeText: string;
  location: string;
  address: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  galleryImages: SalongGalleryImage[];
  defaultAccent: string;
  defaultAccentSoft: string;
  bookingLabel: string;
  bookingSystems: string;
  demoEmail: string;
  demoPhone: string;
  stats: { label: string; value: string }[];
  treatments: SalongTreatment[];
  team: SalongTeamMember[];
  openingHours: SalongOpeningHour[];
  packages: SalongPackage[];
  aftercareTips?: { title: string; text: string }[];
  faq?: { q: string; a: string }[];
}

export const SALONG_COLOR_PRESETS = [
  { name: 'Burgunder', hex: '#9d174d', soft: '#fce7f3' },
  { name: 'Varm bronse', hex: '#b45309', soft: '#fef3c7' },
  { name: 'Eukalyptus', hex: '#0f766e', soft: '#ccfbf1' },
  { name: 'Terrakotta', hex: '#7c2d12', soft: '#ffedd5' },
  { name: 'Olivengrønn', hex: '#3f6212', soft: '#ecfccb' },
  { name: 'Kullsort', hex: '#18181b', soft: '#f4f4f5' },
] as const;

export const SALONG_TEMPLATES: SalongTemplateDemo[] = [
  {
    slug: 'frisorsalong',
    templateName: 'Editorial Frisørsalong',
    shortLabel: 'Frisørsalong',
    bestFor: 'Frisørsalonger, fargespesialister og moderne hårstudioer som vil fremstå eksklusive',
    summary:
      'Lys, minimalistisk luksus med redaksjonell serif-typografi, store interiørbilder, filtrerbar prisliste og tydelig «Bestill time»-knapp rett mot Timma eller Fixit.',
    highlights: [
      'Visuelle behandlingskort for Klipp, Farge & Balayage, Styling og Kur',
      'Interaktiv prisliste med filter per kategori og tydelige varigheter',
      'Direkte bookingknapp til Timma, Fixit, Fresha eller Ledigtime',
    ],
    salonName: 'Atelier Nord Frisør',
    salonShort: 'AN',
    badgeText: 'Demosalong · Frisør',
    location: 'Majorstuen, Oslo',
    address: 'Bogstadveien 42 · Demosalong',
    tagline: 'Skreddersydd klipp, myk balayage og rolig salongopplevelse i dagslys',
    heroTitle: 'Tid til håret ditt – klipp, farge og pleie i rolige omgivelser',
    heroSubtitle:
      'Hos Atelier Nord starter hver time med en personlig konsultasjon. Se vår oppdaterte behandlingsmeny, priser og bestill ledig time direkte på nett.',
    heroImage: '/images/salong/frisor-interior.webp',
    heroAlt: 'Lys skandinavisk frisørsalong med eikebenker, runde speil og naturlig dagslys',
    galleryImages: [
      {
        src: '/images/salong/frisor-interior.webp',
        alt: 'Lys skandinavisk frisørsalong med eikebenker og store vinduer',
        caption: 'Klipp & konsultasjon',
      },
      {
        src: '/images/salong/frisor-produkter.webp',
        alt: 'Hårpleieflasker og sakser på lys eikehylle i frisørsalong',
        caption: 'Farge & balayage',
      },
      {
        src: '/images/salong/frisor-vask.webp',
        alt: 'Rolig hårvask-sone med beige lenestoler og linhåndklær',
        caption: 'Kur & hodebunnsmassasje',
      },
      {
        src: '/images/salong/spa-velvare.webp',
        alt: 'Lyst skandinavisk velværeinteriør med naturlige materialer',
        caption: 'Styling & føn',
      },
    ],
    defaultAccent: '#9d174d',
    defaultAccentSoft: '#fce7f3',
    bookingLabel: 'Bestill time (Timma / Fixit)',
    bookingSystems: 'Timma · Fixit · Fresha · Ledigtime',
    demoEmail: 'hei@ateliernord-demo.no',
    demoPhone: '+47 40 00 12 34',
    stats: [
      { label: 'Behandlingskategorier', value: '4' },
      { label: 'Online booking', value: '24/7' },
      { label: 'Avbestillingsfrist', value: '24 t' },
    ],
    treatments: [
      {
        category: 'Klipp',
        name: 'Dameklipp inkl. vask, hodebunnsmassasje og føn',
        duration: '60 min',
        price: '990 kr',
        description: 'Grundig konsultasjon, skreddersydd klipp og lett styling til slutt.',
      },
      {
        category: 'Klipp',
        name: 'Herreklipp inkl. vask og styling',
        duration: '45 min',
        price: '740 kr',
        description: 'Presis klipp med saks og maskin, tilpasset hodeform og hårtype.',
      },
      {
        category: 'Farge & Balayage',
        name: 'Balayage / foliestriper – full behandling',
        duration: '150 min',
        price: '2 490 kr',
        description: 'Naturlige overganger, glansbehandling (gloss) og tilpasset etterbehandling.',
      },
      {
        category: 'Farge & Balayage',
        name: 'Ettervekstfarge og glansskyll',
        duration: '90 min',
        price: '1 590 kr',
        description: 'Jevn dekning i bunn og frisk glød i lengdene.',
      },
      {
        category: 'Styling',
        name: 'Vask og føn / blowout',
        duration: '45 min',
        price: '690 kr',
        description: 'Holdbar føn med volum eller myke bølger – perfekt før middag eller selskap.',
      },
      {
        category: 'Kur',
        name: 'Intensiv fukt- og proteinkur ved vasken',
        duration: '20 min',
        price: '390 kr',
        description: 'Tilleggsbehandling med varmt håndkle og avslappende hodebunnsmassasje.',
      },
    ],
    team: [
      { name: 'Ingrid', role: 'Daglig leder & frisør', specialty: 'Balayage, naturlige farger og klipp' },
      { name: 'Marte', role: 'Senior frisør', specialty: 'Langt hår, glossing og brudestyling' },
      { name: 'Sander', role: 'Frisør', specialty: 'Kort hår, strukturklipp og herreklipp' },
    ],
    openingHours: [
      { days: 'Mandag – onsdag', hours: '09:00 – 17:00' },
      { days: 'Torsdag', hours: '09:00 – 19:00' },
      { days: 'Fredag', hours: '09:00 – 17:00' },
      { days: 'Lørdag', hours: '10:00 – 15:00' },
    ],
    packages: [
      {
        name: 'Klipp + glansbehandling',
        duration: '90 min',
        price: '1 690 kr',
        includes: 'Konsultasjon, klipp, glansskyll og føn',
      },
      {
        name: 'Balayage + kur + klipp',
        duration: '180 min',
        price: '2 990 kr',
        includes: 'Helhetlig fargefornyelse med skreddersydd klipp',
      },
    ],
  },
  {
    slug: 'barbershop',
    templateName: 'Mørk & Skarp Barbershop',
    shortLabel: 'Barbershop',
    bestFor: 'Herrefrisører, barbershops og urbane grooming-salonger med tydelig profil',
    summary:
      'Maskulin, knivskarp mørk profil (#0b0c10) med skarpe hjørner, tydelig pris-tavle for Fade, Skjeggtrim og Hot Towel, drop-in-info og direkte timebestilling.',
    highlights: [
      'Kontraststerk pris-tavle som er lynrask å lese på mobil',
      'Tydelig visning av drop-in, åpningstider og faste barberere',
      'Mørk redaksjonell stil som skiller seg markant fra standardsider',
    ],
    salonName: 'Kvartalet Herrefrisør & Barber',
    salonShort: 'KVB',
    badgeText: 'Demosalong · Barbershop',
    location: 'Grünerløkka, Oslo',
    address: 'Markveien 18 · Demosalong',
    tagline: 'Skin fade, klassisk saks, skjeggtrim og varme håndklær – uten snarveier',
    heroTitle: 'PRESIS KLIPP OG SKJEGGTRIM I HJERTET AV BYEN',
    heroSubtitle:
      'Ingen unødvendige pakker. Bare håndverk, skarpe linjer, varmt håndkle og kaffe mens du venter. Book fast tid på 30 sekunder eller sjekk drop-in.',
    heroImage: '/images/salong/barber-interior.webp',
    heroAlt: 'Mørk moderne nordisk barbershop med svarte skinnstoler og varm belysning',
    galleryImages: [
      {
        src: '/images/salong/barber-interior.webp',
        alt: 'Mørk barbershop med skinnstoler og valnøttre',
        caption: 'Salongen',
      },
      {
        src: '/images/salong/barber-detaljer.webp',
        alt: 'Barberverktøy, skjeggolje og varme mørke håndklær på skiferbenk',
        caption: 'Hot Towel & skjegg',
      },
      {
        src: '/images/salong/frisor-produkter.webp',
        alt: 'Utvalgte pleieprodukter på trehylle',
        caption: 'Grooming-produkter',
      },
    ],
    defaultAccent: '#b45309',
    defaultAccentSoft: '#fef3c7',
    bookingLabel: 'BOOK TIME NÅ',
    bookingSystems: 'Timma · Fixit · Fresha · Drop-in',
    demoEmail: 'post@kvartalet-demo.no',
    demoPhone: '+47 40 00 56 78',
    stats: [
      { label: 'Stoler i drift', value: '4' },
      { label: 'Drop-in', value: 'Hver dag' },
      { label: 'Kaffe inkludert', value: 'Alltid' },
    ],
    treatments: [
      {
        category: 'Klipp',
        name: 'Skin Fade / Taper Fade',
        duration: '45 min',
        price: '650 kr',
        description: 'Sømløs overgang med kniv/maskin, saks på toppen og styling.',
      },
      {
        category: 'Klipp',
        name: 'Klassisk herreklipp',
        duration: '40 min',
        price: '590 kr',
        description: 'Tradisjonell saks- og maskinklipp med vask og føn.',
      },
      {
        category: 'Skjegg',
        name: 'Skjeggtrim & skarpe linjer',
        duration: '30 min',
        price: '390 kr',
        description: 'Forming med maskin og saks, konturer med kniv og skjeggolje.',
      },
      {
        category: 'Hot Towel',
        name: 'Tradisjonell Hot Towel Shave',
        duration: '40 min',
        price: '540 kr',
        description: 'Varme håndklær, barberskum, glattbarbering med kniv og avkjølende balsam.',
      },
      {
        category: 'Kombo',
        name: 'Kvartalet Kombo (Klipp + Skjeggtrim)',
        duration: '70 min',
        price: '940 kr',
        description: 'Vår mest bestilte time – komplett klipp, skjeggforming og varmt håndkle.',
      },
      {
        category: 'Tillegg',
        name: 'Maskinklipp én lengde',
        duration: '20 min',
        price: '340 kr',
        description: 'Rask og jevn maskinklipp inkl. nakke- og ørelinjer.',
      },
    ],
    team: [
      { name: 'Henrik', role: 'Master Barber', specialty: 'Skin fade og klassisk herreklipp' },
      { name: 'Jonas', role: 'Barberer', specialty: 'Skjeggforming og Hot Towel Shave' },
      { name: 'Emil', role: 'Herrefrisør', specialty: 'Mellomlangt herrehår og saks' },
    ],
    openingHours: [
      { days: 'Mandag – onsdag', hours: '10:00 – 18:00' },
      { days: 'Torsdag – fredag', hours: '10:00 – 20:00' },
      { days: 'Lørdag', hours: '09:00 – 16:00' },
      { days: 'Søndag', hours: 'Stengt' },
    ],
    packages: [
      {
        name: 'Klipp + Skjeggtrim',
        duration: '70 min',
        price: '940 kr',
        includes: 'Full klipp, skjeggforming, knivlinjer og varmt håndkle',
      },
      {
        name: 'Far & Sønn',
        duration: '75 min',
        price: '980 kr',
        includes: 'To klipper etter hverandre eller samtidig',
      },
    ],
  },
  {
    slug: 'hudpleieklinikk',
    templateName: 'Rolig Hudpleie & Klinikk',
    shortLabel: 'Hudpleieklinikk',
    bestFor: 'Hudpleieklinikker, bryn- og vippestudioer og velværeklinikker som bygger tillit',
    summary:
      'Varm sand og hvit (#f3efe9) med myke avrundede former, 2-bilders behandlingsgalleri, interaktiv behandlingsvelger, før/etter-veiledning og ofte stilte spørsmål.',
    highlights: [
      'Interaktiv behandlingsvelger (Ansikt, Bryn & Vipper, Medisinsk hudpleie, Massasje)',
      'Egen før- og etterveiledning som gir kundene trygghet før booking',
      'Rolig nordisk fargepalett som løfter frem klinikkens profesjonalitet',
    ],
    salonName: 'VårHud Hudpleie & Klinikk',
    salonShort: 'VH',
    badgeText: 'Demoklinikk · Hudpleie',
    location: 'Frogner, Oslo',
    address: 'Bygdøy allé 29 · Demoklinikk',
    tagline: 'Skånsomme, målrettede hudbehandlinger tilpasset din hudtype',
    heroTitle: 'Sunne resultater for huden – med god tid til hver behandling',
    heroSubtitle:
      'Vi kartlegger hudens behov før vi velger behandling og produkter. Utforsk menyen for ansiktsbehandling, bryn, vipper og massasje – og book direkte på nett.',
    heroImage: '/images/salong/hudpleie-rom.webp',
    heroAlt: 'Rolig skandinavisk hudpleierom med hvit behandlingsbenk i lin og keramikk',
    galleryImages: [
      {
        src: '/images/salong/hudpleie-rom.webp',
        alt: 'Behandlingsrom i varm sand og hvitt lin',
        caption: 'Behandlingsrom i rolige omgivelser',
      },
      {
        src: '/images/salong/hudpleie-serum.webp',
        alt: 'Hudpleieserum i frostet glass og naturstein på travertin',
        caption: 'Nøye utvalgte aktive ingredienser',
      },
      {
        src: '/images/salong/spa-velvare.webp',
        alt: 'Lyst skandinavisk velværeinteriør med lys og treverk',
        caption: 'Avslappende venterom og lounge',
      },
    ],
    defaultAccent: '#0f766e',
    defaultAccentSoft: '#ccfbf1',
    bookingLabel: 'Bestill behandling',
    bookingSystems: 'Timma · Fixit · Ledigtime · Pasientsky',
    demoEmail: 'kontakt@varhud-demo.no',
    demoPhone: '+47 40 00 90 12',
    stats: [
      { label: 'Behandlingsrom', value: '3' },
      { label: 'Hudanalyse inkludert', value: 'Ja' },
      { label: 'Gavekort på nett', value: 'Digitalt' },
    ],
    treatments: [
      {
        category: 'Ansiktsbehandling',
        name: 'Signatur ansiktsbehandling (dyprens & glød)',
        duration: '60 min',
        price: '1 290 kr',
        description: 'Rens, skånsom peeling, tilpasset maske, serum og ansiktsmassasje.',
      },
      {
        category: 'Ansiktsbehandling',
        name: 'Fuktighetsboost for sensitiv hud',
        duration: '45 min',
        price: '990 kr',
        description: 'Beroligende barrierebehandling som roer rødhet og gir ny spenst.',
      },
      {
        category: 'Bryn & Vipper',
        name: 'Brynsløft (Brow Lamination) inkl. farge og form',
        duration: '45 min',
        price: '890 kr',
        description: 'Naturlig fyldigere bryn med skånsom keratinpleie.',
      },
      {
        category: 'Bryn & Vipper',
        name: 'Vippeløft med farge og fuktbehandling',
        duration: '50 min',
        price: '950 kr',
        description: 'Åpner blikket med naturlig bøy som varer i 6–8 uker.',
      },
      {
        category: 'Medisinsk hudpleie',
        name: 'Kjemisk peeling – skreddersydd program',
        duration: '40 min',
        price: '1 390 kr',
        description: 'For ujevn hudtone, porer og glød. Tilpasses alltid din hudtilstand.',
      },
      {
        category: 'Massasje',
        name: 'Skulder-, nakke- og ansiktsmassasje',
        duration: '50 min',
        price: '980 kr',
        description: 'Løser opp spenninger i kjeve, nakke og skuldre i rolige omgivelser.',
      },
    ],
    team: [
      { name: 'Sofie', role: 'Hudterapeut', specialty: 'Sensitiv hud, barrierepleie og peeling' },
      { name: 'Nora', role: 'Hud- & brynsterapeut', specialty: 'Vippeløft, bryn og glødbehandlinger' },
      { name: 'Camilla', role: 'Massasjeterapeut', specialty: 'Avspennings- og klassisk massasje' },
    ],
    openingHours: [
      { days: 'Mandag – onsdag', hours: '09:00 – 17:30' },
      { days: 'Torsdag', hours: '10:00 – 20:00' },
      { days: 'Fredag', hours: '09:00 – 16:30' },
      { days: 'Lørdag', hours: '10:00 – 15:00' },
    ],
    packages: [
      {
        name: 'Glød & Bryn',
        duration: '75 min',
        price: '1 690 kr',
        includes: 'Ansiktsbehandling + forming og farging av bryn',
      },
    ],
    aftercareTips: [
      {
        title: 'Før timen',
        text: 'Kom gjerne uten sminke dersom du skal ha ansikts- eller vippebehandling. Unngå sterke syrer og retinol 48 timer før kjemisk peeling.',
      },
      {
        title: 'Etter behandlingen',
        text: 'Bruk solfaktor (SPF 30–50) daglig, drikk godt med vann og gi huden ro uten hard skrubb eller badstue det første døgnet.',
      },
    ],
    faq: [
      {
        q: 'Jeg er usikker på hvilken hudbehandling som passer meg – hva velger jeg?',
        a: 'Velg «Signatur ansiktsbehandling». Vi starter alltid med en kort hudanalyse og tilpasser produkter og styrke underveis.',
      },
      {
        q: 'Kan jeg ta behandling hvis jeg har sensitiv hud?',
        a: 'Ja. Gi oss gjerne beskjed i kommentarfeltet ved booking, så legger vi opp en mild, barrierebyggende behandling.',
      },
      {
        q: 'Hvordan fungerer avbestilling?',
        a: 'Du kan enkelt flytte eller avbestille timen din via bekreftelseslenken inntil 24 timer før oppmøte.',
      },
    ],
  },
  {
    slug: 'spa-velvare',
    templateName: 'Bento Spa & Neglestudio',
    shortLabel: 'Spa & Velvære',
    bestFor: 'Neglestudioer, dagspa, fotpleie og velværesalonger som selger pakker og gavekort',
    summary:
      'Varm kremhvit Bento-mosaikk med tydelige fargeblokker for Gavekort og Book time, 3-bilders atmosfære-kollasj, populære velværepakker og åpningstider.',
    highlights: [
      'Bento-oppsett som løfter frem både gavekort og direkte timebestilling',
      '3-bilders atmosfære-kollasj som viser salongens ro og interiør',
      'Oversiktlige velværepakker som øker gjennomsnittlig ordreverdi',
    ],
    salonName: 'Ro Velvære & Neglestudio',
    salonShort: 'RO',
    badgeText: 'Demosalong · Spa & Negler',
    location: 'Sentrum, Bergen',
    address: 'Strandgaten 64 · Demosalong',
    tagline: 'Manikyr, pedikyr, massasje og små pauser i en travel hverdag',
    heroTitle: 'Et pusterom midt i byen – negler, velvære og gavekort',
    heroSubtitle:
      'Sett av en time til velstelte hender, myke føtter eller avslappende massasje. Bestill enkelt på nett eller kjøp et digitalt gavekort til noen du er glad i.',
    heroImage: '/images/salong/spa-velvare.webp',
    heroAlt: 'Rolig nordisk spa og neglestudio med lyst treverk, stearinlys og manikyrbord',
    galleryImages: [
      {
        src: '/images/salong/spa-velvare.webp',
        alt: 'Lyst skandinavisk neglestudio og spa-interiør',
        caption: 'Manikyr & neglestudio',
      },
      {
        src: '/images/salong/hudpleie-rom.webp',
        alt: 'Rolig behandlingsrom med mykt lin og varme toner',
        caption: 'Massasje & avspenning',
      },
      {
        src: '/images/salong/frisor-vask.webp',
        alt: 'Avslappende lounge med myke stoler og linhåndklær',
        caption: 'Spa-lounge & fotpleie',
      },
    ],
    defaultAccent: '#7c2d12',
    defaultAccentSoft: '#ffedd5',
    bookingLabel: 'Book time på nett',
    bookingSystems: 'Timma · Fresha · Fixit · Gavekort',
    demoEmail: 'hei@rovelvare-demo.no',
    demoPhone: '+47 40 00 34 56',
    stats: [
      { label: 'Velværepakker', value: '3' },
      { label: 'Digitalt gavekort', value: 'På 1 min' },
      { label: 'Kveldåpent', value: 'Tor til 20' },
    ],
    treatments: [
      {
        category: 'Negler',
        name: 'Gellack / Shellac manikyr inkl. stell av neglebånd',
        duration: '50 min',
        price: '690 kr',
        description: 'Skånsom forberedelse, valgfri farge og nærende neglebåndsolje.',
      },
      {
        category: 'Negler',
        name: 'BIAB / forsterkning av egne negler',
        duration: '65 min',
        price: '890 kr',
        description: 'Naturlig, slitesterk forsterkning for sterke og pene negler.',
      },
      {
        category: 'Fotpleie',
        name: 'Spa-pedikyr med fotbad, peeling og lakk',
        duration: '60 min',
        price: '940 kr',
        description: 'Varmt fotbad, fjerning av hard hud, fotmassasje og valgfri lakk.',
      },
      {
        category: 'Massasje',
        name: 'Aromamassasje – full kropp',
        duration: '60 min',
        price: '1 190 kr',
        description: 'Rolig, varm oljemassasje som senker skuldrene og gir dyp avspenning.',
      },
    ],
    team: [
      { name: 'Linn', role: 'Negledesigner', specialty: 'BIAB, naturlig gellack og håndpleie' },
      { name: 'Kaja', role: 'Spa-terapeut', specialty: 'Aromamassasje og spa-pedikyr' },
      { name: 'Mina', role: 'Velværeterapeut', specialty: 'Fotpleie, bryn og avslappende pakker' },
    ],
    openingHours: [
      { days: 'Mandag – onsdag', hours: '09:30 – 17:30' },
      { days: 'Torsdag', hours: '09:30 – 20:00' },
      { days: 'Fredag', hours: '09:30 – 17:30' },
      { days: 'Lørdag', hours: '10:00 – 16:00' },
    ],
    packages: [
      {
        name: 'Ro Signaturpakke',
        duration: '110 min',
        price: '1 790 kr',
        includes: 'Aromamassasje (50 min) + valgfri gellack manikyr + urtete',
      },
      {
        name: 'Hender & Føtter',
        duration: '105 min',
        price: '1 490 kr',
        includes: 'Gellack manikyr + spa-pedikyr med fotmassasje',
      },
      {
        name: 'Kveldspause (Duo eller solo)',
        duration: '75 min',
        price: '1 290 kr',
        includes: 'Rygg- og nakkemassasje + fuktighetsgivende ansiktsmaske',
      },
    ],
  },
];

export function getSalongTemplateBySlug(slug: string): SalongTemplateDemo | undefined {
  return SALONG_TEMPLATES.find((t) => t.slug === slug);
}
