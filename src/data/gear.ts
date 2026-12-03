export type GearBox = { id: string; title: string; blurb: string; notes?: string[]; uses?: { when: string; what: string }[]; own?: string[]; items?: string[]; video?: string; soon?: string };
export const gearBoxes: GearBox[] = [
  { id: 'sleeping-bags', title: 'Sleeping bags', blurb: 'What I sleep in and what temperature it handles.',
    notes: [
      'A manufacturer\'s temperature rating is the temperature that keeps you alive, not the one that keeps you comfortable. They recommend a bag rated 30\u00b0 or more below the nighttime temperature if you want to sleep comfortably.',
    ],
    uses: [
      { when: 'Summer', what: 'A 0\u00b0 bag for a good chunk of the summer.' },
      { when: 'Spring and fall', what: 'A -10\u00b0 to -35\u00b0 bag.' },
      { when: 'Winter, in snow', what: 'A -35\u00b0 bag, a wool blanket, a bag liner and hand warmers.' },
    ],
    own: [
      'I like Teton Sports bags. I own a -10\u00b0, a 0\u00b0, a -20\u00b0 and a -35\u00b0.',
      'The Deer Hunter bag is big and bulky for a -10\u00b0 rating.',
      'I usually grab a 0\u00b0 XXL Teton. I hate small sleeping bags, and I am 6\'1\" and 240 lbs.',
    ] },
  { id: 'tents', title: 'Tents', blurb: 'Ground tents, rooftop options and what survives wind.',
    notes: [
      'I like a two-door, clip-on pole style tent. A lot of cheap tents leak through in heavy rain, and a second door is nice to have.',
    ],
    own: [
      'ALPS Mountaineering Meramac, 6 person.',
      'It barely fits my queen air mattress and a side table for my CPAP, so it is really a one person tent.',
      'It is tall enough to stand up in, and roomy enough for my wife and me when she comes along.',
    ] },
  { id: 'chairs', title: 'Chairs', blurb: 'Camp chairs that last.',
    notes: [
      'In my experience, cheap camp chairs fall apart fast. The ones that last have uprights at all four corners.',
    ],
    own: [
      'ALPS Mountaineering Big Cat chair, with uprights at all four corners.',
      'I have used the same chair for 8+ years.',
    ] },
  { id: 'kitchen', title: 'Kitchen', blurb: 'Stoves, cookware, coolers and the camp kitchen box.',
    soon: 'Coming soon: my full camp kitchen item list, with a video. There is a lot to cover here.' },
  { id: 'air-mattress', title: 'Air mattress', blurb: 'Pads and mattresses for a good night of sleep.',
    own: [
      'I normally use a double tall queen.',
      'I have used smaller air mattresses too.',
      'I really liked the green Ozark Trail ones with a built-in pillow. I do not think they make them anymore.',
    ] },
  { id: 'diesel-heaters', title: 'Diesel heaters', blurb: 'Heat for cold nights.' },
  { id: 'solar-battery', title: 'Solar and battery', blurb: 'Power banks, portable power stations and solar.',
    notes: [
      'It started when I was diagnosed with sleep apnea. I bought a Jackery 500 right before a week-long trip to the Rubicon, Slickrock and Deer Valley for NAXJA Sierra Fest.',
      'What I did not expect was the CPAP using 70%+ of the Jackery 500 every night. We were wheeling most days, so I could partially charge, but I also had to run my Vevor 12V fridge. I barely scraped by with a 60W solar panel, which did not do much.',
      'Do not buy a 60W panel. Buy the 100W panels if you want any chance at charging.',
    ],
    own: [
      'I now run a Starlink, a fridge and a CPAP, so I usually bring 3 batteries on every trip.',
      'For years I brought 3 Jackery 300s. I bought them one at a time on big sales like Black Friday, or used on eBay.',
      'Now I use a Jackery 600 and two 300Ds. The 300D packs really small.',
      'The 100W solar panel lets me go on longer trips and gives me a buffer.',
    ],
    uses: [
      { when: 'Fridge, the old way', what: 'I used the 300s in camp for the fridge and rotated them, charging one at a time. While one charged it could run the Starlink, and another ran the fridge. A 300 gave me around 22+ hours on the fridge sitting in camp.' },
      { when: 'Fridge, now', what: 'The 600 runs the fridge in camp, and I get roughly 2 days out of it. The 300D should get about the same time on the fridge as the 300 did.' },
      { when: 'CPAP', what: 'I use a travel mini CPAP now, which uses much less power. It goes 2 to 3 nights on a Jackery 300 without solar. My old CPAP got one night out of a 500.' },
      { when: 'CPAP and Starlink', what: 'I have a 12V plug for both now, so I run the 300Ds for those.' },
    ] },
  { id: 'cpap', title: 'CPAP', blurb: 'Running a CPAP off-grid.',
    notes: [
      'My normal ResMed CPAP is too big and bulky to take wheeling. I tried for a few years. I ended up buying a ResMed AirMini, which packs smaller and uses much less power.',
    ],
    own: [
      'My at-home CPAP would blow through 70%+ of a battery every night.',
      'The AirMini uses about 30% of a Jackery 300 in one night.',
    ],
    uses: [
      { when: 'Without solar', what: 'I can usually get 2 to 3 nights out of a Jackery 300 without charging it.' },
      { when: 'With solar', what: 'Charging with solar gives me peace of mind, and it ensures I get 3 to 5 nights if I need it.' },
    ] },
];
export const seasons = [
  { id: 'winter', title: 'Winter' }, { id: 'spring', title: 'Spring' },
  { id: 'summer', title: 'Summer' }, { id: 'fall', title: 'Fall' },
] as const;

// Camping checklist, from Jon's gear list. Edit, add or remove items here.
export const checklist: { group: string; items: string[] }[] = [
  { group: 'Inside the tent', items: ['Tent', 'Sleeping bag(s)', 'Clothing bag', 'Spare boots', 'Spare jacket', 'Air mattress or cot', 'Pump for the mattress', 'CPAP / Jackery', 'Pillow(s)', 'Wool blanket', 'Small table', 'Medications'] },
  { group: 'Kitchen', items: ['Kitchen box', '2.5 gal water jug', 'Water bottles', 'Fold-up table', 'Cooler or 12V fridge', 'Dry food tote', 'Stove and fuel', 'Paper towels'] },
  { group: 'Camp gear', items: ['Chair(s)', '(2) Sak-It trash bags', 'Fold-up table', 'Ladder golf', 'Ammo', 'Lanterns', 'Headlamp', 'Welding / fire gloves', 'Bluetooth speaker'] },
  { group: 'Recovery and emergency', items: ['Shovel, axe, chainsaw', 'Tow strap', 'Med kit', 'Maps / apps', 'Freeze-dried food', 'Fire extinguisher'] },
  { group: 'Tools', items: ['Tool bag', 'Spare parts', 'Air compressor', 'Jump starter', 'Fire extinguisher', 'Tire repair kit', 'Duct tape and gloves', 'Ratchet straps', 'Bottle jack', 'Zip ties'] },
  { group: 'Air down', items: ['Tire valve stem remover (for airing down)', 'Tire gauge'] },
  { group: 'Misc', items: ['Radios (GMRS, Ham)', 'Sunscreen and bug spray', 'Paper plates and Sharpies', 'Hand warmers', 'Toilet paper and wag bags', 'Fold-up toilet'] },
];
