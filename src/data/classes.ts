// Offroad University classes that are not trails. Points and levels are Jon's to set.
// track: 'Planning' | 'Driving' | 'Wrenching' | 'Safety' | 'Camping'
// level: 0 (easiest) to 10 (hardest). points: what the class is worth. unlockXp: XP needed to open it.
export type Course = {
  id: string; title: string; track: 'Planning' | 'Driving' | 'Wrenching' | 'Safety' | 'Camping';
  level: number | null; points: number | null; unlockXp?: number; note?: string;
};
export const courses: Course[] = [
  { id: 'plan-a-trip', title: 'Plan a trip', track: 'Planning', level: null, points: null },
  { id: 'coordinate-meals', title: 'Coordinate meals', track: 'Planning', level: null, points: null },
  { id: 'coordinate-tools', title: 'Coordinate tools', track: 'Planning', level: null, points: null },
  { id: 'coordinate-parts', title: 'Coordinate parts', track: 'Planning', level: null, points: null },
  { id: 'fire-restrictions', title: 'Call the forest office for fire restrictions', track: 'Safety', level: null, points: null },
  { id: 'spotting', title: 'Spotting', track: 'Driving', level: null, points: null },
  { id: 'comms', title: 'Carrying comms', track: 'Safety', level: null, points: null },
  { id: 'snow-wheeling', title: 'Snow wheeling', track: 'Driving', level: null, points: null },
  { id: 'wrenching-tools', title: 'Wrenching and tools', track: 'Wrenching', level: null, points: null },
  { id: 'camp-food', title: 'Camp food', track: 'Camping', level: null, points: null },
];

// Points a driver needs to be "Rubicon ready". Jon sets this number. null = progress bar uses the total of all classes.
export const RUBICON_READY_POINTS: number | null = null;
