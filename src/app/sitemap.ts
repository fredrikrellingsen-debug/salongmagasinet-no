import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';
import { getDomainCandidates } from '@/lib/domain';
import { artikkelSti } from '@/lib/slug';
import { SALONG_TEMPLATES } from '@/data/salongMaler';

/**
 * Sitemap-en genereres ved forespørsel, ikke ved bygg.
 *
 * FUNNET 26.11.2026: sitemap.xml svarte med 2 URL-er — forsiden og /personvern —
 * mens forsiden lenket til åtte artikler. Artikkelspørringen hadde feilet, og det
 * stille `catch`-et gjorde feilen om til en tom liste som så helt frisk ut. Med
 * `revalidate` ble den tomme sitemap-en så servert fra ISR-cachen og fra
 * Cloudflare (x-nextjs-cache: HIT, cf-cache-status: HIT). Samme feil som på
 * vekstmotoren.no 23.11.2026, og de tolv andre magasinene har alt denne malen.
 * `force-dynamic` koster ingenting for ti URL-er, og en sitemap skal vise det som
 * finnes nå, ikke det som fantes da svaret ble cachet.
 */
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = `https://${SITE_CONFIG.displayDomain}`;
  const domainCandidates = getDomainCandidates(SITE_CONFIG.domain);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/saker`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/salong`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...SALONG_TEMPLATES.map((tpl) => ({
      url: `${baseUrl}/salong/demo/${tpl.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/personvern`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      // /annonsering er en ekte, indekserbar salgsside med selv-canonical,
      // lenket fra footer, AeoFaq og MagasinBand og oppført i llms.txt — men
      // den sto ikke i sitemap-en. Målt 07.12.2026: alle tretten magasinene
      // svarte 200 på siden, og ingen av sitemapene nevnte den. Samme
      // rettelse som på norgesmagasinet (fc06347).
      url: `${baseUrl}/annonsering`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const articles = await prisma.article
    .findMany({
      where: {
        status: 'published',
        publisher: { domain: { in: domainCandidates } },
      },
      select: {
        id: true,
        slug: true,
        title: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: 'desc' },
      take: 1000,
    })
    // Stille catch gjorde feilen usynlig: sitemap-en ble generert med null
    // artikler og så helt frisk ut. Nå skrives feilen — én linje, ingen hemmeligheter.
    .catch((e) => {
      console.error('sitemap: artikkelspørringen feilet —', String(e?.message ?? e).split('\n')[0].slice(0, 300));
      return [];
    });

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}${artikkelSti(article)}`,
    lastModified: article.publishedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...articleRoutes];
}
