import { SITE_CONFIG } from '@/config/site';
import { SceneStage } from '@/components/3d/SceneStage';

/**
 * Magasinbandet: sidens nye øverste flate.
 *
 * Poenget er det samme som referansene gjør: ett objekt som henger i lufta, stor
 * typografi ved siden av, og magasinets egen farge. Før dette bandet startet
 * forsiden rett på nyeste artikkel — magasinet presenterte seg aldri. Nå gjør
 * det det, med egen tagline, kategori og to veier videre.
 *
 * Innholdet er hentet fra `SITE_CONFIG`, ikke skrevet på nytt: samme tagline,
 * samme kategorier, samme aksentfarge som resten av siden.
 */
export function MagasinBand() {
  const aksent = SITE_CONFIG.theme.accent;
  const kategori = SITE_CONFIG.categories.slice(0, 3);

  return (
    <section
      aria-label={`Om ${SITE_CONFIG.siteName}`}
      className="relative overflow-hidden rounded-2xl border"
      style={{
        borderColor: 'var(--border)',
        background: `linear-gradient(135deg, ${SITE_CONFIG.theme.surface} 0%, ${SITE_CONFIG.theme.bg} 55%, ${SITE_CONFIG.theme.accentSoft} 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ backgroundColor: SITE_CONFIG.theme.accentSoft }}
      />

      <div className="relative grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: aksent }}>
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-[10px] font-black text-white"
              style={{ backgroundColor: aksent }}
            >
              {SITE_CONFIG.shortMark}
            </span>
            {SITE_CONFIG.displayDomain}
          </p>

          <h2
            className="mt-3 text-2xl font-bold leading-tight sm:text-3xl"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            {SITE_CONFIG.tagline}
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {SITE_CONFIG.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {kategori.map((navn) => (
              <li key={navn}>
                <a
                  href={`/?kategori=${encodeURIComponent(navn)}`}
                  className="inline-flex min-h-[36px] items-center rounded-full border px-3 text-xs font-semibold transition-colors hover:opacity-80"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  {navn}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="/annonsering"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-sm font-bold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: aksent }}
            >
              Annonser i {SITE_CONFIG.siteName}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.tipsEmail}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 text-sm font-bold transition-colors hover:opacity-80"
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              Tips redaksjonen
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SceneStage
            className="aspect-[16/10] w-full rounded-xl"
            beskrivelse={`Et trykt ark med ${SITE_CONFIG.siteName}s bilde henger i lufta, med et bånd i magasinets farge som snor seg rundt og papirstøv som driver.`}
          />
        </div>
      </div>
    </section>
  );
}
