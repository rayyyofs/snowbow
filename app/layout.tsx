import type { Metadata } from 'next';
import { Sora, Inter } from 'next/font/google';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Snobow — Which ski resort deserves your flights this season?',
  description:
    "Snow forecast, historical reliability, and rough travel cost — compared across every resort on your Ikon or Epic pass, tuned to where you're flying from. Stop researching. Start skiing.",
  keywords:
    'best ski resort Ikon pass, where to ski this weekend, Ikon pass snow conditions, Epic pass resort comparison, ski trip planning fly to ski, best snow conditions ski resort, Jackson Hole vs Snowbird vs Mammoth',
  openGraph: {
    title: 'Snobow — Which ski resort deserves your flights this season?',
    description:
      "You've been comparing OpenSnow tabs for an hour. Snobow does it in 30 seconds — snow, flights, and your pass all in one place.",
    type: 'website',
    url: 'https://snobow.com',
  },
  alternates: { canonical: 'https://snobow.com' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Snobow',
              description:
                'Which ski resort deserves your flights this season. Snow forecast, historical reliability, and travel cost compared across every resort on your Ikon or Epic pass.',
              url: 'https://snobow.com',
              applicationCategory: 'Travel',
              offers: { '@type': 'Offer', price: '0' },
            }),
          }}
        />
      </head>
      <body style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
