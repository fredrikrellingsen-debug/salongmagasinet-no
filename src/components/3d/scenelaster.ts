/**
 * Sceneinnlastingen for magasinene: én scene, én chunk.
 *
 * `import()` her og ikke `next/dynamic`, fordi dette er en klientmodul: webpack
 * deler scenen ut som egen chunk, og three + fiber havner i en felles chunk som
 * lastes én gang — etter at siden er ferdig.
 */
import type { ComponentType } from 'react';
import type { SceneNivaa } from './kapabilitet';

export interface SceneProps {
  nivaa: Exclude<SceneNivaa, 'av'>;
  dpr: number;
  vedFeil: () => void;
}

export type SceneKomponent = ComponentType<SceneProps>;

export const lastScene: () => Promise<{ default: SceneKomponent }> = () =>
  import('./scener/papirflak');
