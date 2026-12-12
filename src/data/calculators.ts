// Every calculator on /tools. Use the id in a post's front matter (calculators: [gear, tire]) to show it as a related calculator.
export const calculators: { id: string; title: string; href: string; desc: string; slug?: string; icon?: string; page?: string }[] = [
  { id: 'gear', title: 'Advanced Axle Gearing', href: '/tools/axle-gearing', desc: 'Compare tires and axle ratios against your original setup.', slug: 'axle-gearing', icon: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { id: 'rpm', title: 'Highway RPM', href: '/tools/highway-rpm', desc: 'See engine speed at any mph, in every transmission gear.', slug: 'highway-rpm', icon: 'M4 16a8 8 0 1 1 16 0M12 16l4-5M12 16h.01' },
  { id: 'tire', title: 'Tire Size Conversion', href: '/tools/tire-conversion', desc: 'Convert between metric and standard tire sizes.', slug: 'tire-conversion', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { id: 'speedo', title: 'Speedometer Calibration Calculator', href: '/tools/speedometer-correction', desc: 'Find your real speed after a tire or gear change.', slug: 'speedometer-correction', icon: 'M5 18a9 9 0 1 1 14 0M12 14l3-4M8 18h8' },
  { id: 'crawl', title: 'Crawl Ratio & Doublers', href: '/tools/crawl-ratio', desc: 'Compare crawl ratios, Atlas transfer cases and doublers.', slug: 'crawl-ratio', icon: 'M3 17h4l2-6h6l2 6h4M9 11l1-4h4l1 4' },
  { id: 'power', title: 'Camping Power Planner', href: '/tools/camping-power', desc: 'Plan batteries and equipment for a trip.', slug: 'camping-power', icon: 'M13 3 5 13h6l-1 8 8-10h-6z' },
  { id: 'wobble', title: 'Death wobble diagnostic guide', href: '/technical/steering/diagnosing-and-eliminating-death-wobble#checklist', desc: 'Step-by-step checklist.' },
];
