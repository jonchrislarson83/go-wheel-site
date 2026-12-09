// Every calculator on /tools. Use the id in a post's front matter (calculators: [gear, tire]) to show it as a related calculator.
export const calculators: { id: string; title: string; href: string; desc: string }[] = [
  { id: 'gear', title: 'Advanced axle gearing', href: '/tools#gear', desc: 'Compare tires and axle ratios.' },
  { id: 'rpm', title: 'Highway RPM calculator', href: '/tools#rpm', desc: 'Engine speed at your mph.' },
  { id: 'tire', title: 'Tire size conversion', href: '/tools#tire', desc: 'Metric and flotation sizes.' },
  { id: 'speedo', title: 'Speedometer correction', href: '/tools#speedo', desc: 'Correct the speedometer after a tire change.' },
  { id: 'crawl', title: 'Crawl ratio and doublers', href: '/tools#crawl', desc: 'Compare transfer cases and doublers.' },
  { id: 'power', title: 'Camping power planner', href: '/tools#power', desc: 'Compare batteries and gear for a trip.' },
  { id: 'wobble', title: 'Death wobble diagnostic guide', href: '/death-wobble#checklist', desc: 'Step-by-step checklist.' },
];
