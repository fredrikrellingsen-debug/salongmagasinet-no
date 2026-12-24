import React, { Suspense } from 'react';
import { unstable_cache } from 'next/cache';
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

// Forsiden rendres på forespørsel, ikke under bygget: bygget har ikke
// databasetilgang (postgres.railway.internal er bare tilgjengelig i
// kjøretiden), så en forhåndsrendret forside ble liggende tom i opptil 60 s
// etter hver deploy. Datainnhentingen ligger i unstable_cache med 60 s
// levetid, så Postgres ikke spørres per visning. Feiler databasen, kaster
// loaderen (ingenting blir cachet) og siden faller tilbake på tom liste.
export const dynamic = 'force-dynamic';

interface ForsideData {
  articles: FrontpageArticle[];
  ads: AdItem[];
  adsEnabled: boolean;
}

const hentForsideData = unstable_cache(
  async (domain: string): Promise<ForsideData> => {
    const domainCandidates = getDomainCandidates(domain);

    const publisher = await prisma.publisher.findFirst({
      where: { domain: { in: domainCandidates } },
    });

    const adsEnabled = publisher?.adsEnabled ?? false;

    const rawArticles = await prisma.article.findMany({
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
    });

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
      ? await prisma.adCampaign.findMany({
          where: { publisher: { domain: { in: domainCandidates } } },
        })
      : [];

    const ads: AdItem[] = rawAds.map((ad) => ({
      id: ad.id,
      imageUrl: ad.imageUrl,
      targetUrl: ad.targetUrl,
      slotId: ad.slotId,
    }));

    return { articles, ads, adsEnabled };
  },
  ['forside-data'],
  { revalidate: 60 }
);

export default async function Frontpage() {
  let data: ForsideData;
  try {
    data = await hentForsideData(SITE_CONFIG.domain);
  } catch (feil) {
    console.error(
      'Forsiden: kunne ikke hente data —',
      String((feil as Error)?.message ?? feil).split('\n')[0].slice(0, 300)
    );
    data = { articles: [], ads: [], adsEnabled: false };
  }

  const { articles, ads, adsEnabled } = data;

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
