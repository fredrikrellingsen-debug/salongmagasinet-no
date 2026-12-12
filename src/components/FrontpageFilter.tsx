'use client';

import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { FrontpageView, type FrontpageArticle } from '@/components/FrontpageView';
import type { AdItem } from '@/components/AdBanner';

/**
 * Klientfiltrering for forsiden.
 *
 * Før lå kategori-/søkefiltreringen i page.tsx via searchParams. Det gjorde
 * hele ruten dynamisk: forsiden med `export const revalidate = 60` ble aldri
 * cachet (live: cache-control private/no-store, cf-cache-status DYNAMIC), og
 * hver visning rendret mot Postgres.
 *
 * Nå er page.tsx statisk ISR og tegner standardvisningen som Suspense-
 * fallback. Denne komponenten leser kategori/søk fra URL-en med
 * useSearchParams og filtrerer sakene som allerede ligger i payloaden.
 * Grensen er wrappet i <Suspense> i page.tsx, så prerenderingen bruker
 * fallback-en i stedet for å gjøre ruten dynamisk.
 */
export default function FrontpageFilter({
  articles,
  ads,
  adsEnabled,
}: {
  articles: FrontpageArticle[];
  ads: AdItem[];
  adsEnabled: boolean;
}) {
  const searchParams = useSearchParams();
  const kategori = searchParams?.get('kategori') ?? '';
  const sok = searchParams?.get('sok') ?? '';

  const filtered = useMemo(() => {
    const categoryFilter = kategori.trim().toLowerCase();
    const searchFilter = sok.trim().toLowerCase();
    if (!categoryFilter && !searchFilter) return articles;

    return articles.filter((article) => {
      let matchesCategory = true;
      if (categoryFilter) {
        matchesCategory = article.category.trim().toLowerCase() === categoryFilter;
      }

      let matchesSearch = true;
      if (searchFilter) {
        // `soketekst` er brødteksten uten HTML — den dekker det gamle søket
        // i title/excerpt/content/category/companyName.
        matchesSearch =
          article.title.toLowerCase().includes(searchFilter) ||
          article.soketekst.toLowerCase().includes(searchFilter) ||
          article.category.toLowerCase().includes(searchFilter) ||
          (article.companyName?.toLowerCase().includes(searchFilter) ?? false);
      }

      return matchesCategory && matchesSearch;
    });
  }, [articles, kategori, sok]);

  return (
    <FrontpageView
      articles={filtered}
      allArticles={articles}
      ads={ads}
      adsEnabled={adsEnabled}
      kategori={kategori}
      sok={sok}
    />
  );
}
