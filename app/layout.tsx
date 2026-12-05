import type { Metadata } from 'next';
import { Inter, Barlow_Condensed } from 'next/font/google';

import NBAEverythingClient from '@/app/_client/NBAEverythingClient';
import { Header, ThemeController } from '@/components/common';
import { THEME_BOOTSTRAP_SCRIPT } from '@/helpers';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: { default: 'NBA Everything', template: '%s · NBA Everything' },
  description: 'Team seasons, game stories, and box scores for every NBA team.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${inter.variable} ${barlow.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <NBAEverythingClient>
          <ThemeController />
          <Header />
          <main className='mx-auto w-full max-w-7xl px-4 pb-24 pt-6 md:px-8'>{children}</main>
        </NBAEverythingClient>
      </body>
    </html>
  );
}
