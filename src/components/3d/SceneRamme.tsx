'use client';

/**
 * Felles lerret for magasinscenene: tone mapping, tapt kontekst → tilbake til
 * poster, pause utenfor viewport, og automatisk nedgradering hvis bildefrekvensen
 * ikke holder. Scenen selv skal ikke trenge å tenke på noe av dette.
 */
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneNivaa } from './kapabilitet';
import { KAMERA, Lysrigg, Miljo, Pauser } from './oppsett';

export interface SceneRammeProps {
  nivaa: Exclude<SceneNivaa, 'av'>;
  dpr: number;
  vedFeil: () => void;
  kamera?: { posisjon: [number, number, number]; fov?: number };
  skygge?: boolean;
  /** Opaque bakgrunn, så scenen ikke konkurrerer med posterbildet. */
  bakgrunn?: string;
  children: ReactNode;
}

/** Holder øye med bildefrekvensen: under 45 fps i to sekunder senkes kvaliteten. */
function Vaktmester({ dpr, paaNedgrader }: { dpr: number; paaNedgrader: () => void }) {
  const gl = useThree((s) => s.gl);
  const rammer = useRef(0);
  const start = useRef(0);
  const gjort = useRef(false);

  useEffect(() => {
    gl.setPixelRatio(dpr);
  }, [gl, dpr]);

  useFrame(() => {
    if (gjort.current) return;
    const naa = performance.now();
    if (start.current === 0) start.current = naa;
    rammer.current += 1;
    const varighet = naa - start.current;
    if (varighet < 2000) return;
    const fps = (rammer.current * 1000) / varighet;
    if (fps < 45) {
      gjort.current = true;
      gl.setPixelRatio(1);
      paaNedgrader();
    } else if (varighet < 4000) {
      rammer.current = 0;
      start.current = naa;
    } else {
      gjort.current = true;
    }
  });

  return null;
}

export function SceneRamme({
  nivaa,
  dpr,
  vedFeil,
  kamera,
  skygge = false,
  bakgrunn = '#f7f9fb',
  children,
}: SceneRammeProps) {
  const posisjon = kamera?.posisjon ?? [0, 0, 7];
  const [skyggePaa, setSkyggePaa] = useState(skygge);

  return (
    <Canvas
      dpr={dpr}
      shadows={skyggePaa}
      style={{ touchAction: 'pan-y' }}
      camera={{
        position: posisjon,
        fov: kamera?.fov ?? KAMERA.fov,
        near: KAMERA.naer,
        far: KAMERA.fjern,
      }}
      gl={{ alpha: true, antialias: nivaa !== 'lett', powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.domElement.addEventListener('webglcontextlost', (hendelse) => {
          hendelse.preventDefault();
          vedFeil();
        });
      }}
    >
      <color attach="background" args={[bakgrunn]} />
      <Pauser />
      <Vaktmester dpr={dpr} paaNedgrader={() => setSkyggePaa(false)} />
      <Miljo />
      <Lysrigg skygge={skyggePaa} />
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
