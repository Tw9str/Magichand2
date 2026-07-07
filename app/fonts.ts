import { Manrope, Space_Grotesk } from 'next/font/google';

const manrope = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

/** Shared font CSS-variable classes for every root layout. */
export const fontClassName = `${manrope.variable} ${spaceGrotesk.variable}`;
