import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';
import { getDomainCandidates } from '@/lib/domain';
import { artikkelSti } from '@/lib/slug';
import { extractCategory, formatNorwegianDate } from '@/lib/articleMeta';

/**
 * Alle saker: en server-rendret arkivside med én lenke til hver publiserte sak.
 *
 * Målt 23.12.2026: Google hadde målt 34 URL-er i sitemapen for
 * magasinene og kjente bare 8. Forsiden er ISR uten searchParams og
 * lenker til de tolv nyeste; «Eldre saker» går til `/?side=2`, som serverer
 * samme HTML som forsiden og derfor ikke ga Google nye lenkeveier. Hver
 * artikkel lenket i tillegg bare til de samme tre nyeste.
 *
 * Denne siden er svaret: den leser alle publiserte saker på serveren og skriver
 * dem ut som vanlige lenker, så hver sak har minst én intern lenke fra en
 * krypbar side — også saker som aldri når de tolv første på forsiden. Den er
 * lenket fra footeren på hver side, og fra «Alle saker» under hver artikkel.
 *
 * `force-dynamic` av samme grunn som sitemap-en: bygget har ikke databasetilgang,
 * og en side som ble prerendret tom ved bygg ville stått tom til cachen løp ut.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Alle saker',
  description: `Alle publiserte saker fra ${SITE_CONFIG.siteName}: ${SITE_CONFIG.description}`,
  alternates: {
    canonical: `https://${SITE_CONFIG.displayDomain}/saker`,
  },
};

export default async function SakerPage() {
  const domainCandidates = getDomainCandidates(SITE_CONFIG.domain);

  const rawArticles = await prisma.article
    .findMany({
      where: {
        status: 'published',
        publisher: { domain: { in: domainCandidates } },
      },
      orderBy: { publishedAt: 'desc' },
      take: 300,
      include: {
        customer: {
          select: { companyName: true, tags: true },
        },
      },
    })
    .catch(() => []);

  const articles = rawArticles.map((article) => ({
    id: article.id,
    slug: artikkelSti(article).replace('/artikkel/', ''),
    title: article.title,
    publishedAt: article.publishedAt,
    category: extractCategory(article, SITE_CONFIG.categories),
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="space-y-3 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          {SITE_CONFIG.siteName}
        </p>
        <h1
          className="text-3xl sm:text-4xl font-black tracking-tight"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
        >
          Alle saker
        </h1>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
          {articles.length} {articles.length === 1 ? 'publisert sak' : 'publiserte saker'}.{' '}
          <Link href="/" className="underline font-semibold" style={{ color: 'var(--accent)' }}>
            Til forsiden
          </Link>
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Ingen saker er publisert ennå.
        </p>
      ) : (
        <ol className="divide-y" style={{ borderColor: 'var(--border)' }}>
          {articles.map((article) => (
            <li key={article.id} className="py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                <span
                  className="font-bold uppercase tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  {article.category}
                </span>
                {article.publishedAt && (
                  <>
                    <span aria-hidden="true">•</span>
                    <time dateTime={new Date(article.publishedAt).toISOString()}>
                      {formatNorwegianDate(article.publishedAt, 'long')}
                    </time>
                  </>
                )}
              </div>
              <Link href={`/artikkel/${article.slug}`} className="block mt-1">
                <h2
                  className="text-lg sm:text-xl font-bold leading-snug hover:underline"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
                >
                  {article.title}
                </h2>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
