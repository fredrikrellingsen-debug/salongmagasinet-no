'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Palette, RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  SALONG_COLOR_PRESETS,
  SALONG_TEMPLATES,
  type SalongTemplateDemo,
} from '@/data/salongMaler';
import { buildCustomizedSalongDemo, SALONG_TYPE_PRESETS } from '@/data/salongTilpasning';
import SalongDemoRenderer from './SalongDemoRenderer';

function FullscreenSalongDemoInner({ demo }: { demo: SalongTemplateDemo }) {
  const searchParams = useSearchParams();
  const initialSalon = searchParams?.get('salong') || '';
  const initialType = searchParams?.get('type') || 'standard';
  const initialLocation = searchParams?.get('sted') || '';

  const [salonName, setSalonName] = useState<string>(initialSalon);
  const [typeId, setTypeId] = useState<string>(initialType);
  const [location, setLocation] = useState<string>(initialLocation);
  const [colorIdx, setColorIdx] = useState<number | null>(null);
  const [showCustomizer, setShowCustomizer] = useState<boolean>(true);

  const preset = colorIdx !== null ? SALONG_COLOR_PRESETS[colorIdx] : null;
  const accentHex = preset ? preset.hex : demo.defaultAccent;
  const accentSoftHex = preset ? preset.soft : demo.defaultAccentSoft;

  const customizedDemo = buildCustomizedSalongDemo(demo, salonName, typeId, location);

  const buildQuery = (extra?: Record<string, string>) => {
    const params = new URLSearchParams();
    if (salonName.trim()) params.set('salong', salonName.trim());
    if (typeId && typeId !== 'standard') params.set('type', typeId);
    if (location.trim()) params.set('sted', location.trim());
    if (extra) {
      for (const [k, v] of Object.entries(extra)) params.set(k, v);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  const orderHref = `/salong${buildQuery({ mal: demo.slug })}#bestill`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Slank mørk verktøylinje helt øverst */}
      <div className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md text-white border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/salong#demoer"
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tilbake til Salongmagasinet</span>
              <span className="sm:hidden">Tilbake</span>
            </Link>

            <nav
              aria-label="Bytt salongmal"
              className="hidden xl:flex items-center gap-1.5 pl-2 border-l border-white/15"
            >
              {SALONG_TEMPLATES.map((tpl, idx) => {
                const active = tpl.slug === demo.slug;
                return (
                  <Link
                    key={tpl.slug}
                    href={`/salong/demo/${tpl.slug}${buildQuery()}`}
                    className="inline-flex items-center min-h-[34px] px-3 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: active ? '#ffffff' : 'transparent',
                      color: active ? '#09090b' : 'rgba(255,255,255,0.8)',
                    }}
                  >
                    {idx + 1}. {tpl.shortLabel}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowCustomizer((v) => !v)}
              aria-expanded={showCustomizer}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-bold border border-white/20 bg-white/10 hover:bg-white/15 text-white transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showCustomizer ? 'Skjul tilpasning' : 'Tilpass til din salong'}</span>
            </button>

            <Link
              href={orderHref}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: '#9d174d' }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {salonName.trim() ? `Bestill for ${salonName.trim()}` : 'Velg denne malen'}
              </span>
            </Link>
          </div>
        </div>

        {/* Live tilpasning */}
        {showCustomizer && (
          <div className="border-t border-white/10 bg-zinc-900/95">
            <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-zinc-300 whitespace-nowrap">
                Prøv med din salong:
              </span>

              <input
                type="text"
                value={salonName}
                onChange={(e) => setSalonName(e.target.value)}
                placeholder="Salongnavn (f.eks. Studio Sol)"
                aria-label="Salongnavn i demo"
                maxLength={60}
                className="min-h-[34px] px-3 rounded-md bg-zinc-950 border border-white/20 text-white placeholder:text-zinc-500 text-xs w-48 sm:w-56"
              />

              <select
                value={typeId}
                onChange={(e) => setTypeId(e.target.value)}
                aria-label="Velg salongtype i demo"
                className="min-h-[34px] px-2.5 rounded-md bg-zinc-950 border border-white/20 text-white text-xs"
              >
                {SALONG_TYPE_PRESETS.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    Type: {tp.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Sted/bydel (valgfritt)"
                aria-label="Sted eller bydel i demo"
                maxLength={60}
                className="hidden md:block min-h-[34px] px-3 rounded-md bg-zinc-950 border border-white/20 text-white placeholder:text-zinc-500 text-xs w-44"
              />

              <div className="flex items-center gap-1.5 pl-1">
                <Palette className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                {SALONG_COLOR_PRESETS.map((p, idx) => {
                  const isSelected = accentHex === p.hex;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={`Test farge ${p.name}`}
                      title={`Test farge: ${p.name}`}
                      className="w-5 h-5 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: p.hex,
                        borderColor: isSelected ? '#ffffff' : 'rgba(255,255,255,0.25)',
                      }}
                    />
                  );
                })}
              </div>

              {(salonName || typeId !== 'standard' || location || colorIdx !== null) && (
                <button
                  type="button"
                  onClick={() => {
                    setSalonName('');
                    setTypeId('standard');
                    setLocation('');
                    setColorIdx(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-400 hover:text-white ml-auto"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Nullstill
                </button>
              )}
            </div>
          </div>
        )}

        {/* Kompakt mal-velger på mobil/nettbrett */}
        <div className="xl:hidden border-t border-white/10 px-3 py-1.5 overflow-x-auto scrollbar-hide">
          <nav aria-label="Bytt salongmal mobil" className="flex items-center gap-1.5 w-max">
            {SALONG_TEMPLATES.map((tpl, idx) => {
              const active = tpl.slug === demo.slug;
              return (
                <Link
                  key={tpl.slug}
                  href={`/salong/demo/${tpl.slug}${buildQuery()}`}
                  className="inline-flex items-center min-h-[32px] px-3 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: active ? '#ffffff' : 'rgba(255,255,255,0.08)',
                    color: active ? '#09090b' : 'rgba(255,255,255,0.85)',
                  }}
                >
                  {idx + 1}. {tpl.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 100 % full-bleed frittstående salongside */}
      <div className="flex-1 w-full">
        <SalongDemoRenderer
          demo={customizedDemo}
          accentHex={accentHex}
          accentSoftHex={accentSoftHex}
        />
      </div>
    </div>
  );
}

export default function FullscreenSalongDemoClient({ demo }: { demo: SalongTemplateDemo }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
      <FullscreenSalongDemoInner demo={demo} />
    </Suspense>
  );
}
