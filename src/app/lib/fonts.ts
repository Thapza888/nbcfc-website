import { Bebas_Neue, Inter, Montserrat, Playfair_Display, Poppins } from 'next/font/google';

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas-neue',
  display: 'swap',
});

/**
 * High-contrast display serif, used on the homepage service-times strip so the
 * line under the poster speaks in the same register as "HE WILL BE CALLED".
 *
 * The hero's own face is `WelcomeChristmas`, which ships inside the approved PSD
 * and nowhere else (DESIGN.md §10.1) — it cannot be served as a webfont. This is
 * the nearest available stand-in: same Didone contrast, same wide caps. One
 * weight, latin only, `swap`, so the cost is a single ~25KB subset.
 */
export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-display-serif',
  display: 'swap',
});

export const rootFontClassName = [
  montserrat.variable,
  poppins.variable,
  inter.variable,
  bebasNeue.variable,
  playfairDisplay.variable,
].join(' ');
