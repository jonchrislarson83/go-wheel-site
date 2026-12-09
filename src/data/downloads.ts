// Free downloads. Add a new entry here and it shows up on /free-downloads by itself.
export type Download = { id: string; title: string; format: string; desc: string; file: string; page?: { href: string; label: string }; image?: { src: string; alt: string; width: number; height: number }; featured?: boolean };
export const downloads: Download[] = [
  { id: 'trip-planner', title: 'Free Off-Road Trip Planner', format: 'Excel (.xlsx)', featured: true,
    desc: 'A free, editable workbook with seven worksheets: Trip Planner, Camping Gear, Tools and Recovery, Vehicle Inspection, Meal Planner, Grocery List and Last Minute. No signup required.',
    file: '/downloads/go-wheel-with-jon-off-road-trip-planner.xlsx', page: { href: '/trip-planner', label: 'See what is included' } },
  { id: 'camping-gear-checklist', title: 'Camping Gear Checklist', format: 'PDF',
    desc: 'My camping gear list for an off-road trip: inside the tent, kitchen, camp gear, recovery and emergency, tools, air down and misc.',
    file: '/downloads/camping-gear-checklist.pdf', page: { href: '/camping-gear#checklist', label: 'Tick items off online' },
    image: { src: '/images/camping-gear-checklist.jpg', alt: "Jon's camping gear checklist graphic: inside the tent, kitchen, camp gear, recovery and emergency, tools, air down and misc", width: 1800, height: 1200 } },
];
