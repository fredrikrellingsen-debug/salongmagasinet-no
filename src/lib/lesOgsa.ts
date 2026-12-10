/**
 * «Les også» inne i artikkelteksten.
 *
 * Fredrik bestilte 10.12.2026 tydelige interne artikkellenker «inne i og under
 * artikler» for å øke lesetiden. Den under artikkelen finnes fra før (seksjonen
 * med tre kort); denne legger en kompakt boks inn i selve teksten, etter andre
 * avsnitt, der leseren fortsatt er i teksten.
 *
 * Markupen bygges her og settes inn i den allerede vaskede artikkel-HTML-en.
 * Titler og stier escapes, så ingenting fra innholdet kan bryte ut av boksen.
 */

export interface LesOgsaLenke {
  sti: string;
  tittel: string;
}

function escapeHtml(tekst: string): string {
  return tekst
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const BOKS_STIL =
  'margin:1.75rem 0;padding:0.9rem 1.1rem;border-left:3px solid var(--accent);' +
  'background:var(--accent-soft);border-radius:0.5rem';
const TITTEL_STIL =
  'margin:0 0 0.35rem;font-size:0.72rem;font-weight:800;letter-spacing:0.08em;' +
  'text-transform:uppercase;color:var(--accent)';
const LISTE_STIL = 'margin:0;padding-left:1.1rem;list-style:disc';
const LENKE_STIL = 'font-weight:600;text-decoration:underline;text-underline-offset:2px';

/**
 * Setter inn «Les også»-boksen etter andre avsnitt (eller første, hvis saken er
 * kort). Returnerer teksten uendret når det ikke finnes noe avsnitt å sette den
 * etter, eller når saken alt har en slik boks.
 */
export function settInnLesOgsa(html: string, lenker: LesOgsaLenke[]): string {
  const unike = lenker.filter(
    (lenke, indeks, alle) =>
      lenke.sti && lenke.tittel && alle.findIndex((l) => l.sti === lenke.sti) === indeks
  );
  if (!html || unike.length === 0) return html;

  // Ikke legg inn to bokser hvis artikkelen alt har en.
  if (/class\s*=\s*"[^"]*les-ogsa/i.test(html) || html.includes('data-les-ogsa')) {
    return html;
  }

  const punkter = unike
    .map(
      (lenke) =>
        `<li style="margin:0.15rem 0"><a href="${escapeHtml(lenke.sti)}" style="${LENKE_STIL}">${escapeHtml(
          lenke.tittel
        )}</a></li>`
    )
    .join('');

  const boks =
    `<aside data-les-ogsa="1" style="${BOKS_STIL}">` +
    `<p style="${TITTEL_STIL}">Les også</p>` +
    `<ul style="${LISTE_STIL}">${punkter}</ul>` +
    `</aside>`;

  const avsnitt = [...html.matchAll(/<\/p>/gi)];
  if (avsnitt.length === 0) return html;

  const maal = avsnitt[Math.min(1, avsnitt.length - 1)];
  const innsettingsPunkt = (maal.index ?? 0) + maal[0].length;

  return html.slice(0, innsettingsPunkt) + boks + html.slice(innsettingsPunkt);
}
