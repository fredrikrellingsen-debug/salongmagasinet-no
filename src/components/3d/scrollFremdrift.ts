/**
 * Scroll-fremdrift for scenene.
 *
 * Referanse-casene gjør noe når man scroller: objektet i lufta dreier, kameraet
 * skyver inn, partiklene får fart. Vi vil det samme — men uten å kapre scroll,
 * uten å re-rendre React på hver piksel, og uten å gjøre noe for dem som har
 * bedt om redusert bevegelse.
 *
 * Derfor ligger fremdriften i en liten modul med én tallverdi. DOM-laget
 * oppdaterer den i en `requestAnimationFrame` på scroll, og scenen leser den i
 * `useFrame` og demper den selv. Ingen state, ingen re-render.
 */
import { useEffect, type RefObject } from 'react';

export const FREMDRIFT = { verdi: 0 };

export function settFremdrift(verdi: number): void {
  FREMDRIFT.verdi = verdi;
}

/**
 * Kvalitetsvakten kan låse fremdriften med `?fremdrift=0.7`, slik at en
 * stilling kan tas som skjermbilde uten å scrolle.
 */
export function lesTvungetFremdrift(): number | null {
  try {
    const raa = new URLSearchParams(window.location.search).get('fremdrift');
    if (raa === null) return null;
    const tall = Number.parseFloat(raa);
    if (!Number.isFinite(tall)) return null;
    return Math.min(1, Math.max(0, tall));
  } catch {
    return null;
  }
}

/**
 * 0 når bandet står urørt nederst i vinduet, 1 når det har scrollet nesten ut.
 * Vi måler mot elementets egen høyde, ikke mot hele siden, så samme kode virker
 * for et band på 400 px og en hel hero på 900 px.
 */
export function useScrollFremdrift(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const tvunget = lesTvungetFremdrift();
    if (tvunget !== null) {
      settFremdrift(tvunget);
      return;
    }

    let ramme = 0;

    const oppdater = () => {
      ramme = 0;
      const boks = element.getBoundingClientRect();
      const hoyde = Math.max(1, boks.height);
      const fremdrift = Math.min(1, Math.max(0, -boks.top / (hoyde * 0.85)));
      settFremdrift(fremdrift);
    };

    const vedBevegelse = () => {
      if (!ramme) ramme = requestAnimationFrame(oppdater);
    };

    oppdater();
    window.addEventListener('scroll', vedBevegelse, { passive: true });
    window.addEventListener('resize', vedBevegelse, { passive: true });

    return () => {
      window.removeEventListener('scroll', vedBevegelse);
      window.removeEventListener('resize', vedBevegelse);
      if (ramme) cancelAnimationFrame(ramme);
    };
  }, [ref]);
}
