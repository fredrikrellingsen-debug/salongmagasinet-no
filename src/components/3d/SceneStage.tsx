'use client';

/**
 * SceneStage for magasinene.
 *
 * Samme kontrakt som på digitalpr.no: posteren (magasinets hero-bilde) ligger i
 * HTML-en og er LCP-elementet, scenen lastes på idle etter at siden er ferdig,
 * og alt faller tilbake til bildet hvis noe går galt. Forskjellen er at dette
 * er en lys side, så bryteren og rammen er lyse.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';
import {
  lesKapabiliteter,
  malDpr,
  velgScenenivaa,
  type SceneNivaa,
} from './kapabilitet';
import { lastScene, type SceneKomponent } from './scenelaster';
import { useScrollFremdrift } from './scrollFremdrift';

const BRYTER_NOKKEL = 'magasin-3d';

type Tilstand = 'poster' | 'laster' | 'klar' | 'av';

/** Kvalitetsvakten kan tvinge et nivå med `?3d=full|middels|lett|av`. */
function tvingetNivaa(): SceneNivaa | null {
  try {
    const verdi = new URLSearchParams(window.location.search).get('3d');
    if (verdi === 'full' || verdi === 'middels' || verdi === 'lett' || verdi === 'av') {
      return verdi;
    }
  } catch {
    /* Uten URLSearchParams: ingen overstyring. */
  }
  return null;
}

function planleggPaLedig(callback: () => void): () => void {
  const vindu = window as Window & {
    requestIdleCallback?: (cb: () => void, valg?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (typeof vindu.requestIdleCallback === 'function') {
    const id = vindu.requestIdleCallback(callback, { timeout: 2500 });
    return () => vindu.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(callback, 1200);
  return () => window.clearTimeout(id);
}

function brukerVilHa3dAv(): boolean {
  try {
    return window.localStorage.getItem(BRYTER_NOKKEL) === 'av';
  } catch {
    return false;
  }
}

function settBrukerValg(av: boolean | null): void {
  try {
    if (av === null) window.localStorage.removeItem(BRYTER_NOKKEL);
    else window.localStorage.setItem(BRYTER_NOKKEL, av ? 'av' : 'pa');
  } catch {
    /* Privat modus uten lagring. */
  }
}

export interface SceneStageProps {
  /** Må reservere høyde, f.eks. `aspect-[16/10] w-full rounded-xl`. */
  className?: string;
  beskrivelse: string;
}

export function SceneStage({ className = '', beskrivelse }: SceneStageProps) {
  const [tilstand, setTilstand] = useState<Tilstand>('poster');
  const [nivaa, setNivaa] = useState<SceneNivaa>('av');
  const [dpr, setDpr] = useState(1);
  const [komponent, setKomponent] = useState<SceneKomponent | null>(null);
  const [kan3d, setKan3d] = useState(false);
  const [synlig, setSynlig] = useState(false);
  const [omstart, setOmstart] = useState(0);
  const boksRef = useRef<HTMLDivElement>(null);

  // Scroll driver scenen: jo lenger bandet er scrollet ut, jo mer dreier arket.
  useScrollFremdrift(boksRef);

  const vedFeil = useCallback(() => {
    setTilstand('av');
    setKomponent(null);
    setSynlig(false);
  }, []);

  useEffect(() => {
    let avbrutt = false;
    let avbryt: (() => void) | undefined;

    const maal = () => {
      if (avbrutt) return;
      let kapabiliteter;
      try {
        kapabiliteter = lesKapabiliteter();
      } catch {
        setTilstand('av');
        return;
      }

      const effektivt = tvingetNivaa() ?? velgScenenivaa(kapabiliteter);
      if (effektivt === 'av') {
        setTilstand('av');
        return;
      }

      setKan3d(true);
      setNivaa(effektivt);
      setDpr(malDpr(kapabiliteter, effektivt));

      if (brukerVilHa3dAv()) {
        setTilstand('av');
        return;
      }

      setTilstand('poster');
      avbryt = planleggPaLedig(async () => {
        if (avbrutt) return;
        setTilstand('laster');
        try {
          const modul = await lastScene();
          if (avbrutt) return;
          setKomponent(() => modul.default);
          setTilstand('klar');
          requestAnimationFrame(() => {
            if (!avbrutt) setSynlig(true);
          });
        } catch {
          if (!avbrutt) vedFeil();
        }
      });
    };

    queueMicrotask(maal);

    return () => {
      avbrutt = true;
      avbryt?.();
    };
  }, [vedFeil, omstart]);

  const veksle = () => {
    if (tilstand === 'av' && !kan3d) return;
    if (tilstand === 'av') {
      settBrukerValg(null);
      setSynlig(false);
      setTilstand('poster');
      setOmstart((n) => n + 1);
      return;
    }
    settBrukerValg(true);
    setSynlig(false);
    setKomponent(null);
    setTilstand('av');
  };

  const Scene = komponent;

  return (
    <div
      className={'relative overflow-hidden ' + className}
      ref={boksRef}
      data-magasin-scene
      data-nivaa={nivaa}
      data-tilstand={tilstand}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={SITE_CONFIG.heroImage}
          alt=""
          width={1200}
          height={675}
          fetchPriority="low"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-60 blur-[2px]"
        />
        {Scene && (
          <div
            className="absolute inset-0 transition-opacity duration-500 ease-out"
            style={{ opacity: synlig ? 1 : 0 }}
          >
            <Scene nivaa={nivaa === 'av' ? 'lett' : nivaa} dpr={dpr} vedFeil={vedFeil} />
          </div>
        )}
      </div>

      {kan3d && (
        <button
          type="button"
          onClick={veksle}
          aria-pressed={tilstand !== 'av'}
          className="absolute bottom-3 right-3 z-20 inline-flex min-h-[40px] items-center rounded-full border border-black/10 bg-white/85 px-3 text-[11px] font-semibold text-[#1a1a1a] shadow-sm backdrop-blur-md transition-colors hover:border-black/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {tilstand === 'av' ? 'Slå på 3D' : 'Slå av 3D'}
        </button>
      )}

      <p className="sr-only">{beskrivelse}</p>
    </div>
  );
}
