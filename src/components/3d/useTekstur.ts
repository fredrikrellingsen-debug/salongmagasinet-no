/**
 * Teksturcache med Suspense for magasinene.
 *
 * Vi bruker nøyaktig én tekstur: magasinets eget hero-bilde, som trykkes på
 * papirflaket i scenen. Da er 40 linjer billigere enn et hjelpebibliotek.
 */
import * as THREE from 'three';

const laster = new THREE.TextureLoader();
const ferdige = new Map<string, THREE.Texture>();
const paagaaende = new Map<string, Promise<THREE.Texture>>();

export function forhaandsles(sti: string): Promise<THREE.Texture> {
  const allerede = ferdige.get(sti);
  if (allerede) return Promise.resolve(allerede);

  const paagaaendeLasting = paagaaende.get(sti);
  if (paagaaendeLasting) return paagaaendeLasting;

  const love = new Promise<THREE.Texture>((resolve, reject) => {
    laster.load(
      sti,
      (tekstur) => {
        tekstur.colorSpace = THREE.SRGBColorSpace;
        tekstur.anisotropy = 4;
        tekstur.minFilter = THREE.LinearMipmapLinearFilter;
        tekstur.magFilter = THREE.LinearFilter;
        tekstur.needsUpdate = true;
        ferdige.set(sti, tekstur);
        paagaaende.delete(sti);
        resolve(tekstur);
      },
      undefined,
      (feil) => {
        paagaaende.delete(sti);
        reject(feil instanceof Error ? feil : new Error('Tekstur feilet: ' + sti));
      }
    );
  });

  paagaaende.set(sti, love);
  return love;
}

/** Returnerer teksturen eller kaster løftet, så `<Suspense>` kan vise skjelett. */
export function useTekstur(sti: string): THREE.Texture {
  const ferdig = ferdige.get(sti);
  if (ferdig) return ferdig;
  throw forhaandsles(sti);
}
