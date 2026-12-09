import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../src/lib/calc/math.js';
const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test('overall ratio 4.71 * 4.88 * 4 = 91.9392', () => close(M.overallRatio(4.71, 4.88, 4), 91.9392));
test('compound ranges: NP231/NP231 7.3984, NP231/Dana300 7.1264, NP203/NP205 3.92 (2.0 nominal), NP231/NP205 5.3312', () => {
  close(M.twoStageRanges(2.72, 2.72)[3].ratio, 7.3984);
  close(M.twoStageRanges(2.72, 2.62)[3].ratio, 7.1264);
  close(M.twoStageRanges(2, 1.96)[3].ratio, 3.92);
  close(M.twoStageRanges(2.72, 1.96)[3].ratio, 5.3312);
});
test('compound range is not multiplied twice: 4 distinct states 1, A, B, A*B', () => {
  const r = M.twoStageRanges(2.72, 2.72);
  assert.equal(r.length, 4);
  assert.equal(r[1].ratio, 2.72); assert.equal(r[2].ratio, 2.72); close(r[3].ratio, 7.3984);
  close(M.overallRatio(4.0, r[3].ratio, 4.1), 4.0 * 7.3984 * 4.1);
});
test('restoration ratio 33 to 37 on 3.73 = 4.18212...', () => close(M.restorationRatio(3.73, 33, 37), 3.73 * 37 / 33));
test('effective axle ratio', () => close(M.effectiveAxleRatio(4.56, 33, 37), 4.56 * 33 / 37));
test('285/70R17 nominal diameter = 32.70866...', () => close(M.parseTire('285/70R17').diameterIn, 17 + 2 * 285 * 0.70 / 25.4));
test('285/70R17 value', () => close(M.parseTire('285/70R17').diameterIn, 32.70866141732283, 1e-9));
test('flotation parse and aspect', () => {
  const p = M.parseTire('35x12.5R17');
  close(p.diameterIn, 35); close(p.widthMm, 12.5 * 25.4);
  close(p.aspect, (35 - 17) * 25.4 / 2 / (12.5 * 25.4) * 100);
  assert.equal(M.parseTire('garbage'), null);
});
test('metric -> flotation -> metric round trip', () => {
  const m = M.parseTire('285/70R17');
  close(M.flotationAspect(m.diameterIn, 17, 285), 70, 1e-9);
});
test('measured diameter overrides nominal', () => { close(M.tireDiameter('285/70R17', 32.1), 32.1); close(M.tireDiameter('285/70R17', ''), 32.70866141732283); assert.ok(Number.isNaN(M.tireDiameter('x', ''))); });
test('rpm formula and inverse', () => {
  const o = 3.73 * 1.0, d = 33;
  close(M.rpmAtMph(65, o, d), 65 * 1056 * o / (Math.PI * d));
  close(M.mphAtRpm(M.rpmAtMph(65, o, d), o, d), 65);
});
test('speed at RPM', () => close(M.mphAtRpm(1000, 91.9392, 35), 1000 * Math.PI * 35 / (1056 * 91.9392)));
test('tractive per unit torque', () => close(M.tractiveLbfPerLbFt(10, 34), 10 * 12 / 17));
test('speedo wheel factor', () => close(M.speedoWheelFactor(31, 35), 35 / 31));
test('speedo shaft factor with axle change: tire ratio * original axle / new axle', () => {
  close(M.speedoShaftFactor(31, 35, 3.73, 4.88), 35 / 31 * 3.73 / 4.88);
  // transmission gear never enters, and a regear that restores the tire ratio gives 1
  close(M.speedoShaftFactor(31, 35, 3.73, 3.73 * 35 / 31), 1);
  // wheel sensor ignores axle
  close(M.speedoWheelFactor(31, 35), 35 / 31);
});
test('speedo shaft factor with different transfer reduction', () => close(M.speedoShaftFactor(33, 33, 4.1, 4.1, 1, 2.72), 1 / 2.72));
test('speedo errors use explicit denominators', () => {
  const e = M.speedoErrors(1.1);
  close(e.actualOverIndicatedPct, 10); close(e.indicatedOverActualPct, (1 / 1.1 - 1) * 100); close(e.odometerPer100ActualMiles, 100 / 1.1);
});
test('power: 1000 Wh, 100% start, 20% reserve, 100 Wh/day = 8 days', () => {
  const u = M.usableWh(1000, 100, 20); close(u, 800); close(u / 100, 8);
});
test('power: reserve above start gives zero usable, min capacity Infinity', () => { close(M.usableWh(1000, 20, 50), 0); assert.equal(M.minCapacityWh(100, 20, 50), Infinity); });
test('power: efficiency divides once', () => close(M.loadWhPerDay({ kind: 'std', watts: 100, hours: 5, efficiencyPct: 80 }), 500 / 0.8));
test('power: fridge duty cycle, measured, heater', () => {
  close(M.loadWhPerDay({ kind: 'duty', watts: 60, dutyPct: 40, hours: 24, efficiencyPct: 100 }), 60 * 0.4 * 24);
  close(M.loadWhPerDay({ kind: 'measured', measuredWh: 300, efficiencyPct: 85 }), 300 / 0.85);
  close(M.loadWhPerDay({ kind: 'heater', startWh: 25, starts: 2, watts: 20, hours: 8, efficiencyPct: 100 }), 25 * 2 + 160);
});
test('min capacity accounts for start and reserve', () => close(M.minCapacityWh(800, 100, 20), 1000));
test('zero and invalid inputs', () => { assert.ok(!M.pos(0)); assert.ok(!M.pos(NaN)); assert.ok(Number.isNaN(M.tireDiameter('', 'abc'))); close(M.loadWhPerDay({ kind: 'std', watts: 'x', hours: 3 }), 0); });
