import { Barlow, Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { Grain } from '@/components/ui/grain';
import { company } from '@/lib/content';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const barlow = Barlow({
  variable: '--font-barlow',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const siteUrl = 'https://atfbouwenrenovatie.nl';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ATF Bouw & Renovatie — Kwaliteit in elk detail',
    template: '%s | ATF Bouw & Renovatie',
  },
  description:
    'ATF Bouw & Renovatie uit Hendrik-Ido-Ambacht. Gespecialiseerd in badkamer- en toiletrenovaties, binnenrenovaties en herstelwerk in Zuid-Holland en omgeving.',
  keywords: [
    'ATF Bouw',
    'ATF Bouw & Renovatie',
    'aannemer Hendrik-Ido-Ambacht',
    'badkamerrenovatie',
    'toiletrenovatie',
    'renovatie Zuid-Holland',
    'herstelwerk',
    'binnenrenovatie',
    'Arne Flach',
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: siteUrl,
    siteName: company.name,
    title: `${company.name} — ${company.slogan}`,
    description:
      'Strak vakwerk in badkamer- en toiletrenovaties, binnenrenovaties en herstelwerk. Gevestigd in Hendrik-Ido-Ambacht, werkzaam in Zuid-Holland en omgeving.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.name} — ${company.slogan}`,
    description: 'Strak vakwerk in badkamer- en toiletrenovaties, binnenrenovaties en herstelwerk.',
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }) {
  setRequestLocale('nl');
  const messages = await getMessages();

  return (
    <html lang="nl" className={`${inter.variable} ${barlow.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-ink)]">
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-RE3WKX8ZR6" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RE3WKX8ZR6');
          `}
        </Script>
        <Grain />
        <NextIntlClientProvider locale="nl" messages={messages}>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
