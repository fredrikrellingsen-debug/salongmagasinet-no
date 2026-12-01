'use server';

import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';

export interface SalongInquiryResult {
  success?: boolean;
  error?: string;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, number[]>();

const VALID_TEMPLATES = new Set([
  'frisorsalong',
  'barbershop',
  'hudpleieklinikk',
  'spa-velvare',
  'usikker',
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitStore.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(key, timestamps);

  if (rateLimitStore.size > 1000) {
    for (const [k, list] of rateLimitStore.entries()) {
      const valid = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (valid.length === 0) rateLimitStore.delete(k);
      else rateLimitStore.set(k, valid);
    }
  }

  return false;
}

async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return hdrs.get('x-real-ip')?.trim() || 'unknown';
}

export async function submitSalongInquiryAction(
  _prevState: SalongInquiryResult | null,
  formData: FormData
): Promise<SalongInquiryResult> {
  // Honeypot mot automatiserte bots
  const hp = String(formData.get('website_hp') || '').trim();
  if (hp.length > 0) {
    return { success: true };
  }

  const salonName = String(formData.get('salonName') || '').trim();
  const contactName = String(formData.get('contactName') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const phone = String(formData.get('phone') || '').trim();
  const templateRaw = String(formData.get('template') || 'usikker').trim().toLowerCase();
  const bookingSystem = String(formData.get('bookingSystem') || '').trim();
  const existingDomain = String(formData.get('existingDomain') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (salonName.length < 2 || salonName.length > 120) {
    return { error: 'Vennligst oppgi navnet på salongen eller klinikken.' };
  }
  if (contactName.length < 2 || contactName.length > 120) {
    return { error: 'Vennligst oppgi navn på kontaktperson (minimum 2 tegn).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return { error: 'Vennligst oppgi en gyldig e-postadresse.' };
  }
  if (phone.length > 40) {
    return { error: 'Telefonnummeret er for langt.' };
  }
  if (bookingSystem.length > 80) {
    return { error: 'Navn på bookingsystem er for langt.' };
  }
  if (existingDomain.length > 120) {
    return { error: 'Domenenavnet er for langt.' };
  }
  if (message.length > 2000) {
    return { error: 'Meldingen kan maks være 2000 tegn.' };
  }

  const template = VALID_TEMPLATES.has(templateRaw) ? templateRaw : 'usikker';

  const clientIp = await getClientIp();
  if (isRateLimited(`salong-ip:${clientIp}`) || isRateLimited(`salong-email:${email}`)) {
    return {
      error: 'For mange henvendelser på kort tid. Vennligst vent noen minutter før du prøver igjen.',
    };
  }

  const structuredMessage = [
    `[Salongmagasinet – Bestilling/forespørsel om nettside]`,
    `Salong: ${salonName}`,
    `Ønsket mal: ${template}`,
    bookingSystem ? `Bookingsystem: ${bookingSystem}` : `Bookingsystem: Ikke oppgitt`,
    existingDomain ? `Eksisterende domene: ${existingDomain}` : `Eksisterende domene: Ikke oppgitt`,
    message ? `Kommentar: ${message}` : `Kommentar: (ingen ekstra melding)`,
  ].join('\n');

  try {
    const systemEmail = 'salong@salongmagasinet.no';
    const customer = await prisma.customer.upsert({
      where: { email: systemEmail },
      update: {},
      create: {
        companyName: 'Salongmagasinet – Nettsider for salonger',
        description: 'Systemmottaker for henvendelser fra salongmagasinet.no/salong',
        tags: ['salong', 'frisor', 'hudpleie', 'hjemmeside'],
        subscriptionTier: 'pro',
        email: systemEmail,
        websiteUrl: `https://${SITE_CONFIG.displayDomain}/salong`,
      },
      select: { id: true },
    });

    await prisma.lead.create({
      data: {
        name: `${contactName} (${salonName})`.slice(0, 120),
        email,
        phone: phone || null,
        message: structuredMessage,
        customerId: customer.id,
        sourceUrl: `https://${SITE_CONFIG.displayDomain}/salong`,
      },
    });

    return { success: true };
  } catch (err) {
    console.error('Feil ved lagring av salonghenvendelse:', err);
    return {
      error: `Kunne ikke sende skjemaet akkurat nå. Send oss gjerne en e-post direkte på ${SITE_CONFIG.editorialEmail}.`,
    };
  }
}
