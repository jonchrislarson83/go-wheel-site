export const gearBoxes = [
  { id: 'sleeping-bags', title: 'Sleeping bags', blurb: 'What I sleep in and what temperature it handles.' },
  { id: 'tents', title: 'Tents', blurb: 'Ground tents, rooftop options and what survives wind.' },
  { id: 'chairs', title: 'Chairs', blurb: 'Camp chairs that last.' },
  { id: 'kitchen', title: 'Kitchen', blurb: 'Stoves, cookware, coolers and the camp kitchen box.' },
  { id: 'air-mattress', title: 'Air mattress', blurb: 'Pads and mattresses for a good night of sleep.' },
  { id: 'diesel-heaters', title: 'Diesel heaters', blurb: 'Heat for cold nights.' },
  { id: 'solar-battery', title: 'Solar and battery', blurb: 'Power banks, portable power stations and solar.' },
  { id: 'cpap', title: 'CPAP', blurb: 'Running a CPAP off-grid.' },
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
