// Approximate AREA pins for the trail map: [latitude, longitude]. These are not trailheads.
// To add a pin, add the trail's slug (from trails.ts) and its coordinates.
// Right-click a spot in Google Maps and click the numbers to copy them.
export const pins: Record<string, [number, number]> = {
  'rubicon-trail': [39.0, -120.25],
  'fordyce': [39.33, -120.48],
  'knucklebuster': [38.94, -119.75],
  'el-dorado': [39.24, -119.59],
  'barrett-lake': [32.69, -116.67],
};
