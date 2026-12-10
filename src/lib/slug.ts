/**
 * Lesbare, norske URL-er for artikler.
 *
 * Bakgrunn (10.12.2026): artikkel-URL-ene var `/artikkel/<cuid>`, f.eks.
 * `/artikkel/cmwosx30e000sn343ap4hlqyz`. CUID-en sier ingenting om saken, verken
 * for en leser som deler lenken eller for Google som skal rangere den. Fredrik
 * bestilte lesbare slugs med permanent viderekobling fra de gamle adressene.
 *
 * Reglene her er med vilje enkle og deterministiske: samme tittel gir samme slug
 * hver gang, uten database. Den lagrede `slug`-kolonnen er fasiten når den
 * finnes; denne funksjonen er reserven for saker som ikke er tilbakefylt.
 */

const MAKS_LENGDE = 88;

/**
 * Norske og vanlige europeiske tegn bretter vi til ASCII i stedet for å fjerne
 * dem. `æ` blir `ae` og `ø` blir `o` — det er slik nordmenn selv skriver ordet
 * når de må klare seg uten tegnene, og det holder søkeordet intakt i URL-en.
 */
const TEGN_KART: Record<string, string> = {
  æ: 'ae',
  ø: 'o',
  å: 'a',
  ä: 'a',
  ö: 'o',
  ü: 'u',
  é: 'e',
  è: 'e',
  ê: 'e',
  ë: 'e',
  á: 'a',
  à: 'a',
  â: 'a',
  í: 'i',
  ì: 'i',
  î: 'i',
  ó: 'o',
  ò: 'o',
  ô: 'o',
  ú: 'u',
  ù: 'u',
  û: 'u',
  ý: 'y',
  ÿ: 'y',
  ñ: 'n',
  ç: 'c',
  ß: 'ss',
};

/** Slår opp ett tegn om gangen. Nøklene er små bokstaver, så vi lowercaser først. */
function brettTegn(tekst: string): string {
  return tekst
    .split('')
    .map((tegn) => TEGN_KART[tegn] ?? tegn)
    .join('');
}

/**
 * Lager en URL-vennlig slug av en tittel.
 *
 * «Sjekkliste før du velger elbil: slik vurderer du reell kostnad» blir
 * `sjekkliste-for-du-velger-elbil-slik-vurderer-du-reell-kostnad`.
 */
export function slugifyTittel(tittel: string): string {
  if (!tittel) return 'sak';

  let slug = tittel
    .toLowerCase()
    // «&» leses som «og» — ellers ville «Bil & Elbil» blitt «bil-elbil».
    .replace(/&/g, ' og ')
    // Apostrof skal ikke bli bindestrek: «BYDs» skal bli «byds», ikke «byd-s».
    .replace(/['’`´]/g, '')
    .replace(/[«»"“”]/g, ' ')
    // Skråstrek og punktum skiller ord; bindestrek og understrek er allerede skille.
    .replace(/[/\\._,;:!?()[\]{}]/g, ' ');

  slug = brettTegn(slug);

  // Alt som ikke er a-z eller 0-9 blir bindestrek. Dette fjerner også aksenter
  // vi ikke har kartlagt, uten å lage tomme ord.
  slug = slug
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');

  if (slug.length > MAKS_LENGDE) {
    const kuttet = slug.slice(0, MAKS_LENGDE);
    const sisteBindestrek = kuttet.lastIndexOf('-');
    slug = sisteBindestrek > MAKS_LENGDE * 0.6 ? kuttet.slice(0, sisteBindestrek) : kuttet;
  }

  slug = slug.replace(/-+$/g, '');

  // En tittel som bare består av tegn vi ikke kan bruke, skal fortsatt gi en gyldig URL.
  return slug || 'sak';
}

/**
 * Artikkelens sti. Bruker lagret slug når den finnes, ellers tittelens slug.
 * Alle lenker i appen skal gå gjennom denne, ikke bygge `/artikkel/${id}` selv.
 */
export function artikkelSti(artikkel: { slug?: string | null; title: string }): string {
  const lagret = (artikkel.slug || '').trim();
  return `/artikkel/${lagret || slugifyTittel(artikkel.title)}`;
}

/**
 * CUID-er fra Prisma begynner med `c` og er 25 tegn med små bokstaver og tall.
 * Vi bruker dette bare til å kjenne igjen en gammel adresse raskt — oppslaget
 * under godtar begge former uansett.
 */
export function serUtSomCuid(verdi: string): boolean {
  return /^c[a-z0-9]{20,32}$/.test(verdi);
}
