import { Barlow_Condensed, Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
});

/** Defines the `--font-sans` and `--font-display` variables the Tailwind font families read. */
export const FONT_VARIABLES = `${inter.variable} ${barlow.variable}`;
