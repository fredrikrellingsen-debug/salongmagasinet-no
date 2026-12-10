'use client';

import { SAMTYKKE_HENDELSE, SAMTYKKE_NOKKEL } from '@/components/Samtykke';

/**
 * «Informasjonskapsler»-lenken i bunnteksten. Å ta tilbake et samtykke skal
 * være like enkelt som å gi det, så lenken sletter valget og åpner banneret
 * på nytt. Selve banneret lytter på hendelsen — se Samtykke.tsx.
 */
export default function SamtykkeLenke() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          window.localStorage.removeItem(SAMTYKKE_NOKKEL);
        } catch {
          // Uten localStorage kan vi ikke huske valget; banneret åpnes likevel.
        }
        window.dispatchEvent(new Event(SAMTYKKE_HENDELSE));
      }}
      className="hover:underline min-h-[44px] inline-flex items-center text-left"
      style={{ color: 'inherit', background: 'none', border: 'none', padding: 0 }}
    >
      Informasjonskapsler
    </button>
  );
}
