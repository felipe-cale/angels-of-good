import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://angels-of-good.vercel.app').replace(
  /\/+$/,
  ''
);

export const viewport: Viewport = {
  themeColor: '#0b3b38',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale?: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale || 'en'}>
      <body>{children}</body>
    </html>
  );
}
