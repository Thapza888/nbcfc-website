import { Montserrat, Poppins } from 'next/font/google';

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

/**
 * Two faces, and only two: Montserrat and Poppins are the NBCFC brand. A page
 * may not introduce a third family of its own — Inter, Bebas Neue and Outfit
 * were each loaded here for one component and each has been removed with its
 * last consumer. Two routes carry a third face, each through its own
 * `@font-face` and never through this module: `/supernatural-bible-institute`
 * (Soccer League College primary, Poppins secondary, `pages/SBI/SBI.css`) and
 * `/kids` (Lego Thick display, `pages/Kids/Kids.css`).
 *
 * Every face here must be referenced by a component — an unused family in this
 * file is dead weight in the root class on every route. §7 don't #8 exists to
 * stop exactly that.
 */
export const rootFontClassName = [montserrat.variable, poppins.variable].join(' ');
