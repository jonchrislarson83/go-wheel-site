// Every calculator on /tools. Use the id in a post's front matter (calculators: [gear, tire]) to show it as a related calculator.
export const calculators: { id: string; title: string; href: string; desc: string }[] = [
  { id: 'gear', title: 'Gear ratio calculator', href: '/tools#gear', desc: 'Ratio for a new tire size.' },
  { id: 'rpm', title: 'Highway RPM calculator', href: '/tools#rpm', desc: 'Engine speed at your mph.' },
  { id: 'tire', title: 'Tire size calculator', href: '/tools#tire', desc: 'Compare two tire sizes.' },
  { id: 'speedo', title: 'Speedometer correction', href: '/tools#speedo', desc: 'Correct the speedometer after a tire change.' },
  { id: 'crawl', title: 'Crawl ratio calculator', href: '/tools#crawl', desc: 'First gear, low range and axle.' },
  { id: 'offset', title: 'Wheel offset calculator', href: '/tools#offset', desc: 'Offset and backspacing.' },
  { id: 'power', title: 'Camping power runtime', href: '/tools#power', desc: 'How long a battery runs your gear.' },
  { id: 'solar', title: 'Solar charging', href: '/tools#solar', desc: 'Panel size and charge time.' },
  { id: 'heater', title: 'Diesel heater fuel', href: '/tools#heater', desc: 'Fuel use for a night of heat.' },
  { id: 'water', title: 'Camping water', href: '/tools#water', desc: 'Water for the group and the trip.' },
  { id: 'fuel', title: 'Trip fuel cost', href: '/tools#fuel', desc: 'Fuel cost for a trip.' },
  { id: 'payload', title: 'Payload', href: '/tools#payload', desc: 'Weight you can safely carry.' },
  { id: 'wobble', title: 'Death wobble diagnostic guide', href: '/death-wobble#checklist', desc: 'Step-by-step checklist.' },
];
