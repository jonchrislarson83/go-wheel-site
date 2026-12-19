// Settings you may need to change. Everything else on the site reads from here.
// The website address lives in site.config.mjs at the top of the project (one place for the whole site).
import { SITE_URL as CONFIGURED_SITE_URL } from '../../site.config.mjs';
export const SITE_URL: string = CONFIGURED_SITE_URL;
export const SITE_NAME = 'Go Wheel with Jon';
// THE ONE PLACE THAT BUILDS A FULL PAGE ADDRESS. Canonical links, og:url, the sitemap and structured data all go through it.
// Pages are served as folders, so page addresses end in a slash: /trails/pierce-ohv -> https://gowheelwithjon.com/trails/pierce-ohv/
// Left alone: the home page (/), addresses that are already full (https://...), files (names with a dot, like /images/logo.png or /sitemap.xml),
// and any ?query or #anchor on the end.
export const slashPath = (p: string): string => {
  if (/^https?:\/\//i.test(p)) return p;
  const m = /^([^?#]*)(.*)$/.exec(p) as RegExpExecArray;
  let path = m[1];
  if (path === '') path = '/';
  else if (!path.endsWith('/') && !(path.split('/').pop() ?? '').includes('.')) path += '/';
  return path + m[2];
};
export const absUrl = (p: string): string => /^https?:\/\//i.test(p) ? p : SITE_URL + slashPath(p);

// LAUNCH SWITCHES. While false, every page tells search engines to skip the site. true = the live site can be indexed.
// Even when true, pages served from any host other than the real domain (pages.dev, Cloudflare previews) stay noindex: see GA_HOSTS below,
// the script in src/layouts/Base.astro, and the X-Robots-Tag rules in public/_headers.
export const INDEXABLE = true;
// Build stamp in the footer. Set SHOW_BUILD to false at launch to hide it.
export const SHOW_BUILD = true;
export const BUILD_LABEL = 'Build v104, Dec 18, 2026';
// Google Search Console: paste the verification code (the content="..." part) here when you set it up at launch. Blank means off.
export const GSC_VERIFICATION = '';
// Social sharing image (1200x630 is ideal). Put the file in public/images. Falls back to the logo until you add it.
export const SOCIAL_IMAGE = '/images/logo600.png';
// Default 1200 x 630 sharing image. When you have it, save it as public/images/social-default.jpg (or .png or .webp).
// The site uses it automatically and says it is 1200 x 630. Until then the logo above is used, with no size claimed.
export const SOCIAL_DEFAULT_SIZE = { width: 1200, height: 630 };
export const SOCIAL_IMAGE_ALT = 'Go Wheel with Jon';

// Contact form: free key from web3forms.com (you enter your email THERE, it never appears on the site).
export const WEB3FORMS_KEY = 'PASTE_YOUR_WEB3FORMS_KEY_HERE';

// Email signup: your Buttondown username (buttondown.com). Leave blank to hide the signup box.
export const BUTTONDOWN_USER = '';

// Google Analytics 4 measurement ID (looks like G-XXXXXXXXXX). Blank means off.
// Analytics is independent of INDEXABLE (search indexing). It loads ONLY when the page is served from one of GA_HOSTS (the real domain),
// so localhost, Cloudflare preview deployments and the pages.dev address never send data. See the script in src/layouts/Base.astro.
export const GA_MEASUREMENT_ID = 'G-FVH9X2XB49';
const GA_HOST = new URL(CONFIGURED_SITE_URL).hostname;
export const GA_HOSTS: string[] = [GA_HOST, 'www.' + GA_HOST.replace(/^www\./, '')];

// Cloudflare Web Analytics token (Cloudflare dashboard > Web Analytics). Leave blank to turn off.
export const CF_ANALYTICS_TOKEN = '';

// Wrenching playlist: the part after "list=" in the playlist link. Leave blank until you have it.
export const WRENCH_PLAYLIST_ID = '';

export const social = {
  youtube: 'https://www.youtube.com/@GoWheelWithJon',
  instagram: 'https://www.instagram.com/blondejoncherokee',
  facebook: 'https://www.facebook.com/jonathan.larson.31',
  tiktok: '',
};
