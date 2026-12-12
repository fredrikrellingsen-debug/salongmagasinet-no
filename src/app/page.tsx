import React, { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';
import { MagasinBand } from '@/components/MagasinBand';
import FrontpageFilter from '@/components/FrontpageFilter';
import { FrontpageView, type FrontpageArticle } from '@/components/FrontpageView';
import type { AdItem } from '@/components/AdBanner';
import { getDomainCandidates } from '@/lib/domain';
import { sanitizeImageSrc } from '@/lib/sanitize';
import { artikkelSti } from '@/lib/slug';
import {
  estimateReadMinutes,
  extractCategory,
  extractExcerpt,
  extractFirstImage,
} from '@/lib/articleMeta';

// Forsiden caches som ISR i 60 s. Den leser ikke searchParams: kategori- og
// søkefiltrering ligger i FrontpageFilter (klient) bak en Suspense-grense,
// og standardvisningen tegnes som fallback. Før lå filtreringen her via
// searchParams, og ruten ble dynamisk — revalidate virket ikke, hver visning
// rendret mot Postgres (live: private/no-store, cf-cache-status DYNAMIC).
export const revalidate = 60;

export default async function Frontpage() {
  const domainCandidates = getDomainCandidates(SITE_CONFIG.domain);

  const publisher = await prisma.publisher
    .findFirst({
      where: { domain: { in: domainCandidates } },
    })
    .catch(() => null);

  const adsEnabled = publisher?.adsEnabled ?? false;

  const rawArticles = await prisma.article
    .findMany({
      where: {
        publisher: { domain: { in: domainCandidates } },
        status: 'published',
      },
      orderBy: { publishedAt: 'desc' },
      // Taket er et vern mot at forsiden vokser i det uendelige etter hvert
      // som magasinet fylles. Klientfilteret trenger hele listen for å søke
      // og filtrere på kategori, men 300 saker er langt mer enn noen leser
      // blar gjennom.
      take: 300,
      include: {
        customer: {
          select: {
            companyName: true,
            tags: true,
          },
        },
      },
    })
    .catch(() => []);

  // Mager DTO til klientfilteret: ingen full HTML-brødtekst i payloaden.
  // `soketekst` er brødteksten renset for HTML-tagger (avkuttet til 6000
  // tegn), så søket fortsatt treffer i hele artikkelen.
  const articles: FrontpageArticle[] = rawArticles.map((article) => ({
    id: article.id,
    sti: artikkelSti(article),
    title: article.title,
    publishedAt: article.publishedAt ? article.publishedAt.toISOString() : null,
    companyName: article.customer?.companyName ?? null,
    category: extractCategory(article, SITE_CONFIG.categories),
    readMinutes: estimateReadMinutes(article.content),
    image: sanitizeImageSrc(extractFirstImage(article.content)),
    excerpt: extractExcerpt(article.content, 220),
    soketekst: extractExcerpt(article.content, 6000),
  }));

  const rawAds = adsEnabled
    ? await prisma.adCampaign
        .findMany({
          where: { publisher: { domain: { in: domainCandidates } } },
        })
        .catch(() => [])
    : [];

  const ads: AdItem[] = rawAds.map((ad) => ({
    id: ad.id,
    imageUrl: ad.imageUrl,
    targetUrl: ad.targetUrl,
    slotId: ad.slotId,
  }));

  return (
    <div className="space-y-8 sm:space-y-10">
      <Suspense
        fallback={
          <FrontpageView
            articles={articles}
            allArticles={articles}
            ads={ads}
            adsEnabled={adsEnabled}
          />
        }
      >
        <FrontpageFilter articles={articles} ads={ads} adsEnabled={adsEnabled} />
      </Suspense>

      <MagasinBand />
    </div>
  );
}
