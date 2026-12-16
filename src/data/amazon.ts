// AMAZON STORE: every Amazon link in the header menu comes from this one file.
// To add an Amazon Idea List: paste its full link between the quotes on its line below. An empty '' means "not ready":
// that item is simply left out of the menu, so there is never a broken or placeholder link. Keep the ?tag=jonlarsongowh-20 part
// (or whatever tracking Amazon gives you) in every link, because that is what credits your sales.
export const AMAZON_STOREFRONT = 'https://www.amazon.com/shop/jonlarsongowh?tag=jonlarsongowh-20';

export const AMAZON_MENU: { title: string; url: string }[] = [
  { title: 'Shop My Amazon Storefront', url: AMAZON_STOREFRONT },
  { title: 'Camping Gear', url: '' },
  { title: 'Power Stations & Solar', url: '' },
  { title: 'Diesel Heaters & Accessories', url: '' },
  { title: 'Off-Road Recovery Gear', url: '' },
  { title: 'Jeep Wrangler JL Accessories', url: '' },
];

// Header YouTube icon. This is the channel address Jon gave for the header icon.
// (The footer and Videos page use social.youtube in site.ts, which is a different address. See the note in the update summary.)
export const HEADER_YOUTUBE_URL = 'https://www.youtube.com/@blondejon83';

// Link attributes every Amazon affiliate link must carry.
export const AMAZON_REL = 'sponsored noopener noreferrer';
