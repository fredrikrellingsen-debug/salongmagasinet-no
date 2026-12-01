import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/config/site';
import { SALONG_TEMPLATES, getSalongTemplateBySlug } from '@/data/salongMaler';
import FullscreenSalongDemoClient from '@/components/salong/FullscreenSalongDemoClient';

export function generateStaticParams() {
  return SALONG_TEMPLATES.map((tpl) => ({ slug: tpl.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getSalongTemplateBySlug(slug);
  if (!demo) {
    return { title: 'Demo ikke funnet' };
  }

  return {
    title: `Demo: ${demo.templateName} – Nettside for salong`,
    description: `${demo.summary} Se live-demo av ${demo.templateName} fra ${SITE_CONFIG.siteName}.`,
    alternates: {
      canonical: `https://${SITE_CONFIG.displayDomain}/salong/demo/${demo.slug}`,
    },
  };
}

export default async function SalongDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getSalongTemplateBySlug(slug);

  if (!demo) {
    notFound();
  }

  return <FullscreenSalongDemoClient demo={demo} />;
}
