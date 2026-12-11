import type { Metadata } from 'next';

import NBAEverythingClient from '@/app/_client/NBAEverythingClient';
import { Footer, Header, ThemeController } from '@/components/common';
import { THEME_BOOTSTRAP_SCRIPT } from '@/helpers';
import { FONT_VARIABLES } from '@/styles/fonts';
import '@/styles/globals.css';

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
    <html lang='en' className={FONT_VARIABLES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <NBAEverythingClient>
          <ThemeController />
          <Header />
          <main className='mx-auto w-full max-w-7xl px-4 pb-24 pt-6 md:px-8'>{children}</main>
          <Footer />
        </NBAEverythingClient>
      </body>
    </html>
  );
}
