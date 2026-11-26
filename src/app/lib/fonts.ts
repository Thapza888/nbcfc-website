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
 * may not introduce a third — Inter, Bebas Neue and Outfit were each loaded
 * here for one component and each has been removed with its last consumer.
 * The SBI landing page is the sole exception to the brand pair, and it brings
 * its own Soccer League College webfont in `pages/SBI/SBI.css`; its secondary
 * face is Poppins, the same body face as the rest of the site.
 *
 * Every face here must be referenced by a component — an unused family in this
 * file is dead weight in the root class on every route. §7 don't #8 exists to
 * stop exactly that.
 */
export const rootFontClassName = [montserrat.variable, poppins.variable].join(' ');
