import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Coins,
  Globe,
  LayoutGrid,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import SalongDemoShowcase from '@/components/salong/SalongDemoShowcase';
import SalongOrderForm from '@/components/salong/SalongOrderForm';

export const metadata: Metadata = {
  title: 'Nettside for frisør, hudpleie og velværesalong – 2 900 kr + 490 kr/mnd eks. mva',
  description:
    'Profesjonell, lynrask nettside for frisørsalonger, hudpleieklinikker, barbershops, negle- og velværesalonger. Velg blant 4 gjennomarbeidede maler med direkte kobling mot Timma, Fixit, Fresha og Ledigtime. 2 900 kr i etablering og 490 kr/mnd eks. mva.',
  alternates: {
    canonical: `https://${SITE_CONFIG.displayDomain}/salong`,
  },
  openGraph: {
    title: 'Nettside for frisør, hudpleie og velværesalong | Salongmagasinet',
    description:
      'Velg mellom 4 ferdige maler tilpasset salongens profil, farger og bookingsystem. 2 900 kr i etablering og 490 kr/mnd eks. mva.',
    url: `https://${SITE_CONFIG.displayDomain}/salong`,
    type: 'website',
    locale: 'nb_NO',
    images: [
      {
        url: '/images/salong/frisor-interior.webp',
        width: 1200,
        height: 675,
        alt: 'Profesjonell nettside for norske frisør- og hudpleiesalonger',
      },
    ],
  },
};

const WHY_POINTS = [
  {
    icon: Search,
    title: 'Flere Google-bookinger fra kunder i nærområdet',
    description:
      'Når nye kunder søker på «frisør i nærheten», «balayage» eller «hudpleie» på Google, havner salonger med en rask, ryddig egen nettside øverst. Instagram alene fanger sjelden dem som søker aktivt etter en ledig time.',
  },
  {
    icon: ListChecks,
    title: 'Tydelig prisliste og behandlingsoversikt på mobil',
    description:
      'Over 80 % av salongkundene sjekker priser og behandlinger på telefonen. En ryddig, filtrerbar meny med varigheter og tydelige beskrivelser gjør at kunden tør å bestille – uten å måtte ringe først.',
  },
  {
    icon: CalendarCheck,
    title: 'Kobles rett mot Timma, Fixit, Fresha og Ledigtime',
    description:
      'Du trenger ikke bytte bookingsystemet som allerede fungerer i salongen. Vi kobler alle «Bestill time»- og gavekortknapper direkte mot din eksisterende bookinglenke.',
  },
  {
    icon: Star,
    title: 'Profesjonelt førsteinntrykk som forsvarer gode priser',
    description:
      'En utdatert nettside – eller ingen nettside i det hele tatt – svekker tilliten før kunden i det hele tatt har satt seg i stolen. Et gjennomført uttrykk gjør det naturlig å ta godt betalt for godt håndverk.',
  },
];

const INCLUDED_ITEMS = [
  'Valg mellom 4 gjennomarbeidede maler for frisør, barber, hudpleie og spa',
  'Tilpasset med salongens egen logo, farger, bilder og behandlingsmeny',
  'Direkte kobling mot Timma, Fixit, Fresha, Ledigtime eller annet bookingsystem',
  'Mobiltilpasset design som laster raskt på telefon og PC',
  'Tydelig visning av priser, åpningstider, team, kart og gavekort',
  'Sikker drift, SSL-sertifikat (https) og løpende teknisk vedlikehold',
  'Søkemotoroptimalisert oppsett (lokal Google-synlighet) og ryddig personvern',
  'Ingen bindingstid – enkel fakturering til salongen',
];

const FAQ_ITEMS = [
  {
    q: 'Hva koster det totalt, og er det noen skjulte kostnader?',
    a: 'Prisen er 2 900 kr i engangsetablering og 490 kr per måned eks. mva. Det dekker komplett oppsett av valgt mal med salongens farger, logo, prisliste og bilder, samt løpende drift, sikkerhet og SSL. Det er ingen bindingstid.',
  },
  {
    q: 'Fungerer nettsiden med Timma, Fixit, Fresha eller Ledigtime?',
    a: 'Ja. Alle «Bestill time»-knapper og gavekortlenker peker rett til ditt eksisterende bookingsystem, slik at alle bestillinger lander i kalenderen du allerede bruker i hverdagen.',
  },
  {
    q: 'Kan vi bruke vårt eksisterende domene (f.eks. salongnavn.no)?',
    a: 'Ja. Vi hjelper deg å peke ditt eksisterende domene mot den nye nettsiden uten at e-posten din blir berørt. Har du ikke domene ennå, hjelper vi deg med å registrere et.',
  },
  {
    q: 'Hvor raskt kan den nye nettsiden være klar?',
    a: 'Fordi vi bygger på fire utprøvde maler, setter vi opp et ferdig utkast på få virkedager så snart vi har mottatt logo, prisliste, åpningstider og bilder.',
  },
  {
    q: 'Hva hvis jeg trenger å oppdatere priser eller åpningstider senere?',
    a: 'Du sender bare en kort e-post med nye priser, sommeråpningstider eller ny ansatt, så oppdaterer vi raskt for deg som en del av avtalen – uten at du må bruke kveldene på å krangle med et nettsted-verktøy.',
  },
];

export default function SalongSalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Nettside for frisør, hudpleie og velværesalong',
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.siteName,
          url: `https://${SITE_CONFIG.displayDomain}`,
        },
        areaServed: 'NO',
        description:
          'Ferdig oppsatt og driftet nettside for norske frisørsalonger, hudpleieklinikker, barbershops og velværesalonger basert på 4 valgfrie maler.',
        offers: [
          {
            '@type': 'Offer',
            name: 'Etablering og oppsett',
            price: '2900',
            priceCurrency: 'NOK',
          },
          {
            '@type': 'Offer',
            name: 'Månedlig drift og vedlikehold',
            price: '490',
            priceCurrency: 'NOK',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Tilbake-lenke */}
      <div
        className="flex items-center justify-between border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider min-h-[44px] hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Tilbake til {SITE_CONFIG.siteName}
        </Link>
        <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
          {SITE_CONFIG.displayDomain}/salong
        </span>
      </div>

      {/* 1. HERO */}
      <section
        className="rounded-2xl overflow-hidden border shadow-sm"
        style={{
          backgroundColor: 'var(--header-bg)',
          color: 'var(--header-ink)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Nettsider for frisør, hudpleie &amp; velvære
            </span>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              En salongnettside som fyller kalenderen – og betaler seg selv på én kunde
            </h1>

            <p className="text-sm sm:text-base text-pink-100/90 leading-relaxed max-w-2xl">
              Gi salongen en moderne, mobilvennlig nettside med tydelig prisliste og direkte
              bookingknapp mot Timma, Fixit, Fresha eller Ledigtime. Velg blant fire ferdige maler –
              vi tilpasser alt for deg på få virkedager.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#demoer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Se de 4 demoene
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#bestill"
                className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-sm font-bold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                Be om forslag til din salong
              </a>
            </div>
          </div>

          {/* Priskort rett i hero */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white text-zinc-900 p-6 sm:p-7 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-zinc-200 pb-4">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  Fast og forutsigbar salongpris
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight">2 900 kr</span>
                  <span className="text-xs font-semibold text-zinc-500">
                    engangsetablering eks. mva
                  </span>
                </div>
                <p className="text-sm font-bold text-zinc-800">
                  + 490 kr/mnd{' '}
                  <span className="font-normal text-zinc-500">
                    eks. mva for drift og vedlikehold
                  </span>
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-zinc-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Velg blant 4 ferdige maler – tilpasset din logo, stil og prisliste</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Direkte kobling til Timma, Fixit, Fresha eller Ledigtime</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Ingen bindingstid · Klar på få virkedager</span>
                </li>
              </ul>

              <div
                className="rounded-lg p-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: 'var(--accent-soft)', color: '#831843' }}
              >
                <strong>Enkelt regnestykke:</strong> Én eneste ny fast kunde i måneden (f.eks.
                klipp &amp; farge til 1 500–2 500 kr) dekker månedsavgiften på 490 kr flere ganger
                over.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HVORFOR SALONGER TRENGER EGEN NETTSIDE */}
      <section aria-labelledby="hvorfor-salongside" className="space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Hvorfor egen nettside?
          </p>
          <h2
            id="hvorfor-salongside"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Fire grunner til at salongen trenger mer enn bare en Instagram-profil
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Sosiale medier er supert for inspirasjon, men når noen faktisk skal bestille time i
            nærområdet, går de til Google for å finne priser, åpningstider og en trygg bookinglenke.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-xl border p-6 space-y-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
                >
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LØNNSOMHETSREGNESTYKKET */}
      <section
        aria-labelledby="lonnsomhet-regnestykke"
        className="rounded-2xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="lg:col-span-7 space-y-3">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Coins className="w-4 h-4" aria-hidden="true" />
            Lønnsomhetsregnestykke for salonger
          </div>
          <h2
            id="lonnsomhet-regnestykke"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Én ny kunde i måneden dekker nettsiden flere ganger over
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            En klipp og farge, ansiktsbehandling eller velværepakke koster typisk mellom 1 500 og
            2 500 kr – og fornøyde salongkunder kommer ofte tilbake hver 6.–8. uke hele året.
            Månedsprisen på 490 kr eks. mva er tjent inn allerede på den aller første ekstra
            bookingen.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
              Månedlig drift &amp; vedlikehold
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              490 kr
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              eks. mva per måned (ingen binding)
            </p>
          </div>
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              1 ny kunde (klipp &amp; farge)
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              1 500–2 500 kr
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              3–5× månedsprisen på én time
            </p>
          </div>
        </div>
      </section>

      {/* 4. DE 4 DEMOENE MED LIVE-TILPASNING */}
      <section id="demoer" aria-labelledby="fire-salongdemoer" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            4 ferdige maler – prøv med ditt eget salongnavn
          </div>
          <h2
            id="fire-salongdemoer"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Velg uttrykket som passer din salong
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Skriv inn salongnavnet ditt under, velg salongtype og farge, og se hvordan alle fire
            malene umiddelbart tilpasser seg – både her på siden og i fullskjerm.
          </p>
        </div>

        <SalongDemoShowcase />
      </section>

      {/* 5. DETTE ER INKLUDERT + 3 ENKLE STEG */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Alt inkludert i pakken
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              Dette får du for 2 900 kr + 490 kr/mnd
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            {INCLUDED_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--ink)' }}>
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="lg:col-span-5 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Slik kommer du i gang
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              På nett i 3 enkle steg
            </h2>
          </div>

          <ol className="space-y-4">
            {[
              {
                step: '01',
                title: 'Velg en av de 4 malene',
                desc: 'Send inn salongnavn, ønsket mal og hvilket bookingsystem du bruker i skjemaet under.',
              },
              {
                step: '02',
                title: 'Vi setter opp et ferdig utkast',
                desc: 'Innen få virkedager får du en forhåndsvisningslenke med salongens farger, prisliste og bilder.',
              },
              {
                step: '03',
                title: 'Godkjenn og gå live på eget domene',
                desc: 'Når du er fornøyd, kobler vi siden til salongens domene med SSL, Google-oppsett og sikker drift.',
              },
            ].map((s) => (
              <li key={s.step} className="flex items-start gap-3.5">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {s.step}
                </span>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. OFTE STILTE SPØRSMÅL */}
      <section aria-labelledby="faq-salong" className="space-y-6">
        <div className="space-y-1.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Spørsmål og svar
          </p>
          <h2
            id="faq-salong"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Ofte stilte spørsmål fra salongdrivere
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border p-5 space-y-2"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                {item.q}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BESTILLINGS- / FORESPØRSELSSKJEMA */}
      <section
        id="bestill"
        aria-labelledby="bestill-heading"
        className="scroll-mt-24 rounded-2xl border p-6 sm:p-10 space-y-6"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-2xl space-y-2">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            Kom i gang uten forpliktelser
          </div>
          <h2
            id="bestill-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Be om uforpliktende forslag til din salong
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Fyll ut skjemaet under, så tar vi kontakt innen 1 virkedag. Du binder deg ikke til noe
            før du har sett og godkjent forslaget til salongen din.
          </p>
        </div>

        <div className="max-w-3xl">
          <SalongOrderForm />
        </div>

        <div
          className="pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            Levert av AIChat Norge AS · Org.nr 933 851 222
          </span>
          <span>2 900 kr etablering + 490 kr/mnd eks. mva · Ingen bindingstid</span>
        </div>
      </section>
    </div>
  );
}
