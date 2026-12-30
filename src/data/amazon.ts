import { social } from './site';
// AMAZON STORE: every Amazon link in the header menu comes from this one file.
// To add an Amazon Idea List: paste its full link between the quotes on its line below. An empty '' means "not ready":
// that item is simply left out of the menu, so there is never a broken or placeholder link. Keep the ?tag=jonlarsongowh-20 part
// (or whatever tracking Amazon gives you) in every link, because that is what credits your sales.
export const AMAZON_STOREFRONT = 'https://www.amazon.com/shop/jonlarsongowh?tag=jonlarsongowh-20';

// Idea List address from its list ID (the code after /list/ in the link). Every list keeps the jonlarsongowh-20 tracking tag.
const list = (id: string) => `https://www.amazon.com/shop/jonlarsongowh/list/${id}?ref_=aipsflist&tag=jonlarsongowh-20&originMarketplaceId=ATVPDKIKX0DER`;

export const AMAZON_MENU: { title: string; url: string }[] = [
  { title: 'Shop My Amazon Storefront', url: AMAZON_STOREFRONT },
  { title: 'Camping Gear', url: list('3HNO1B4O44HRA') },
  { title: 'Camping Toilets & WAG Bags', url: list('KDLQB2NEFWME') },
  { title: 'CPAP Camping Gear & Accessories', url: list('3NZKWTHIWJYRS') },
  { title: 'Power Stations & Solar', url: list('1TZWK6476H0AI') },
  { title: 'Diesel Heaters & Accessories', url: list('2XZ5RRYTWVQVE') },
  { title: 'Off-Road Recovery Gear', url: list('2HUQNJQ75HJJ0') },
  { title: 'Off-Road Communications', url: 'https://amzn.to/4fNg4lr' }, // short link supplied by Jon from Amazon; the tracking is inside it, so keep it exactly as is
  { title: 'Jeep Wrangler JL Accessories', url: list('2RHWSHGOINE65') },
];

// Full-address sanity check used by the build tests: every Amazon link must carry the tracking tag.
export const AMAZON_TAG = 'jonlarsongowh-20';

// Header YouTube icon. Uses the same channel address as the footer and Videos page (social.youtube in site.ts), so there is one place to change it.
export const HEADER_YOUTUBE_URL = social.youtube;

// Link attributes every Amazon affiliate link must carry.
export const AMAZON_REL = 'sponsored noopener noreferrer';
