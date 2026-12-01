'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Gift,
  Heart,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { SalongTemplateDemo } from '@/data/salongMaler';
import { SalongBrandMark } from './SalongBrandMarks';

interface SalongDemoRendererProps {
  demo: SalongTemplateDemo;
  accentHex?: string;
  accentSoftHex?: string;
  compact?: boolean;
}

export default function SalongDemoRenderer({
  demo,
  accentHex,
  accentSoftHex,
  compact = false,
}: SalongDemoRendererProps) {
  const accent = accentHex || demo.defaultAccent;
  const accentSoft = accentSoftHex || demo.defaultAccentSoft;

  const categories = Array.from(new Set(demo.treatments.map((t) => t.category)));
  const [activeCategory, setActiveCategory] = useState<string>('Alle');
  const [selectedTreatmentCat, setSelectedTreatmentCat] = useState<string>(categories[0] || '');

  const container = compact
    ? 'max-w-6xl mx-auto px-4 sm:px-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  const validActiveCategory =
    activeCategory === 'Alle' || categories.includes(activeCategory) ? activeCategory : 'Alle';
  const filteredTreatments =
    validActiveCategory === 'Alle'
      ? demo.treatments
      : demo.treatments.filter((t) => t.category === validActiveCategory);

  const validSelectedCat = categories.includes(selectedTreatmentCat)
    ? selectedTreatmentCat
    : categories[0] || '';
  const selectedCategoryTreatments = demo.treatments.filter(
    (t) => t.category === validSelectedCat
  );

  // ===========================================================================
  // MAL 2: BARBERSHOP (Mørk, skarp maskulin profil #0b0c10, 0px hjørner, UPPERCASE)
  // ===========================================================================
  if (demo.slug === 'barbershop') {
    return (
      <div className="bg-[#0b0c10] text-zinc-100 font-sans overflow-hidden">
        {/* Toppstripe med åpningstid og drop-in */}
        <div style={{ backgroundColor: accent }} className="text-white">
          <div
            className={`${container} py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[0.16em]`}
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-white" />
              DROP-IN &amp; TIMEBESTILLING · {demo.location}
            </span>
            <span>{demo.openingHours[0]?.days}: {demo.openingHours[0]?.hours}</span>
          </div>
        </div>

        {/* Skarp navigasjon */}
        <header className="border-b border-white/15 bg-[#11131a]">
          <div className={`${container} h-[72px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <SalongBrandMark slug="barbershop" short={demo.salonShort} accent={accent} size={42} />
              <div className="min-w-0">
                <p className="font-black text-lg tracking-wider uppercase text-white leading-none truncate">
                  {demo.salonName}
                </p>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] mt-1 truncate">
                  {demo.address}
                </p>
              </div>
            </div>

            <nav
              aria-label="Salongmeny"
              className="hidden lg:flex items-center gap-7 text-xs font-black uppercase tracking-[0.16em] text-zinc-300"
            >
              <span className="text-white border-b-2 pb-0.5" style={{ borderColor: accent }}>
                MENY
              </span>
              <span>PRISTAVLE</span>
              <span>BARBERERE</span>
              <span>ÅPNINGSTIDER</span>
              <span
                className="inline-flex items-center px-5 py-2.5 text-xs font-black uppercase tracking-widest text-white"
                style={{ backgroundColor: accent }}
              >
                {demo.bookingLabel}
              </span>
            </nav>
          </div>
        </header>

        {/* Full-bleed mørk hero */}
        <section className="relative border-b border-white/15">
          <div className="relative min-h-[420px] sm:min-h-[490px] flex items-end">
            <img
              src={demo.heroImage}
              alt={demo.heroAlt}
              width={1200}
              height={675}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/70 to-[#0b0c10]/30" />

            <div className={`relative z-10 ${container} w-full py-12 sm:py-16`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 space-y-4">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-black uppercase tracking-[0.2em] text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <Scissors className="w-3.5 h-3.5" aria-hidden="true" />
                    {demo.badgeText}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.04] text-white">
                    {demo.heroTitle}
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
                    {demo.heroSubtitle}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <span
                      className="inline-flex items-center gap-2 min-h-[48px] px-6 text-xs font-black uppercase tracking-[0.16em] text-white"
                      style={{ backgroundColor: accent }}
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      {demo.bookingLabel}
                    </span>
                    <span className="inline-flex items-center gap-2 min-h-[48px] px-6 text-xs font-black uppercase tracking-[0.16em] border border-white/30 text-white bg-black/40">
                      SE PRISTAVLE
                    </span>
                  </div>
                </div>

                {/* Drop-in & nøkkeltall */}
                <div className="lg:col-span-4 bg-[#11131a]/95 border border-white/15 p-5 space-y-4">
                  <p
                    className="text-[11px] font-black uppercase tracking-[0.2em]"
                    style={{ color: accent }}
                  >
                    RASK INFO
                  </p>
                  <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-3">
                    {demo.stats.map((s) => (
                      <div key={s.label}>
                        <p className="text-lg font-black text-white leading-none">{s.value}</p>
                        <p className="text-[10px] uppercase tracking-wider text-zinc-400 mt-1">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Kobles direkte mot <strong>{demo.bookingSystems}</strong> – null ekstra administrasjon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pristavle + Atmosfærebilder */}
        <section className={`${container} py-12 sm:py-16 space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Pristavle */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-b border-white/15 pb-4 flex items-end justify-between gap-4">
                <div>
                  <p
                    className="text-[11px] font-black uppercase tracking-[0.2em]"
                    style={{ color: accent }}
                  >
                    BEHANDLINGSMENY
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
                    PRISTAVLE · KLIPP &amp; SKJEGG
                  </h2>
                </div>
                <span className="text-xs uppercase tracking-widest text-zinc-400">
                  INKL. VASK &amp; STYLING
                </span>
              </div>

              <div className="divide-y divide-white/10 border border-white/15 bg-[#11131a]">
                {demo.treatments.map((item) => (
                  <div
                    key={item.name}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 text-white"
                          style={{ backgroundColor: accent }}
                        >
                          {item.category}
                        </span>
                        <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-white">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="flex sm:flex-col items-baseline sm:items-end justify-between shrink-0 gap-1">
                      <span className="text-lg font-black text-white">{item.price}</span>
                      <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                        {item.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Høyre kolonne: Bilder + Åpningstider */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-3">
                {demo.galleryImages.slice(0, 3).map((img, i) => (
                  <div
                    key={img.src + i}
                    className={`relative overflow-hidden border border-white/15 ${
                      i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={675}
                      className="w-full h-full object-cover"
                    />
                    {img.caption && (
                      <span className="absolute bottom-2 left-2 bg-black/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                        {img.caption}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="border border-white/15 bg-[#11131a] p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">
                    ÅPNINGSTIDER &amp; DROP-IN
                  </h3>
                </div>
                <ul className="space-y-2 text-xs">
                  {demo.openingHours.map((oh) => (
                    <li
                      key={oh.days}
                      className="flex items-center justify-between border-b border-white/10 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-zinc-400 uppercase tracking-wider">{oh.days}</span>
                      <span className="font-bold text-white">{oh.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Teamet */}
          <div className="space-y-5 pt-4 border-t border-white/15">
            <div>
              <p
                className="text-[11px] font-black uppercase tracking-[0.2em]"
                style={{ color: accent }}
              >
                TEAMET I STOLENE
              </p>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white mt-1">
                VÅRE BARBERERE
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {demo.team.map((member) => (
                <div
                  key={member.name}
                  className="border border-white/15 bg-[#11131a] p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black uppercase tracking-wider text-white">
                      {member.name}
                    </h3>
                    <span
                      className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {member.role}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{member.specialty}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/15 bg-[#07080b] py-8">
          <div
            className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400`}
          >
            <div className="space-y-1">
              <p className="font-black uppercase tracking-widest text-white">{demo.salonName}</p>
              <p className="flex items-center gap-3">
                <span>{demo.address}</span>
                <span>·</span>
                <span>{demo.demoPhone}</span>
              </p>
            </div>
            <p className="uppercase tracking-wider">{demo.demoEmail}</p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 3: HUDPLEIEKLINIKK (Varm sand & hvit #f3efe9, rounded-3xl, 2-bilders
  // galleri, interaktiv behandlingsvelger, før/etter-veiledning og FAQ)
  // ===========================================================================
  if (demo.slug === 'hudpleieklinikk') {
    return (
      <div className="bg-[#f3efe9] text-[#292524] font-sans overflow-hidden">
        {/* Lys, rolig toppmeny */}
        <header className="bg-white/90 backdrop-blur-md border-b border-stone-200/80">
          <div className={`${container} h-[76px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <SalongBrandMark
                slug="hudpleieklinikk"
                short={demo.salonShort}
                accent={accent}
                size={42}
              />
              <div className="min-w-0">
                <p className="font-semibold text-lg tracking-tight text-stone-900 leading-none truncate">
                  {demo.salonName}
                </p>
                <p className="text-xs text-stone-500 mt-0.5 truncate">{demo.location}</p>
              </div>
            </div>

            <nav
              aria-label="Klinikkmeny"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-600"
            >
              <span className="text-stone-900 font-semibold">Behandlinger</span>
              <span>Før &amp; etter</span>
              <span>Terapeuter</span>
              <span>Ofte stilte spørsmål</span>
              <span
                className="inline-flex items-center px-5 py-2.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                {demo.bookingLabel}
              </span>
            </nav>
          </div>
        </header>

        {/* Myk 2-kolonners hero med stort avrundet bilde */}
        <section className={`${container} py-10 sm:py-14`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                style={{ backgroundColor: accentSoft, color: accent }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.badgeText}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.12] text-stone-900">
                {demo.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
                {demo.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full text-sm font-semibold text-white shadow-sm"
                  style={{ backgroundColor: accent }}
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {demo.bookingLabel}
                </span>
                <span className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full text-sm font-semibold bg-white border border-stone-300 text-stone-800">
                  Se behandlingsmeny
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-300/70 max-w-md">
                {demo.stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-xl font-bold text-stone-900">{s.value}</p>
                    <p className="text-xs text-stone-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2-bilders behandlingsgalleri */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {demo.galleryImages.slice(0, 2).map((img, i) => (
                <div
                  key={img.src + i}
                  className={`rounded-3xl overflow-hidden bg-white shadow-sm border border-stone-200/80 ${
                    i === 1 ? 'sm:mt-8' : ''
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={675}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {img.caption && (
                    <p className="px-4 py-3 text-xs font-medium text-stone-600">{img.caption}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interaktiv behandlingsvelger */}
        <section className="bg-white py-12 sm:py-16 border-y border-stone-200/80">
          <div className={`${container} space-y-8`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: accent }}
                >
                  Velg behandlingskategori
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
                  Behandlinger og priser
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isActive = cat === validSelectedCat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedTreatmentCat(cat)}
                      className="min-h-[40px] px-4 rounded-full text-xs font-semibold transition-colors border"
                      style={{
                        backgroundColor: isActive ? accent : '#f3efe9',
                        borderColor: isActive ? accent : '#e7e5e4',
                        color: isActive ? '#ffffff' : '#44403c',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedCategoryTreatments.map((t) => (
                <div
                  key={t.name}
                  className="rounded-3xl bg-[#f3efe9] p-6 flex flex-col justify-between gap-4 border border-stone-200/70"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold text-stone-900">{t.name}</h3>
                      <span
                        className="text-sm font-bold whitespace-nowrap px-3 py-1 rounded-full"
                        style={{ backgroundColor: accentSoft, color: accent }}
                      >
                        {t.price}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">{t.description}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-300/60">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      Varighet: {t.duration}
                    </span>
                    <span className="font-semibold" style={{ color: accent }}>
                      Book via {demo.bookingSystems.split(' · ')[0]} →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Før/etter-veiledning + 3. bilde + FAQ */}
        <section className={`${container} py-12 sm:py-16 space-y-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-sm">
              <img
                src={demo.galleryImages[2]?.src || demo.heroImage}
                alt={demo.galleryImages[2]?.alt || demo.heroAlt}
                width={1200}
                height={675}
                className="w-full h-full min-h-[240px] object-cover"
              />
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-stone-200/80 space-y-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
                <h2 className="text-xl font-semibold text-stone-900">
                  Før og etter behandlingen
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  demo.aftercareTips || [
                    {
                      title: 'Før timen',
                      text: 'Kom gjerne uten sminke til ansikts- og vippebehandling. Unngå sterke syrer 48 timer før peeling.',
                    },
                    {
                      title: 'Etter behandlingen',
                      text: 'Bruk solfaktor (SPF 30–50) og milde fuktighetsprodukter det første døgnet etter klinikkbehandling.',
                    },
                  ]
                ).map((tip) => (
                  <div key={tip.title} className="rounded-2xl bg-[#f3efe9] p-4 space-y-1.5">
                    <h3 className="text-sm font-semibold text-stone-900">{tip.title}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {demo.faq && demo.faq.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
                <h2 className="text-xl font-semibold text-stone-900">Ofte stilte spørsmål</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {demo.faq.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-3xl bg-white p-5 border border-stone-200/80 space-y-2"
                  >
                    <h3 className="text-sm font-semibold text-stone-900">{item.q}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-stone-200 py-8">
          <div
            className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500`}
          >
            <div>
              <p className="font-semibold text-stone-900 text-sm">{demo.salonName}</p>
              <p>{demo.address} · {demo.demoPhone}</p>
            </div>
            <p>{demo.demoEmail}</p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 4: SPA & VELVÆRE (Varm kremhvit Bento-mosaikk med fargeblokker
  // Gavekort + Book time, 3-bilders atmosfære-kollasj, pakker og åpningstider)
  // ===========================================================================
  if (demo.slug === 'spa-velvare') {
    return (
      <div className="bg-[#fbf8f2] text-stone-900 font-sans overflow-hidden">
        {/* Toppbar */}
        <header className="border-b border-stone-200/90 bg-[#fbf8f2]">
          <div className={`${container} h-[74px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <SalongBrandMark slug="spa-velvare" short={demo.salonShort} accent={accent} size={40} />
              <div className="min-w-0">
                <p className="font-bold text-lg tracking-tight text-stone-900 leading-none truncate">
                  {demo.salonName}
                </p>
                <p className="text-xs text-stone-500 mt-0.5 truncate">{demo.location}</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-bold border"
                style={{ borderColor: accent, color: accent, backgroundColor: accentSoft }}
              >
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                Kjøp gavekort
              </span>
              <span
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.bookingLabel}
              </span>
            </div>
          </div>
        </header>

        {/* Bento-mosaikk hero + 3-bilders atmosfære-kollasj */}
        <section className={`${container} py-8 sm:py-12 space-y-6`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Hovedkort */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: accentSoft, color: accent }}
                >
                  <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                  {demo.badgeText}
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-stone-900">
                  {demo.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {demo.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {demo.bookingLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl text-xs font-bold bg-stone-100 text-stone-800">
                  Se velværepakker
                </span>
              </div>
            </div>

            {/* Høyre Bento-blokker: Book time + Gavekort */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div
                className="rounded-2xl p-6 text-white flex flex-col justify-between gap-4"
                style={{ backgroundColor: accent }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-85">
                    Digitalt gavekort
                  </span>
                  <Gift className="w-5 h-5 opacity-90" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold leading-snug">
                    Gi bort en pause i hverdagen
                  </h2>
                  <p className="text-xs opacity-90 mt-1 leading-relaxed">
                    Velg beløp eller behandling – leveres på e-post eller SMS på ett minutt.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4">
                  Bestill gavekort (gyldig 12 mnd)
                </span>
              </div>

              <div
                className="rounded-2xl p-6 border flex flex-col justify-between gap-3"
                style={{ backgroundColor: accentSoft, borderColor: 'rgba(0,0,0,0.08)' }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: accent }}
                  >
                    Ledige timer
                  </span>
                  <Clock className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-stone-900">
                  Kveldåpent hver torsdag til kl. 20:00
                </p>
                <p className="text-xs text-stone-700">
                  Bestill direkte via {demo.bookingSystems}.
                </p>
              </div>
            </div>
          </div>

          {/* 3-bilders atmosfære-kollasj */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demo.galleryImages.slice(0, 3).map((img, i) => (
              <div
                key={img.src + i}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stone-200 bg-white"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
                {img.caption && (
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/92 text-[11px] font-bold text-stone-900 shadow-sm">
                    {img.caption}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Populære pakker + Meny & Åpningstider */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-6 sm:p-7 space-y-5">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: accent }}
                >
                  Mest bestilt
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-stone-900 mt-1">
                  Populære velværepakker
                </h2>
              </div>

              <div className="space-y-3">
                {demo.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="rounded-xl bg-[#fbf8f2] border border-stone-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-stone-900">{pkg.name}</h3>
                      <p className="text-xs text-stone-600">{pkg.includes}</p>
                    </div>
                    <div className="flex sm:flex-col items-baseline sm:items-end justify-between shrink-0 gap-1">
                      <span className="text-lg font-black" style={{ color: accent }}>
                        {pkg.price}
                      </span>
                      <span className="text-xs text-stone-500">{pkg.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4">
                <h3 className="text-base font-bold text-stone-900">Utvalgte enkeltbehandlinger</h3>
                <ul className="divide-y divide-stone-100 text-sm">
                  {demo.treatments.slice(0, 4).map((t) => (
                    <li key={t.name} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-stone-900 truncate">{t.name}</p>
                        <p className="text-xs text-stone-500">{t.duration}</p>
                      </div>
                      <span className="font-bold text-stone-900 shrink-0">{t.price}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-3">
                <h3 className="text-base font-bold text-stone-900">Åpningstider &amp; besøk</h3>
                <ul className="space-y-1.5 text-xs">
                  {demo.openingHours.map((oh) => (
                    <li key={oh.days} className="flex justify-between text-stone-600">
                      <span>{oh.days}</span>
                      <span className="font-semibold text-stone-900">{oh.hours}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-stone-500 pt-2 border-t border-stone-100 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
                  {demo.address}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200 bg-white py-7 mt-4">
          <div
            className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-500`}
          >
            <p className="font-bold text-stone-900">{demo.salonName} · {demo.location}</p>
            <p>{demo.demoPhone} · {demo.demoEmail}</p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 1: EDITORIAL FRISØRSALONG (Georgia serif, lys minimalistisk luksus,
  // bildekort for behandlinger, interaktiv prisliste, Timma/Fixit-knapp)
  // ===========================================================================
  return (
    <div className="bg-[#faf8f5] text-stone-900 overflow-hidden">
      {/* Editorial toppheader */}
      <header className="bg-white border-b border-stone-200">
        <div className={`${container} h-[78px] flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-3 min-w-0">
            <SalongBrandMark
              slug="frisorsalong"
              short={demo.salonShort}
              accent={accent}
              size={42}
            />
            <div className="min-w-0">
              <p
                className="text-xl font-bold tracking-tight text-stone-900 leading-none truncate"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {demo.salonName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mt-1 truncate">
                {demo.location}
              </p>
            </div>
          </div>

          <nav
            aria-label="Frisørmeny"
            className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em] text-stone-600"
          >
            <span className="text-stone-900">Behandlinger</span>
            <span>Prisliste</span>
            <span>Frisører</span>
            <span>Kontakt</span>
            <span
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: accent }}
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              {demo.bookingLabel}
            </span>
          </nav>
        </div>
      </header>

      {/* Editorial full-bleed split hero */}
      <section className="bg-white border-b border-stone-200">
        <div className={`${container} py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}>
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              {demo.badgeText}
            </p>
            <h1
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-stone-900"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {demo.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {demo.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <span
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-sm text-xs font-bold uppercase tracking-wider text-white"
                style={{ backgroundColor: accent }}
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                {demo.bookingLabel}
              </span>
              <span className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm text-xs font-bold uppercase tracking-wider border border-stone-300 text-stone-800">
                Se priser
              </span>
            </div>

            <p className="text-xs text-stone-500 pt-1">
              Direkte kobling mot {demo.bookingSystems}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-stone-200 shadow-sm">
              <img
                src={demo.heroImage}
                alt={demo.heroAlt}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bildekort for behandlinger (4 bilder) */}
      <section className={`${container} py-12 sm:py-16 space-y-8`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              Våre spesialiteter
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mt-1"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Klipp, farge, kur og styling
            </h2>
          </div>
          <p className="text-xs text-stone-500 max-w-sm">
            Hver behandling inkluderer personlig konsultasjon, vask og skreddersydde produktråd.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {demo.galleryImages.slice(0, 4).map((img, i) => (
            <div
              key={img.src + i}
              className="bg-white border border-stone-200 rounded-sm overflow-hidden group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <span
                  className="text-sm font-bold text-stone-900"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {img.caption || 'Salongbehandling'}
                </span>
                <ArrowRight className="w-4 h-4 text-stone-400" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interaktiv behandlings- og prisliste */}
      <section className="bg-white border-y border-stone-200 py-12 sm:py-16">
        <div className={`${container} space-y-8`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: accent }}
              >
                Oppdatert prisliste
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mt-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Behandlinger &amp; priser
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Alle', ...categories].map((cat) => {
                const active = validActiveCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className="min-h-[38px] px-4 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors"
                    style={{
                      backgroundColor: active ? accent : '#faf8f5',
                      borderColor: active ? accent : '#e7e5e4',
                      color: active ? '#ffffff' : '#44403c',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
            {filteredTreatments.map((t) => (
              <div
                key={t.name}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-sm"
                      style={{ backgroundColor: accentSoft, color: accent }}
                    >
                      {t.category}
                    </span>
                    <h3
                      className="text-base font-bold text-stone-900"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {t.name}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600">{t.description}</p>
                </div>

                <div className="flex sm:flex-col items-baseline sm:items-end justify-between shrink-0 gap-1">
                  <span className="text-lg font-bold text-stone-900">{t.price}</span>
                  <span className="text-xs text-stone-500">{t.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & åpningstider */}
      <section className={`${container} py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8`}>
        <div className="lg:col-span-7 space-y-5">
          <h2
            className="text-2xl font-bold text-stone-900"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Møt frisørene våre
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {demo.team.map((m) => (
              <div
                key={m.name}
                className="bg-white border border-stone-200 rounded-sm p-5 space-y-2"
              >
                <UserCheck className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
                <h3
                  className="text-base font-bold text-stone-900"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {m.name}
                </h3>
                <p className="text-xs font-semibold" style={{ color: accent }}>
                  {m.role}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">{m.specialty}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-sm p-6 space-y-4">
          <h2
            className="text-xl font-bold text-stone-900"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Åpningstider &amp; kontakt
          </h2>
          <ul className="space-y-2 text-xs">
            {demo.openingHours.map((oh) => (
              <li
                key={oh.days}
                className="flex justify-between border-b border-stone-100 pb-2 last:border-0"
              >
                <span className="text-stone-600">{oh.days}</span>
                <span className="font-semibold text-stone-900">{oh.hours}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 border-t border-stone-200 space-y-1.5 text-xs text-stone-600">
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              {demo.address}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              {demo.demoPhone}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              {demo.demoEmail}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-8">
        <div
          className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs`}
        >
          <p className="font-semibold text-white" style={{ fontFamily: 'Georgia, serif' }}>
            {demo.salonName} · {demo.location}
          </p>
          <p className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            Klar for Timma, Fixit, Fresha og Ledigtime
          </p>
        </div>
      </footer>
    </div>
  );
}
