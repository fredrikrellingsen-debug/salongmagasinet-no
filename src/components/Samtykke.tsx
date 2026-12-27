'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';

/**
 * Samtykke til måling — Consent Mode v2 etter ekomloven.
 *
 * Bakgrunn (10.12.2026): GA4 ble lastet for alle besøkende, uten samtykke.
 * Fredrik målte 82–98 % «flukt» og svært kort snittid på auton.no, og det er
 * ikke lesere som hopper av — det er crawler- og bot-trafikk som aldri ville
 * samtykket. Med standarden satt til `denied` og gtag.js som bare lastes etter
 * et aktivt ja, måler vi ekte lesere og oppfyller ekomloven samtidig.
 *
 * Rekkefølgen er det som gjør dette riktig:
 * 1. `consent`-standarden settes i en inline-skriptblokk i layout FØR noe annet
 *    (se `SamtykkeStandard` under). Den ligger i dataLayer selv om gtag.js
 *    aldri lastes.
 * 2. gtag.js lastes først når brukeren har trykket «Godta», og da med
 *    `consent update` til `granted`.
 * 3. Valget ligger i localStorage, så banneret ikke kommer tilbake hver gang.
 */

export const SAMTYKKE_NOKKEL = 'auton-samtykke';
export const SAMTYKKE_HENDELSE = 'auton:samtykke';

type Valg = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function lesValg(): Valg | null {
  try {
    const lagret = window.localStorage.getItem(SAMTYKKE_NOKKEL);
    return lagret === 'granted' || lagret === 'denied' ? lagret : null;
  } catch {
    return null;
  }
}

function lagreValg(valg: Valg) {
  try {
    window.localStorage.setItem(SAMTYKKE_NOKKEL, valg);
  } catch {
    // Privat modus kan nekte lagring. Da gjelder valget denne sidevisningen.
  }
}

function settConsent(valg: Valg) {
  const gtag = window.gtag;
  if (typeof gtag !== 'function') return;
  gtag('consent', 'update', {
    ad_storage: valg,
    ad_user_data: valg,
    ad_personalization: valg,
    analytics_storage: valg,
  });
}

/**
 * Sletter GA4-kakene når samtykket tas tilbake.
 *
 * Å avslå skal ikke bare stoppe ny måling — det som alt er satt, skal bort.
 * Uten dette ble `_ga` og `_ga_<id>` liggende i opptil to år etter at leseren
 * hadde trukket samtykket. Kakene settes både på vertsnavnet og på
 * `.auton.no`, så begge variantene må slettes for at det skal virke.
 */
function slettGaKaker() {
  try {
    const navn = document.cookie
      .split(';')
      .map((kake) => kake.split('=')[0].trim())
      .filter((navn) => /^_g(a|id|at|cl)/.test(navn));

    const vert = window.location.hostname;
    const domener = ['', `; domain=${vert}`, `; domain=.${vert}`];

    for (const kake of navn) {
      for (const domene of domener) {
        document.cookie = `${kake}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domene}`;
      }
    }
  } catch {
    // Nekter nettleseren, er det ikke noe vi får gjort herfra.
  }
}

/** Laster gtag.js og konfigurerer GA4. Kalles bare etter et aktivt samtykke. */
function lastGtag(gaId: string) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }

  const finnes = document.querySelector<HTMLScriptElement>(
    `script[data-auton-gtag="${gaId}"]`
  );
  if (!finnes) {
    const skript = document.createElement('script');
    skript.async = true;
    skript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    skript.dataset.autonGtag = gaId;
    document.head.appendChild(skript);
  }

  window.gtag('js', new Date());
  window.gtag('config', gaId, { anonymize_ip: true });
}

export default function Samtykke({ gaId }: { gaId: string }) {
  const [aapen, setAapen] = useState(false);

  useEffect(() => {
    const valg = lesValg();
    if (valg === 'granted') {
      settConsent('granted');
      lastGtag(gaId);
    } else if (valg === null) {
      setAapen(true);
    } else {
      // «Avslått» fra et tidligere besøk: rydd bort kaker en eldre versjon
      // eller et tidligere ja kan ha satt, og last ingenting.
      slettGaKaker();
    }

    const aapne = () => setAapen(true);
    window.addEventListener(SAMTYKKE_HENDELSE, aapne);
    return () => window.removeEventListener(SAMTYKKE_HENDELSE, aapne);
  }, [gaId]);

  const velg = useCallback(
    (valg: Valg) => {
      lagreValg(valg);
      settConsent(valg);
      if (valg === 'granted') {
        lastGtag(gaId);
      } else {
        // Trukket samtykke: fjern målekakene og det som alt er lastet.
        slettGaKaker();
        document
          .querySelectorAll('script[data-auton-gtag]')
          .forEach((skript) => skript.remove());
      }
      setAapen(false);
    },
    [gaId]
  );

  if (!aapen) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Samtykke til måling"
      className="fixed inset-x-0 bottom-0 z-[60]"
    >
      <div
        className="w-full border-t shadow-lg px-3 py-2.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          color: 'var(--ink)',
        }}
      >
        <p className="text-xs sm:text-sm leading-snug sm:leading-relaxed flex-1 min-w-0" style={{ color: 'var(--ink)' }}>
          Vi bruker informasjonskapsler for å måle hvilke saker som leses, slik at
          redaksjonen i {SITE_CONFIG.siteName} kan lage bedre innhold. Målingen er
          avslått til du sier ja, og vi måler ingenting hvis du sier nei.
        </p>
        <div className="flex flex-row flex-wrap items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => velg('granted')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-bold"
            style={{ backgroundColor: 'var(--accent)', color: '#ffffff' }}
          >
            Godta måling
          </button>
          <button
            type="button"
            onClick={() => velg('denied')}
            className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-lg text-xs sm:text-sm font-bold border"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            Avslå
          </button>
          <Link
            href="/personvern"
            className="inline-flex items-center justify-center min-h-[40px] px-1 text-xs sm:text-sm font-medium underline"
            style={{ color: 'var(--muted)' }}
          >
            Les personvernerklæringen
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Inline-skriptet som setter Consent Mode v2-standarden før noe annet laster.
 *
 * Det må ligge i layout og kjøre før gtag.js, ellers måler Google før vi har
 * spurt. `denied` er standarden; et tidligere ja fra samme nettleser oppgraderes
 * her, slik at en tilbakevendende leser ikke må trykke på nytt.
 */
export const SAMTYKKE_STANDARD_SKJEMA = `window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{if(window.localStorage.getItem('${SAMTYKKE_NOKKEL}')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`;
