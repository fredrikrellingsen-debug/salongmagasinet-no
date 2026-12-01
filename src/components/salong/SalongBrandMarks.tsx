'use client';

import React from 'react';
import type { SalongTemplateSlug } from '@/data/salongMaler';

export function SalongBrandMark({
  slug,
  short,
  accent,
  size = 44,
}: {
  slug: SalongTemplateSlug;
  short: string;
  accent: string;
  size?: number;
}) {
  if (slug === 'barbershop') {
    // Skarp, maskulin oktogon/skjold-badge med 0px-uttrykk og dobbel ramme
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="44" height="44" fill="#11131a" stroke={accent} strokeWidth="2.5" />
        <rect x="6" y="6" width="36" height="36" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path d="M12 12L36 12M12 36L36 36" stroke={accent} strokeWidth="1.5" />
        <text
          x="24"
          y="28"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="900"
          letterSpacing="0.12em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'hudpleieklinikk') {
    // Organisk botanisk sirkelmerke med myk bue
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="21" fill={accent} />
        <circle cx="24" cy="24" r="17.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <path
          d="M15 31C19 25 29 25 33 31"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="24"
          y="25"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.1em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'spa-velvare') {
    // Myk avrundet arkitektonisk bue-badge
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 22C6 12.0589 14.0589 4 24 4C33.9411 4 42 12.0589 42 22V42H6V22Z"
          fill={accent}
        />
        <path
          d="M14 34H34"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="0.08em"
        >
          {short}
        </text>
      </svg>
    );
  }

  // Frisørsalong: Editorial serif-monogram med tynn ramme
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="3" width="42" height="42" rx="4" fill={accent} />
      <rect x="7" y="7" width="34" height="34" rx="2" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="14"
        fontWeight="700"
        fontFamily="Georgia, serif"
        letterSpacing="0.08em"
      >
        {short}
      </text>
    </svg>
  );
}
