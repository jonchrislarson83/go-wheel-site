// SEARCH-ENGINE TITLES AND DESCRIPTIONS, in one place.
// The visible article titles never change. This file only changes what Google and social sharing see.
//   '/page/address': { title: 'Short title', description: 'About 150 to 160 characters.' }
// Leave the brand off the title: " | Go Wheel with Jon" is added automatically when the result still fits in about 60 characters.
// Anything not listed here uses the page's own title and description. An article can also use  seoTitle:  in its front matter.
export const BRAND = ' | Go Wheel with Jon';

export const seoOverrides: Record<string, { title?: string; description?: string }> = {
  // Calculators
  '/tools': { title: 'Free Off-Road Calculators', description: 'Six free off-road calculators: axle gearing, highway RPM, tire size conversion, speedometer calibration, crawl ratio with doublers, and camping power.' },
  '/tools/axle-gearing': { title: 'Axle Gear Ratio Calculator for Bigger Tires', description: 'Compare tire sizes and axle ratios against your original setup: effective ratio, restoration ratio, engine RPM and tractive force, side by side.' },
  '/tools/highway-rpm': { title: 'Highway RPM Calculator by Tire, Gear and Axle', description: 'See engine RPM at highway speeds for any tire size, axle ratio, transmission gear and transfer case range. Compare up to five setups.' },
  '/tools/tire-conversion': { title: 'Metric to Standard Tire Size Converter', description: 'Convert metric (285/70R17) and standard or flotation (35x12.5R17) tire sizes. Diameter, width, sidewall, circumference and revolutions per mile.' },
  '/tools/speedometer-correction': { title: 'Speedometer Calibration Calculator After a Tire Change', description: 'How far off your speedometer is after bigger tires or new gears, for wheel-speed and output-shaft sensors, with an actual-speed table.' },
  '/tools/crawl-ratio': { title: 'Crawl Ratio Calculator With Atlas and Doublers', description: 'Compare crawl ratios for factory transfer cases, Atlas 2-speed and 4-speed, and two-case doublers, with every range listed.' },
  '/tools/camping-power': { title: 'Camping Power Planner: Battery Size for Your Trip', description: 'Estimate daily power use and compare portable power station sizes for a camping trip: runtime, shortfall and the smallest battery that works.' },
  // Camping gear
  '/camping-gear/air-mattresses': { title: 'Camping Air Mattresses: Comfort and Lifespan' },
  '/camping-gear/camp-kitchen': { title: 'Off-Road Camp Kitchen: Stoves, Cookware, Supplies', description: 'My off-road camp kitchen: a propane stove with cast iron, a small butane stove, inexpensive utensils, food and water storage, and a dedicated kitchen box.' },
  '/camping-gear/camping-chairs': { title: 'Heavy-Duty Camping Chairs Worth Buying' },
  '/camping-gear/camping-lighting': { title: 'Camping Lights: Lanterns, Stand-Up Lights, Headlamps' },
  '/camping-gear/communications-and-navigation': { title: 'Off-Road Communications: Ham, CB, Satellite & Starlink', description: 'How I stay connected wheeling, from CB and ham radio to Garmin inReach, iPhone satellite texting, Starlink and backup communications.' },
  '/camping-gear/cpap': { title: 'CPAP for Camping: Portable CPAP Machines, Jackery Batteries & Solar Power', description: 'Learn how to power a portable CPAP for camping with Jackery batteries. My ResMed AirMini setup, battery runtimes, solar charging and camping accessories.' },
  '/camping-gear/diesel-heaters': { title: 'Portable Diesel Heaters for Winter Camping', description: 'How I use the Hcalory Toolbox 2S for winter camping and two diesel heaters in my shop, how much battery a diesel heater used at full output, and safety basics.' },
  '/camping-gear/miscellaneous-camping-equipment': { title: 'Camping Equipment Extras and DIY WAG Bags' },
  '/camping-gear/recovery-equipment': { title: 'Off-Road Recovery Gear: What I Carry' },
  '/camping-gear/refrigerators-and-coolers': { title: '12V Refrigerator vs Cooler for Camping' },
  '/camping-gear/sleeping-bags': { title: 'Sleeping Bags for Off-Road Camping, Summer to Snow' },
  '/camping-gear/solar-and-battery': { title: 'Portable Power and Solar for Camping', description: 'How I power a CPAP, refrigerator, Starlink and a diesel heater on camping trips with Jackery power stations and a 100-watt solar panel, with real runtimes.' },
  '/camping-gear/tents': { title: 'Tents & Canopies for Off-Road Camping', description: 'What I look for in a camping tent, the ALPS Mountaineering Meramac and Ozark Trail pop-up tent I use, my compact canopy, and why advertised tent capacity misleads.' },
  '/camping-gear/compact-canopies': { title: 'Compact Canopies and EZ Ups for Camping', description: 'A lightweight compact canopy that packs down small and gives shade at camp without eating up cargo space in the Jeep, compared with bulky traditional EZ Ups.' },
  '/camping-gear/tools-and-spare-parts': { title: 'Tools and Spare Parts for Remote Camping, Wheeling' },
  '/camping-gear/trip-preparation': { title: 'Camping and Off-Road Trip Preparation Checklist', description: 'How I plan gear for camping and off-road trips by season, weather, trail difficulty, trip length and charging options, plus my printable camping gear checklist.' },
  // Rig builds
  '/rig-builds/2020-jeep-wrangler-jlur': { title: '2020 Jeep Wrangler Rubicon Unlimited JLUR Build', description: 'My 2020 Jeep Wrangler Rubicon Unlimited build: 37s, 4.88 gears, Spicer Dana 44 HD front axle, Clayton suspension, FOX shocks, MetalCloak parts and armor.' },
  '/rig-builds/2024-ford-ranger-raptor': { description: 'My 2024 Ford Ranger Raptor build: RIVAL 4x4 skid plates, Hot Metal Fab rock sliders, lighting upgrades, camping trips and long-term ownership impressions.' },
  '/rig-builds/big-red-xj': { title: 'Big Red: 1998 Jeep Cherokee XJ Rock Crawler Build', description: 'My 1998 Jeep Cherokee XJ rock crawler: 4.6L stroker, Ford kingpin Dana 60, GM 14-bolt, 5.38 gears, Atlas transfer case, hydraulic assist and 40-inch tires.' },
  // Technical
  '/technical/driveshafts/diagnosing-driveshaft-vibrations': { title: 'Diagnosing Driveshaft Vibrations on Lifted Jeeps', description: 'How to diagnose driveshaft vibrations on lifted Jeep XJ, TJ, JK and JL models: U-joint angles, driveshaft balance, pinion geometry and slip-joint problems.' },
  '/technical/driveshafts/rear-pinion-angle': { title: 'Rear Pinion Angle on a Lifted Jeep: How to Set It' },
  '/technical/drivetrain/jeep-jlur-axle-gear-ratios': { title: 'Best Axle Gear Ratio for a Jeep Wrangler JL Rubicon', description: 'How to choose axle gears for a Jeep JL Rubicon. Compare 4.10, 4.56, 4.88, 5.13 and 5.38 gears, highway RPM, crawl ratios and real experience on 35s and 37s.' },
  '/technical/drivetrain/jeep-xj-axle-gear-ratios': { title: 'Best Axle Gear Ratio for a Jeep Cherokee XJ', description: 'The best axle gearing for a Jeep Cherokee XJ on 31s, 33s, 35s and larger tires. Compare Dana 30, Dana 44, Ford 8.8 and one-ton axle builds from real experience.' },
  '/technical/electrical/camping-gear-complete-guide': { title: 'Off-Road Camping Gear: Everything I Bring and Why', description: 'My complete off-road camping setup: sleeping bags, tents, kitchen, heat, portable power, CPAP, communications, tools, recovery gear and trip preparation.' },
  '/technical/electrical/diesel-heaters-camping-shop-heating': { title: 'Diesel Heaters for Camping and Shop Heating' },
  '/technical/steering/understanding-bump-steer': { title: 'Bump Steer on Lifted Jeeps: Causes and Fixes', description: 'What causes bump steer on lifted solid-axle Jeeps, how track bar and drag link geometry interact, and how to diagnose and correct it through suspension travel.' },
  '/technical/suspension/control-arms-vs-drop-brackets-vs-long-arms': { title: 'Control Arms vs Drop Brackets vs Long Arms', description: 'Compare adjustable control arms, drop brackets and long-arm suspensions for lifted Jeeps: ride quality, caster, geometry, ground clearance and cost.' },
  '/technical/suspension/front-pinion-angle-caster': { title: 'Front Pinion Angle vs Caster on a Lifted Jeep' },
  // Off-Road 101
  '/off-road-101/vehicle-modifications/vehicle-modifications-what-you-need-and-what-you-dont': { title: 'Off-Road Vehicle Modifications: Need vs Skip' },
  // Listing pages with thin descriptions
  '/build-a-rig': { description: 'How to build a capable trail rig without wasting money: practical Jeep and 4x4 build advice from Jon Larson, based on decades of wheeling and wrenching.' },
  '/comparisons': { description: 'Side-by-side comparisons of off-road and camping gear from Go Wheel with Jon, to help you choose the right gear before you buy it.' },
  '/off-road-101': { description: 'Beginner-friendly off-roading help: trails by difficulty, plus guides on getting started, your vehicle, equipment, driving, recovery, trip planning and safety.' },
  '/permits-and-conditions': { description: 'Official links for the free California campfire permit, fire restrictions, forest and BLM maps, OHV registration, road and snow conditions, and the Rubicon.' },
  '/off-road-disclaimer': { description: 'Risks of off-roading, trail maps, difficulty ratings, vehicle modifications, calculators, recovery and camping, and why to verify conditions with land managers.' },
};

/** Final title for the page. Adds the brand when the whole thing is 60 characters or fewer; takes it off long titles that already carry it. */
export function fitTitle(t: string, isBase = false): string {
  const has = t.endsWith(BRAND);
  const base = has ? t.slice(0, -BRAND.length) : t;
  if (isBase) return (base + BRAND).length <= 60 ? base + BRAND : base;
  return has && t.length > 60 ? base : t;
}
/** Keeps descriptions at 160 characters or fewer, cutting at a sentence end when possible. Short ones are never changed. */
export function fitDescription(d: string): string {
  if (d.length <= 160) return d;
  const cut = d.slice(0, 160);
  const dot = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (dot >= 100) return cut.slice(0, dot + 1);
  const sp = d.slice(0, 157).lastIndexOf(' ');
  return d.slice(0, sp).replace(/[,;:\-\s]+$/, '') + '…';
}
