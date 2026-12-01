'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  CheckCircle2,
  ExternalLink,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  SALONG_COLOR_PRESETS,
  SALONG_TEMPLATES,
  type SalongTemplateSlug,
} from '@/data/salongMaler';
import { buildCustomizedSalongDemo, SALONG_TYPE_PRESETS } from '@/data/salongTilpasning';
import SalongDemoRenderer from './SalongDemoRenderer';

export default function SalongDemoShowcase() {
  const [activeSlug, setActiveSlug] = useState<SalongTemplateSlug>('frisorsalong');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [customColorIdx, setCustomColorIdx] = useState<number | null>(null);
  const [salonName, setSalonName] = useState<string>('');
  const [typeId, setTypeId] = useState<string>('standard');

  const baseDemo =
    SALONG_TEMPLATES.find((t) => t.slug === activeSlug) || SALONG_TEMPLATES[0];
  const activeDemo = buildCustomizedSalongDemo(baseDemo, salonName, typeId);

  const activePreset = customColorIdx !== null ? SALONG_COLOR_PRESETS[customColorIdx] : null;
  const accentHex = activePreset ? activePreset.hex : activeDemo.defaultAccent;
  const accentSoftHex = activePreset ? activePreset.soft : activeDemo.defaultAccentSoft;

  const handleSelectTemplate = (slug: SalongTemplateSlug) => {
    setActiveSlug(slug);
    setCustomColorIdx(null);
  };

  const buildDemoQuery = (extra?: Record<string, string>) => {
    const params = new URLSearchParams();
    if (salonName.trim()) params.set('salong', salonName.trim());
    if (typeId && typeId !== 'standard') params.set('type', typeId);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) params.set(k, v);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  return (
    <div className="space-y-10">
      {/* Live-tilpasningsbar rett over demoene */}
      <div
        className="rounded-2xl border p-5 sm:p-6 space-y-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink)' }}>
              Test demoene med navnet på din egen salong
            </h3>
          </div>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            Oppdateres direkte i forhåndsvisningen, bildene og fullskjerm-demoene
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-5">
            <label htmlFor="showcase-salon-name" className="sr-only">
              Skriv inn salongnavn
            </label>
            <input
              id="showcase-salon-name"
              type="text"
              value={salonName}
              onChange={(e) => setSalonName(e.target.value)}
              placeholder="Skriv salongnavn (f.eks. Studio Sol eller Byens Barber)"
              maxLength={60}
              className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            />
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="showcase-salon-type" className="sr-only">
              Velg type salong
            </label>
            <select
              id="showcase-salon-type"
              value={typeId}
              onChange={(e) => setTypeId(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            >
              {SALONG_TYPE_PRESETS.map((tp) => (
                <option key={tp.id} value={tp.id}>
                  Type salong: {tp.label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3 flex items-center gap-2 justify-start lg:justify-end">
            <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--muted)' }} aria-hidden="true" />
            {SALONG_COLOR_PRESETS.map((preset, idx) => {
              const isSelected = accentHex === preset.hex;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setCustomColorIdx(idx)}
                  aria-label={`Velg farge ${preset.name}`}
                  title={preset.name}
                  className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 shrink-0"
                  style={{
                    backgroundColor: preset.hex,
                    borderColor: isSelected ? '#18181b' : '#ffffff',
                    boxShadow: isSelected ? '0 0 0 2px #18181b' : '0 0 0 1px rgba(0,0,0,0.18)',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 oversiktskort – én per mal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SALONG_TEMPLATES.map((tpl, index) => {
          const isSelected = tpl.slug === activeSlug;
          return (
            <article
              key={tpl.slug}
              className="rounded-xl border overflow-hidden flex flex-col transition-shadow hover:shadow-md"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                boxShadow: isSelected ? '0 0 0 1px var(--accent)' : undefined,
              }}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-stone-900">
                <img
                  src={tpl.heroImage}
                  alt={tpl.heroAlt}
                  width={1200}
                  height={675}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: tpl.defaultAccent }}
                  >
                    Mal {index + 1} · {tpl.shortLabel}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-wider opacity-85">
                    {salonName.trim()
                      ? `Forhåndsvisning for ${salonName.trim()}`
                      : `Demosalong: ${tpl.salonName}`}
                  </p>
                  <h3
                    className="text-xl font-bold leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {tpl.templateName}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    Passer best for: {tpl.bestFor}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {tpl.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {tpl.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed"
                        style={{ color: 'var(--ink)' }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: tpl.defaultAccent }}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap items-center gap-2.5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectTemplate(tpl.slug);
                      document
                        .getElementById('live-forhandsvisning')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg text-xs font-bold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg)',
                      color: isSelected ? '#ffffff' : 'var(--ink)',
                      border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                    }}
                  >
                    {isSelected ? 'Vises under' : 'Forhåndsvis her'}
                  </button>

                  <Link
                    href={`/salong/demo/${tpl.slug}${buildDemoQuery()}`}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: tpl.defaultAccent }}
                  >
                    Åpne fullskjerm-demo
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interaktiv live-forhåndsvisning */}
      <div
        id="live-forhandsvisning"
        className="scroll-mt-24 rounded-2xl border overflow-hidden shadow-sm"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="p-4 sm:p-5 border-b space-y-4"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: 'var(--accent)' }}
              >
                Interaktiv forhåndsvisning
              </p>
              <h3
                className="text-lg sm:text-xl font-bold"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
              >
                {salonName.trim()
                  ? `Slik kan nettsiden til ${salonName.trim()} se ut`
                  : 'Bla gjennom en komplett salongnettside rett her'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SALONG_TEMPLATES.map((tpl) => {
                const active = tpl.slug === activeSlug;
                return (
                  <button
                    key={tpl.slug}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.slug)}
                    className="min-h-[40px] px-3.5 rounded-full text-xs font-bold border transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                      borderColor: active ? 'var(--accent)' : 'var(--border)',
                      color: active ? '#ffffff' : 'var(--ink)',
                    }}
                  >
                    {tpl.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                aria-label="Desktop-visning"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: viewport === 'desktop' ? 'var(--accent)' : 'transparent',
                  color: viewport === 'desktop' ? '#ffffff' : 'var(--muted)',
                }}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                PC
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                aria-label="Mobilvisning"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: viewport === 'mobile' ? 'var(--accent)' : 'transparent',
                  color: viewport === 'mobile' ? '#ffffff' : 'var(--muted)',
                }}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                Mobil
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/salong/demo/${activeDemo.slug}${buildDemoQuery()}`}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold border transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              >
                Åpne fullskjerm-demo
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <a
                href={`${buildDemoQuery({ mal: activeDemo.slug })}#bestill`}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Velg denne malen
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Nettleserramme med selve demoen */}
        <div className="p-3 sm:p-6 bg-stone-200/70">
          <div
            className={`mx-auto rounded-xl border border-stone-300 shadow-lg overflow-hidden bg-white transition-all duration-300 ${
              viewport === 'mobile' ? 'max-w-[390px]' : 'w-full'
            }`}
          >
            <div className="bg-stone-100 border-b border-stone-200 px-3.5 py-2 flex items-center justify-between gap-3 text-[11px] text-stone-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
              </div>
              <span className="truncate font-mono text-[11px] bg-white border border-stone-200 rounded px-2.5 py-0.5 text-stone-600">
                https://{activeDemo.demoEmail.split('@')[1] || 'din-salong.no'}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                Live-demo
              </span>
            </div>

            <SalongDemoRenderer
              demo={activeDemo}
              accentHex={accentHex}
              accentSoftHex={accentSoftHex}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}
