// Settings you may need to change. Everything else on the site reads from here.
// The website address lives in site.config.mjs at the top of the project (one place for the whole site).
import { SITE_URL as CONFIGURED_SITE_URL } from '../../site.config.mjs';
export const SITE_URL: string = CONFIGURED_SITE_URL;
export const SITE_NAME = 'Go Wheel with Jon';

// LAUNCH SWITCHES. While false, search engines are told to skip the site. Set INDEXABLE to true at launch.
export const INDEXABLE = false;
// Build stamp in the footer. Set SHOW_BUILD to false at launch to hide it.
export const SHOW_BUILD = true;
export const BUILD_LABEL = 'Build v73, Dec 10, 2026';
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

// Google Analytics 4 measurement ID (looks like G-XXXXXXXXXX). Blank means off. It only loads when INDEXABLE is true,
// so development and preview sites never send analytics. Add it at launch, after you decide on a cookie/consent notice.
export const GA_MEASUREMENT_ID = '';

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
