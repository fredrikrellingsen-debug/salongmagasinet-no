/**
 * Kapabilitetsgate for magasinene.
 *
 * Samme regel som på digitalpr.no: en telefon med fire kjerner skal få bildet,
 * ikke 200 KB JavaScript. Forskjellen er at magasinene er lyse og roligere, så
 * «lett»-nivået kutter partikler før det kutter platen.
 */
export type SceneNivaa = 'av' | 'lett' | 'middels' | 'full';

export interface Kapabiliteter {
  webgl2: boolean;
  redusertBevegelse: boolean;
  spareModus: boolean;
  kjerner: number | null;
  minneGb: number | null;
  mobil: boolean;
  finPeker: boolean;
  dpr: number;
}

export const STANDARD_KAPABILITETER: Kapabiliteter = {
  webgl2: false,
  redusertBevegelse: false,
  spareModus: false,
  kjerner: null,
  minneGb: null,
  mobil: false,
  finPeker: false,
  dpr: 1,
};

export function velgScenenivaa(k: Kapabiliteter): SceneNivaa {
  if (!k.webgl2) return 'av';
  if (k.redusertBevegelse) return 'av';
  if (k.spareModus) return 'av';
  if (k.kjerner !== null && k.kjerner < 4) return 'av';
  if (k.minneGb !== null && k.minneGb < 4) return 'av';
  if (k.mobil) return 'lett';
  const mangeKjerner = k.kjerner === null || k.kjerner >= 8;
  const myeMinne = k.minneGb === null || k.minneGb >= 8;
  if (k.finPeker && mangeKjerner && myeMinne) return 'full';
  return 'middels';
}

export function malDpr(k: Kapabiliteter, nivaa: SceneNivaa): number {
  const tak = nivaa === 'full' ? 1.5 : 1;
  const dpr = Number.isFinite(k.dpr) && k.dpr > 0 ? k.dpr : 1;
  return Math.min(dpr, tak);
}

/** Hvor mange støvkorn nivået får. */
export function antallStov(nivaa: SceneNivaa): number {
  switch (nivaa) {
    case 'full':
      return 44;
    case 'middels':
      return 26;
    case 'lett':
      return 14;
    default:
      return 0;
  }
}

function harWebgl2(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    (gl as WebGL2RenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function lesKapabiliteter(): Kapabiliteter {
  if (typeof window === 'undefined') return STANDARD_KAPABILITETER;

  const navigatorSom = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };

  return {
    webgl2: harWebgl2(),
    redusertBevegelse:
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    spareModus: Boolean(navigatorSom.connection?.saveData),
    kjerner:
      typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null,
    minneGb: typeof navigatorSom.deviceMemory === 'number' ? navigatorSom.deviceMemory : null,
    mobil:
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 1023px)').matches,
    finPeker:
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches,
    dpr: typeof window.devicePixelRatio === 'number' ? window.devicePixelRatio : 1,
  };
}
