/**
 * Lys studio for magasinene.
 *
 * Magasinene er lyse, redaksjonelle sider — ikke mørke showrom. Derfor et hvitt
 * studiomiljø med varm nøkkel og kjølig fyll, bygget prosedyrt med PMREM (ingen
 * HDR-fil, ingen CDN, ingen CSP-unntak). Gullet på digitalpr.no har en mørk
 * slektning her: aksentfargen til hvert magasin, i sateng.
 */
import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/** Bygger et lyst studio som miljøkart. */
function lagMiljoTekstur(gl: THREE.WebGLRenderer): THREE.Texture {
  const scene = new THREE.Scene();

  // Hvit kuppel: et lyst rom, ikke et svart.
  const kuppel = new THREE.Mesh(
    new THREE.SphereGeometry(40, 32, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.92, 0.93, 0.95), side: THREE.BackSide })
  );
  scene.add(kuppel);

  // Varm nøkkel oppe til venstre.
  const nokkel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 11),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.2, 2.0) })
  );
  nokkel.position.set(-10, 13, 10);
  nokkel.lookAt(0, 0, 0);
  scene.add(nokkel);

  // Kjølig fyll til høyre, så papiret får en kald kant og ikke bare hvitt.
  const fyll = new THREE.Mesh(
    new THREE.PlaneGeometry(13, 11),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.85, 0.92, 1.1) })
  );
  fyll.position.set(12, 1, -6);
  fyll.lookAt(0, 0, 0);
  scene.add(fyll);

  // Lys gulvflate: gir papiret noe å reflektere nedenfra.
  const gulv = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.5, 1.45) })
  );
  gulv.position.set(0, -12, 0);
  gulv.lookAt(0, 0, 0);
  scene.add(gulv);

  const pmrem = new THREE.PMREMGenerator(gl);
  const mal = pmrem.fromScene(scene, 0.04, 0.1, 100);
  pmrem.dispose();

  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });

  return mal.texture;
}

/** Setter scenens miljø deklarativt (`attach="environment"`), uten mutasjon. */
export function Miljo() {
  const gl = useThree((s) => s.gl);
  const tekstur = useMemo(() => lagMiljoTekstur(gl), [gl]);
  useEffect(() => () => tekstur.dispose(), [tekstur]);
  return <primitive object={tekstur} attach="environment" />;
}

/** Bløtt studiolys: én stor nøkkel, én kald kant, høy omgivelseslysnivå. */
export function Lysrigg({ skygge = false }: { skygge?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.85} color="#ffffff" />
      <directionalLight
        position={[-4.5, 6.5, 6]}
        intensity={2.4}
        color="#FFF3E2"
        castShadow={skygge}
        shadow-mapSize-width={skygge ? 1024 : 256}
        shadow-mapSize-height={skygge ? 1024 : 256}
        shadow-bias={-0.0005}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[6, 1.5, -5]} intensity={0.9} color="#DCE7F7" />
      <pointLight position={[0, -3, 4]} intensity={6} distance={14} color="#FFFFFF" />
    </>
  );
}

/** Skyggefanger: bare skyggen, ikke en grå flate. */
export function Gulv({ y = -1.35, skygge = false }: { y?: number; skygge?: boolean }) {
  if (!skygge) return null;
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[26, 26]} />
      <shadowMaterial transparent opacity={0.16} color="#1a1a1a" />
    </mesh>
  );
}

/** Pauser rendringen utenfor viewport og når fanen er skjult. */
export function Pauser() {
  const gl = useThree((s) => s.gl);
  const setFrameloop = useThree((s) => s.setFrameloop);

  useEffect(() => {
    const canvas = gl.domElement;
    let iSyne = true;
    let faneAktiv = !document.hidden;
    const oppdater = () => setFrameloop(iSyne && faneAktiv ? 'always' : 'demand');

    const observator = new IntersectionObserver(
      (oppforinger) => {
        iSyne = oppforinger.some((o) => o.isIntersecting);
        oppdater();
      },
      { threshold: 0.01 }
    );
    observator.observe(canvas);
    const vedFaneendring = () => {
      faneAktiv = !document.hidden;
      oppdater();
    };
    document.addEventListener('visibilitychange', vedFaneendring);

    return () => {
      observator.disconnect();
      document.removeEventListener('visibilitychange', vedFaneendring);
    };
  }, [gl, setFrameloop]);

  return null;
}

export const KAMERA = { fov: 40, naer: 0.1, fjern: 40 } as const;
