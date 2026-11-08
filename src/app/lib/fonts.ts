import { Bebas_Neue, Inter, Montserrat, Poppins } from 'next/font/google';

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
 * Every face here must be referenced by a component. Playfair Display was
 * loaded for one job — the homepage service-times strip under the Christmas
 * poster, standing in for the poster's unservable `WelcomeChristmas` (§10.1,
 * §11.3). With the poster retired and the strip back in Montserrat, nothing
 * references `--font-display-serif`, so the face was removed rather than left
 * as dead weight in this class. §7 don't #8 exists to stop exactly that.
 */
export const rootFontClassName = [
  montserrat.variable,
  poppins.variable,
  inter.variable,
  bebasNeue.variable,
].join(' ');
