import type { Metadata } from 'next';
import { copy, type Locale } from '@/lib/copy';
import { notFound } from 'next/navigation';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://angels-of-good.vercel.app').replace(
  /\/+$/,
  ''
);

const ogLocaleMap: Record<Locale, string> = {
  'pt-BR': 'pt_BR',
  en: 'en_US',
  es: 'es_ES',
};

export function generateStaticParams() {
  return Object.keys(copy).map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale as Locale];
  if (!t) return {};

  const title = `${t.year} | Anjos do Bem`;
  const description = t.intro;
  const pageUrl = `${siteUrl}/${locale}`;
  const isPt = locale === 'pt-BR';
  const imagePath = isPt ? '/images/og-logo-pt.jpg' : '/images/og-logo-en.jpg';
  const imageUrl = `${siteUrl}${imagePath}`;
  const imageAlt = isPt ? 'Logo Anjos do Bem' : 'Angels of Good logo';

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        en: `${siteUrl}/en`,
        'pt-BR': `${siteUrl}/pt-BR`,
        es: `${siteUrl}/es`,
      },
    },
    openGraph: {
      type: 'website',
      locale: ogLocaleMap[locale as Locale],
      url: pageUrl,
      siteName: 'Anjos do Bem',
      title,
      description,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 800,
          height: 800,
          type: 'image/jpeg',
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(locale in copy)) notFound();
  return <div lang={locale}>{children}</div>;
}
