'use client';

/**
 * Papirflaket — magasinenes scene.
 *
 * Referansen (enkywebstudio-casene) har ett fotorealistisk objekt som henger i
 * lufta, partikler rundt, og storskala typografi over. For et fagmagasin er
 * objektet gitt: det trykte arket. Her er det et ark som krøller seg i lufta,
 * med magasinets eget bilde trykt på, et satengbånd i magasinets aksentfarge
 * som snor seg rundt, og papirstøv som driver.
 *
 * Alt er prosedyrt — ingen modellfiler, ingen nye bilder, ingen CDN. Lyset er
 * et hvitt studio, så scenen leser som en lys redaksjonell side og ikke som en
 * mørk showroom.
 */
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { damp } from 'maath/easing';
import * as THREE from 'three';
import { SITE_CONFIG } from '@/config/site';
import { antallStov, type SceneNivaa } from '../kapabilitet';
import { useTekstur } from '../useTekstur';
import { SceneRamme } from '../SceneRamme';
import { Gulv } from '../oppsett';
import { FREMDRIFT } from '../scrollFremdrift';

/** Arket: et plan som bøyes i tre ledd, så det ser ut som papir og ikke papp. */
function lagArkGeometri(bredde: number, hoyde: number): THREE.BufferGeometry {
  const geometri = new THREE.PlaneGeometry(bredde, hoyde, 56, 36);
  const posisjon = geometri.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < posisjon.count; i += 1) {
    const x = posisjon.getX(i);
    const y = posisjon.getY(i);
    const u = x / (bredde / 2);
    const v = y / (hoyde / 2);

    // Langsom S-bøy over hele arket …
    let z = 0.2 * Math.sin(u * 1.7 + 0.5) * Math.cos(v * 1.15);
    // … kantene krøller mot betrakteren, som på et ark som holdes i lufta …
    z += 0.44 * Math.pow(Math.abs(u), 3.2);
    // … og et lite diagonalt bølgepreg som bryter det perfekte.
    z += 0.1 * Math.sin(v * 2.7 + u * 1.2);
    posisjon.setZ(i, z);
  }

  geometri.computeVertexNormals();
  return geometri;
}

function Ark({ nivaa }: { nivaa: Exclude<SceneNivaa, 'av'> }) {
  const bilde = useTekstur(SITE_CONFIG.heroImage);
  const tekstur = useMemo(() => lagTrykkside(bilde.image as CanvasImageSource), [bilde]);
  const geometri = useMemo(() => lagArkGeometri(3.5, 2.2), []);

  return (
    <mesh geometry={geometri} rotation={[-0.2, 0.26, -0.05]} receiveShadow castShadow={false}>
      <meshStandardMaterial
        map={tekstur}
        roughness={0.82}
        metalness={0}
        envMapIntensity={0.28}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/**
 * Tegner arket som en ferdig trykkside: bilde øverst, masthead i magasinets
 * farge, tittel og brødtekstlinjer under. Det er denne komposisjonen som gjør
 * at flaket leses som en publisert side og ikke som et fotografi på et papir.
 *
 * Vi tegner på et lerret én gang og bruker resultatet som tekstur — ingen ekstra
 * filer, ingen fonter å laste.
 */
function lagTrykkside(bilde: CanvasImageSource): THREE.Texture {
  const bredde = 1120;
  const hoyde = 704;
  const lerret = document.createElement('canvas');
  lerret.width = bredde;
  lerret.height = hoyde;
  const ctx = lerret.getContext('2d');
  if (!ctx) return new THREE.Texture();

  const aksent = SITE_CONFIG.theme.accent;
  const marg = 56;

  // Papiret
  ctx.fillStyle = '#fdfdfb';
  ctx.fillRect(0, 0, bredde, hoyde);

  // Masthead: aksentfarget bjelke med magasinets kortform
  ctx.fillStyle = aksent;
  ctx.fillRect(0, 0, bredde, 86);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px Georgia, "Times New Roman", serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(SITE_CONFIG.shortMark, marg, 44);
  ctx.font = '600 22px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(SITE_CONFIG.displayDomain, bredde - marg, 44);
  ctx.textAlign = 'left';

  // Bildet: ca. 55 % av høyden, med luft rundt
  const bildetsTopp = 128;
  const bildetsHoyde = 300;
  const bildetsBredde = bredde - marg * 2;
  const bildetsMidt = (bildetsTopp + bildetsHoyde / 2) / hoyde;
  const bildetsX = 0.5;

  try {
    ctx.save();
    ctx.beginPath();
    ctx.rect(marg, bildetsTopp, bildetsBredde, bildetsHoyde);
    ctx.clip();
    // Beskjær bildet til midten, som en redaktør ville gjort.
    const forhold = 16 / 9;
    const maalForhold = bildetsBredde / bildetsHoyde;
    let sx = 0;
    let sy = 0;
    let sbredde = bildetsBredde;
    let shoyde = bildetsHoyde;
    if (maalForhold > forhold) {
      shoyde = bildetsHoyde;
      sbredde = shoyde * forhold;
      sx = (bildetsBredde - sbredde) / 2;
    } else {
      sbredde = bildetsBredde;
      shoyde = sbredde / forhold;
      sy = (bildetsHoyde - shoyde) / 2;
    }
    void bildetsMidt;
    void bildetsX;
    ctx.drawImage(bilde, sx, sy, sbredde, shoyde, marg, bildetsTopp, bildetsBredde, bildetsHoyde);
    ctx.restore();
  } catch {
    // Klarer vi ikke å tegne bildet, står papiret med masthead og tekst.
  }

  // Tittel: to linjer, avkortet
  const tittelY = bildetsTopp + bildetsHoyde + 58;
  ctx.fillStyle = '#141414';
  ctx.font = '700 42px Georgia, "Times New Roman", serif';
  const ord = SITE_CONFIG.tagline.split(' ');
  const linjer: string[] = [];
  let linje = '';
  for (const o of ord) {
    const prove = linje ? linje + ' ' + o : o;
    if (ctx.measureText(prove).width > bredde - marg * 2 && linje) {
      linjer.push(linje);
      linje = o;
      if (linjer.length === 2) break;
    } else {
      linje = prove;
    }
  }
  if (linjer.length < 2 && linje) linjer.push(linje);
  linjer.slice(0, 2).forEach((tekst, i) => ctx.fillText(tekst, marg, tittelY + i * 52));

  // Brødtekst: grå linjer som antyder en sak, ikke en grå kloss
  ctx.fillStyle = '#c9c9c4';
  const startY = tittelY + 78;
  const bredder = [1, 0.94, 0.97, 0.88, 0.92, 0.6];
  bredder.forEach((faktor, i) => {
    ctx.fillRect(marg, startY + i * 20, (bredde - marg * 2) * faktor, 8);
  });

  // Bunnlinje i aksentfargen
  ctx.fillStyle = aksent;
  ctx.fillRect(marg, hoyde - 58, 120, 6);

  const tekstur = new THREE.CanvasTexture(lerret);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  tekstur.anisotropy = 4;
  return tekstur;
}

/** Myk lysglød bak arket, i magasinets aksentfarge. Gir scenen et punkt å falle mot. */
function Bakgrunnsglod({ aksent }: { aksent: string }) {
  const tekstur = useMemo(() => {
    const lerret = document.createElement('canvas');
    lerret.width = 256;
    lerret.height = 256;
    const kontekst = lerret.getContext('2d');
    if (!kontekst) return null;
    const gradient = kontekst.createRadialGradient(128, 128, 8, 128, 128, 126);
    gradient.addColorStop(0, aksent + '3d');
    gradient.addColorStop(1, aksent + '00');
    kontekst.fillStyle = gradient;
    kontekst.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(lerret);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [aksent]);

  if (!tekstur) return null;

  return (
    <mesh position={[0, 0, -1.9]}>
      <planeGeometry args={[12, 7.5]} />
      <meshBasicMaterial map={tekstur} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** Satengbånd i magasinets aksentfarge, tredd gjennom lufta rundt arket. */
function Band({ aksent }: { aksent: string }) {
  const geometri = useMemo(() => {
    const kurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, -0.72, 0.5),
      new THREE.Vector3(-0.95, 0.18, 0.82),
      new THREE.Vector3(-0.1, -0.22, 0.98),
      new THREE.Vector3(0.72, 0.52, 0.8),
      new THREE.Vector3(1.5, -0.12, 0.42),
    ]);
    return new THREE.TubeGeometry(kurve, 160, 0.062, 14, false);
  }, []);

  return (
    <mesh geometry={geometri}>
      <meshStandardMaterial
        color={aksent}
        roughness={0.52}
        metalness={0.05}
        envMapIntensity={0.22}
      />
    </mesh>
  );
}

/** xorshift-basert støy i [0,1): deterministisk, så støvet står stille mellom renders. */
function stoy(froe: number): number {
  let x = (froe * 2654435761) % 4294967296;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  return ((x >>> 0) % 100000) / 100000;
}
/** Papirstøv: få, store nok til å ses, langsomme nok til ikke å stjele blikket. */
function Stov({ antall, aksent }: { antall: number; aksent: string }) {
  const ref = useRef<THREE.Points>(null);

  const geometri = useMemo(() => {
    const posisjoner = new Float32Array(antall * 3);
    for (let i = 0; i < antall; i += 1) {
      // Deterministisk «tilfeldighet»: samme støv hver gang, ellers ville
      // punktene hoppet når React rendrer på nytt.
      posisjoner[i * 3] = (stoy(i * 3 + 1) - 0.5) * 4.6;
      posisjoner[i * 3 + 1] = (stoy(i * 3 + 2) - 0.5) * 2.8;
      posisjoner[i * 3 + 2] = (stoy(i * 3 + 3) - 0.5) * 1.8 + 0.3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(posisjoner, 3));
    return g;
  }, [antall]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Scroll gir støvet mer fart: siden «løftes» når leseren beveger seg nedover.
    ref.current.rotation.y += delta * (0.045 + FREMDRIFT.verdi * 0.16);
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.26) * 0.06;
  });

  if (antall === 0) return null;

  return (
    <points ref={ref} geometry={geometri}>
      <pointsMaterial
        color={aksent}
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Bevegelsen: arket svever, og kameraet lener seg noen centimeter mot pekeren.
 * Det er nok til at hjernen leser dybde.
 */
function Svev({ children }: { children: React.ReactNode }) {
  const gruppe = useRef<THREE.Group>(null);
  const kamera = useThree((s) => s.camera);
  const peker = useThree((s) => s.pointer);
  const maal = useMemo(() => new THREE.Vector3(), []);

  const fremdrift = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Scroll-fremdriften dempes, så bevegelsen fortsetter litt etter at
    // hjulet stopper — det er forskjellen på «scroll-styrt» og «hakkete».
    damp(fremdrift, 'current', FREMDRIFT.verdi, 0.12, delta);
    const p = fremdrift.current;

    if (gruppe.current) {
      gruppe.current.rotation.y = 0.12 + Math.sin(t * 0.22) * 0.09 + p * 0.34;
      gruppe.current.rotation.x = -p * 0.08;
      gruppe.current.position.y = Math.sin(t * 0.42) * 0.055 - p * 0.16;
    }

    // Kameraet glir opp og inn mot arket mens siden scrolles.
    maal.set(peker.x * 0.18, 0.08 + peker.y * 0.12 + p * 0.22, 5.45 - p * 0.45);
    damp(kamera.position, 'x', maal.x, 0.2, delta);
    damp(kamera.position, 'y', maal.y, 0.2, delta);
    damp(kamera.position, 'z', maal.z, 0.2, delta);
    kamera.lookAt(0, 0.02 + p * 0.12, 0);
  });

  return <group ref={gruppe}>{children}</group>;
}

export default function Papirflak({
  nivaa,
  dpr,
  vedFeil,
}: {
  nivaa: Exclude<SceneNivaa, 'av'>;
  dpr: number;
  vedFeil: () => void;
}) {
  const aksent = SITE_CONFIG.theme.accent;

  return (
    <SceneRamme
      nivaa={nivaa}
      dpr={dpr}
      vedFeil={vedFeil}
      kamera={{ posisjon: [0, 0.08, 5.45], fov: 42 }}
      skygge={nivaa === 'full'}
    >
      <Bakgrunnsglod aksent={aksent} />
      <Svev>
        <Ark nivaa={nivaa} />
        <Band aksent={aksent} />
      </Svev>
      <Stov antall={antallStov(nivaa)} aksent={aksent} />
      <Gulv y={-1.15} skygge={nivaa === 'full'} />
    </SceneRamme>
  );
}
