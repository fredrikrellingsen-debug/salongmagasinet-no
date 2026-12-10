import { prisma } from '@/lib/prisma';
import { getDomainCandidates } from '@/lib/domain';
import { SITE_CONFIG } from '@/config/site';
import { serUtSomCuid, slugifyTittel } from '@/lib/slug';

/**
 * Ett oppslag som godtar både gammel CUID-adresse og ny slug.
 *
 * Rekkefølgen betyr noe:
 * 1. Nøyaktig treff på `id` eller lagret `slug` — ett indeksert oppslag.
 * 2. Finner vi ingen, regner vi slug fra titlene til magasinets publiserte
 *    saker. Det treffer saker som er lagt inn etter tilbakefyllingen og derfor
 *    ikke har fått `slug` ennå. Listen er liten (noen titalls rader), og kallet
 *    skjer bare når det første oppslaget bommet — altså i praksis aldri for en
 *    vanlig sidevisning.
 */

export interface ResolvedArticle {
  id: string;
  slug: string | null;
  title: string;
  content: string;
  publishedAt: Date | null;
  customerId: string;
  customer: {
    id: string;
    email: string | null;
    companyName: string | null;
    tags: string[];
    websiteUrl: string | null;
  };
  publisher: {
    adsEnabled: boolean;
    leadsEnabled: boolean;
  };
}

function utgivelsesFilter() {
  return {
    status: 'published',
    publisher: { domain: { in: getDomainCandidates(SITE_CONFIG.domain) } },
  };
}

/**
 * Finner sakens id ut fra en URL-del som kan være CUID eller slug.
 * Returnerer null når ingenting matcher.
 */
export async function finnArtikkelId(param: string): Promise<string | null> {
  if (!param) return null;

  const direkte = await prisma.article
    .findFirst({
      where: { ...utgivelsesFilter(), OR: [{ id: param }, { slug: param }] },
      select: { id: true },
    })
    .catch(() => null);

  if (direkte) return direkte.id;

  // Reserven: regn slug fra tittelen for saker uten lagret slug.
  const kandidater = await prisma.article
    .findMany({
      where: utgivelsesFilter(),
      select: { id: true, slug: true, title: true },
      orderBy: { publishedAt: 'desc' },
      take: 500,
    })
    .catch(() => []);

  const treff = kandidater.find(
    (sak) => (sak.slug || '').trim() === param || slugifyTittel(sak.title) === param
  );

  return treff?.id ?? null;
}

/**
 * Henter hele saken med det artikkelsiden trenger.
 */
export async function hentArtikkel(param: string): Promise<ResolvedArticle | null> {
  const id = await finnArtikkelId(param);
  if (!id) return null;

  const artikkel = await prisma.article
    .findFirst({
      where: { ...utgivelsesFilter(), id },
      include: {
        customer: {
          select: {
            id: true,
            email: true,
            companyName: true,
            tags: true,
            websiteUrl: true,
          },
        },
        publisher: {
          select: { adsEnabled: true, leadsEnabled: true },
        },
      },
    })
    .catch(() => null);

  return artikkel as ResolvedArticle | null;
}

/**
 * Er URL-delen en gammel CUID-adresse? Da skal siden svare med en permanent
 * viderekobling til slug-adressen, ikke bare rendre innholdet på nytt.
 */
export function erGammelAdresse(param: string): boolean {
  return serUtSomCuid(param);
}
