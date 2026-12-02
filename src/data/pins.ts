// Approximate AREA pins for the trail map: [latitude, longitude]. These are not trailheads.
// To add a pin, add the trail's slug (from trails.ts) and its coordinates.
// Right-click a spot in Google Maps and click the numbers to copy them.
export const pins: Record<string, [number, number]> = {
  'rubicon-trail': [39.0, -120.25],
  'fordyce': [39.33, -120.50],
  'pierce-ohv': [39.336, -120.577],
  'eagle-lakes': [39.38, -120.52],
  'knucklebuster': [38.94, -119.75],
  'el-dorado': [39.24, -119.59],
  'barrett-lake': [38.85, -120.24],
  'sour-grass': [38.32, -120.22],
  'slickrock-trail': [38.475, -120.005],
  'niagara-rim': [38.33, -119.95],
  'deer-valley': [38.55, -119.93],
  'pardoe-trail': [38.5, -120.38],
  'windrock': [36.03, -84.33],
  'carson-river-hot-springs': [38.86, -119.67],
};
