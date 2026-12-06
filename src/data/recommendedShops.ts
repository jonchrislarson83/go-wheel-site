// Recommended Shops & Parts Suppliers: edit this file to add or change a business.
// Each business needs: name, url (its official website). Everything else is optional.
// city/state/phone/street come from each business's own website. Leave a field out when the business does not publish it. Never guess.
// phone: write it as shown on the site; the page builds the tap-to-call link from the digits.
// street: only for the local shops. It also creates the Google Maps directions link.
// Do not add discount codes, sponsorships or affiliate claims unless Jon has confirmed them.
export type Shop = { name: string; url: string; note?: string; recommendedFor?: string; city?: string; state?: string; phone?: string; street?: string; location?: string };
export type ShopGroup = { id: string; title: string; intro?: string; footnote?: string; shops: Shop[] };

export const shopsIntro = [
  "Over the years, I've purchased a lot of parts, built several off-road vehicles and worked with a number of businesses in the off-road industry.",
  "These are shops, parts suppliers and manufacturers that I personally use and recommend. Rather than listing every off-road company out there, I want to share the businesses and products that I have firsthand experience with.",
];
export const shopsCallout = 'Support these businesses and tell them Jon Larson sent you!';

export const shopGroups: ShopGroup[] = [
  {
    id: 'local-shops', title: 'Local Off-Road & Automotive Shops',
    footnote: 'I recommend both Autohaven and Rubicon Garage. Choose whichever shop works best for you.',
    shops: [
      { name: 'Parts Mike', city: 'Newcastle', state: 'California', phone: '(530) 885-0673', street: '9010 Langs Hill Rd, Suite B, Newcastle, CA 95658', url: 'https://www.partsmike.com/', note: "One of my go-to suppliers for off-road parts. I've purchased a lot of parts from Parts Mike over the years, including steering, axle and drivetrain components." },
      { name: 'Autohaven', city: 'Roseville', state: 'California', phone: '(916) 786-2855', street: '700 Riverside Ave #700, Roseville, CA 95678', url: 'https://www.autohavenroseville.com/', note: 'A recommended shop for all-around rig work, including maintenance, repairs, upgrades and modifications.' },
      { name: 'Rubicon Garage', city: 'Sacramento', state: 'California', phone: '(916) 350-1177', street: '5753 Auburn Boulevard, Suite 25, Sacramento, CA 95841', url: 'https://rubicongarage.com/', note: 'Another recommended shop for all-around rig work, including maintenance, repairs, upgrades and modifications.' },
    ],
  },
  {
    id: 'retailers', title: 'Off-Road Parts & Performance Retailers',
    shops: [
      { name: 'West Coast Differentials', city: 'Rancho Cordova', state: 'California', phone: '(800) 510-0950', url: 'https://differentials.com/', note: 'A recommended supplier for differential components, gears, lockers and axle parts.' },
      { name: 'Riley Mountain Motorsports (RMM)', city: 'Loomis', state: 'California', phone: '(916) 259-1381', street: '3237 Rippey Road, Suite 900, Loomis, CA 95650', url: 'https://rileymountainmotorsports.com/', note: 'A recommended source for off-road fabrication and builder parts.' },
      { name: 'Summit Racing', city: 'Tallmadge', state: 'Ohio', phone: '(800) 230-3030', url: 'https://www.summitracing.com/', note: 'A great resource for automotive parts, performance components and general vehicle upgrades.' },
      { name: 'Poly Performance', phone: '(805) 783-2060', url: 'https://polyperformance.com/', note: "A recommended source for aftermarket off-road parts, suspension components and fabrication supplies. I can usually find a 10% discount when shopping here, so it's worth checking their current promotions." },
      { name: 'Quadratec', city: 'West Chester', state: 'Pennsylvania', phone: '(800) 745-6037', url: 'https://www.quadratec.com/', note: 'I recommend Quadratec for aluminum belly skid plates and shocks.' },
    ],
  },
  {
    id: 'classic', title: 'Classic Jeep & International Harvester Parts',
    shops: [
      { name: 'IH Parts America', city: 'Grass Valley', state: 'California', phone: '(530) 274-1795', url: 'https://ihpartsamerica.com/', note: 'A recommended resource for International Harvester Scout parts and other IH vehicles.' },
      { name: "BJ's Off-Road", phone: '(253) 320-7604', url: 'https://bjsoffroad.com/', note: 'One of my recommended suppliers for full-size Jeep and Wagoneer parts, including replacement and restoration components.' },
      { name: 'Team Grand Wagoneer', city: 'Kenosha', state: 'Wisconsin', phone: '(262) 658-2268', url: 'https://teamgrandwagoneer.com/', note: 'Another recommended resource for Wagoneer replacement and restoration parts.' },
      { name: 'Jeep Air', city: 'Ocala', state: 'Florida', phone: '(800) 223-7167', url: 'https://jeepair.com/', note: 'A recommended source for Jeep A/C parts and kits, including the A/C retrofit on my Wagoneer.' },
    ],
  },
  {
    id: 'manufacturers', title: 'Recommended Off-Road Manufacturers',
    intro: "These recommendations are for specific products and components rather than blanket endorsements of each manufacturer's entire product catalog.",
    shops: [
      { name: 'Clayton Off Road', city: 'Hamden', state: 'Connecticut', phone: '(203) 691-8593', url: 'https://claytonoffroad.com/', recommendedFor: 'JL Wrangler coil springs', note: 'I prefer a stiffer coil spring on my JL Wrangler, and Clayton is my recommendation for that type of suspension setup.' },
      { name: 'Next Venture Motorsports', city: 'Grand Junction', state: 'Colorado', phone: '(970) 462-7368', url: 'https://nextventuremotorsports.com/', recommendedFor: 'Bumpers' },
      { name: 'Motobilt', city: 'Ozark', state: 'Alabama', phone: '(334) 219-2333', url: 'https://www.motobilt.com/', recommendedFor: 'Bumpers and tire carriers' },
      { name: 'Hot Metal Fab', city: 'Loomis', state: 'California', phone: '(916) 960-3095', url: 'https://hotmetalfab.com/', recommendedFor: 'Rock sliders' },
      { name: 'RIVAL 4x4', url: 'https://www.rival4x4usa.com/', recommendedFor: 'Skid plates' },
      { name: 'MetalCloak', phone: '(916) 631-8071', url: 'https://metalcloak.com/', recommendedFor: 'Control arms' },
    ],
  },
];
export const shopCount = shopGroups.reduce((n, g) => n + g.shops.length, 0);

// Display line, built from city and state. A card shows it only when both are published.
for (const g of shopGroups) for (const x of g.shops) if (x.city && x.state) x.location = `${x.city}, ${x.state}`;
