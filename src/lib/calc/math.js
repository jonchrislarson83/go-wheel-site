// Pure calculator math. No DOM, no data. Unrounded results; round only when displaying.
// Used by src/scripts/calc-app.js and tested by tests/calc-math.test.mjs (node --test tests).
export const MM_PER_IN = 25.4;

const num = (v) => (typeof v === 'number' ? v : parseFloat(v));
export const pos = (v) => Number.isFinite(v) && v > 0;

/** Tire size text to parts. Accepts metric 285/70R17, flotation 35x12.5R17, or a plain diameter like 33. Returns null if unreadable. */
export function parseTire(text) {
  const s = String(text ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/×/g, 'x');
  let m = s.match(/^(?:lt|p)?(\d{3})\/(\d{2,3})(?:z)?r?(\d{2}(?:\.\d)?)$/);
  if (m) {
    const widthMm = +m[1], aspect = +m[2], rim = +m[3];
    return { kind: 'metric', widthMm, aspect, rim, diameterIn: metricDiameter(rim, widthMm, aspect) };
  }
  m = s.match(/^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)(?:r|-)?(\d+(?:\.\d+)?)$/);
  if (m) {
    const diameterIn = +m[1], widthIn = +m[2], rim = +m[3];
    return { kind: 'flotation', diameterIn, widthIn, widthMm: widthIn * MM_PER_IN, rim, aspect: flotationAspect(diameterIn, rim, widthIn * MM_PER_IN) };
  }
  m = s.match(/^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)$/);
  if (m) return { kind: 'flotation', diameterIn: +m[1], widthIn: +m[2], widthMm: +m[2] * MM_PER_IN, rim: null, aspect: null };
  m = s.match(/^(\d+(?:\.\d+)?)(?:in|")?$/);
  if (m) return { kind: 'diameter', diameterIn: +m[1], widthMm: null, rim: null, aspect: null };
  return null;
}
/** Metric diameter (in) = rim + 2 * width mm * aspect% / 25.4 */
export const metricDiameter = (rimIn, widthMm, aspectPct) => rimIn + (2 * widthMm * aspectPct / 100) / MM_PER_IN;
/** Aspect ratio (%) for a flotation size: (diameter - rim) * 25.4 / 2 / width mm * 100 */
export const flotationAspect = (diameterIn, rimIn, widthMm) => ((diameterIn - rimIn) * MM_PER_IN / 2) / widthMm * 100;
/** Rolling diameter in inches: a measured value wins over the nominal size. */
export function tireDiameter(sizeText, measuredIn) {
  const m = num(measuredIn);
  if (pos(m)) return m;
  const p = parseTire(sizeText);
  return p && pos(p.diameterIn) ? p.diameterIn : NaN;
}
export const sidewallMm = (diameterIn, rimIn) => (diameterIn - rimIn) * MM_PER_IN / 2;
export const circumferenceIn = (d) => Math.PI * d;
export const revsPerMile = (d) => 63360 / (Math.PI * d);

/** Gear ratio that restores the original feel: original axle * proposed diameter / original diameter. */
export const restorationRatio = (origAxle, origDia, newDia) => origAxle * newDia / origDia;
/** A ratio referenced back to the original tire: axle * original diameter / proposed diameter. */
export const effectiveAxleRatio = (axle, origDia, newDia) => axle * origDia / newDia;

/** Overall mechanical reduction. Any number of multiplying stages (gear, transfer range, axle, reduction box). */
export const overallRatio = (...stages) => stages.reduce((a, b) => a * b, 1);
/** RPM = mph * 1056 * overall / (pi * diameter in). */
export const rpmAtMph = (mph, overall, diaIn) => mph * 1056 * overall / (Math.PI * diaIn);
/** Road speed (mph) at an engine RPM. */
export const mphAtRpm = (rpm, overall, diaIn) => rpm * Math.PI * diaIn / (1056 * overall);
/** Theoretical tractive force per unit engine torque, lbf per lb-ft: overall * 12 / rolling radius (in). Ignores efficiency, converter and slip. */
export const tractiveLbfPerLbFt = (overall, diaIn) => overall * 12 / (diaIn / 2);
/** Same idea in SI: N per N*m. */
export const tractiveNPerNm = (overall, diaIn) => overall / (diaIn * MM_PER_IN / 1000 / 2);

/** Two-stage (doubler) ranges: high 1, A, B, and compound A*B. A compound range is NOT multiplied again. */
export function twoStageRanges(a, b) {
  return [
    { label: 'High', ratio: 1 },
    { label: 'Stage A low', ratio: a },
    { label: 'Stage B low', ratio: b },
    { label: 'Compound A x B', ratio: a * b },
  ];
}

/** Speedometer: actual speed / indicated speed. Wheel-speed sensor: only tire diameter matters. */
export const speedoWheelFactor = (origDia, newDia) => newDia / origDia;
/** Sensor on a shaft upstream of the axle: tire ratio * original axle / new axle, times (original / new) gearing between sensor and axle (1 in high range). */
export const speedoShaftFactor = (origDia, newDia, origAxle, newAxle, origUpstream = 1, newUpstream = 1) =>
  (newDia / origDia) * (origAxle * origUpstream) / (newAxle * newUpstream);
/** Signed errors for a factor f = actual / indicated. Denominators are explicit. */
export function speedoErrors(f) {
  return {
    indicatedOverActualPct: (1 / f - 1) * 100, // (indicated - actual) / actual
    actualOverIndicatedPct: (f - 1) * 100,     // (actual - indicated) / indicated
    odometerPer100ActualMiles: 100 / f,        // what the odometer shows after 100 real miles
  };
}

/** Camping power. Battery-side Wh for one load: load Wh / efficiency (applied once). */
export function loadWhPerDay(d) {
  const eff = (pos(d.efficiencyPct) ? d.efficiencyPct : 100) / 100;
  let wh = 0;
  if (d.kind === 'measured') wh = num(d.measuredWh) || 0;
  else if (d.kind === 'duty') wh = (num(d.watts) || 0) * (num(d.dutyPct) || 0) / 100 * (num(d.hours) || 0);
  else if (d.kind === 'heater') wh = (num(d.startWh) || 0) * (num(d.starts) || 0) + (num(d.watts) || 0) * (num(d.hours) || 0);
  else wh = (num(d.watts) || 0) * (num(d.hours) || 0);
  return wh / eff;
}
/** usable Wh = capacity * max(0, start - reserve) (fractions of rated capacity). */
export const usableWh = (capWh, startPct, reservePct) => capWh * Math.max(0, startPct / 100 - reservePct / 100);
/** Smallest rated capacity that covers tripWh with the given start/reserve, or Infinity when start <= reserve. */
export function minCapacityWh(tripWh, startPct, reservePct) {
  const f = startPct / 100 - reservePct / 100;
  return f > 0 ? tripWh / f : Infinity;
}
