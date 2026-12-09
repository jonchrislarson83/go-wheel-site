import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../src/lib/calc/drivetrain.js';
import tx from '../src/data/drivetrain/transmissions.js';
import tc from '../src/data/drivetrain/transfer-cases.js';

test('every published record has verified ratios and at least one source', () => {
  for (const t of [...tx, ...tc]) { assert.equal(t.ratioVerification, 'verified', t.id); assert.ok(t.ratioSources.length > 0, t.id); }
});
test('ids are unique', () => { const ids = [...tx, ...tc].map(t => t.id); assert.equal(new Set(ids).size, ids.length); });
test('forward ratios are positive and strictly descending', () => {
  for (const t of tx) { for (let i = 0; i < t.forwardRatios.length; i++) assert.ok(t.forwardRatios[i] > 0, t.id); for (let i = 1; i < t.forwardRatios.length; i++) assert.ok(t.forwardRatios[i] < t.forwardRatios[i - 1], t.id + ' not descending'); }
});
test('transfer case ranges: single cases start at 1; combos have compound = A*B', () => {
  for (const t of tc) { assert.ok(t.ranges[0].ratio === 1, t.id); }
  for (const t of tc.filter(t => t.kind === 'combo')) { const [a, b] = t.stages; assert.ok(Math.abs(t.ranges[3].ratio - a * b) < 1e-9, t.id); assert.equal(t.ranges.length, 4); }
});
test('Atlas 4-speed has 4 distinct shift states, manufacturer compound stored as listed', () => {
  const a = D.getTransferCase('atlas4-1_5'); assert.deepEqual(a.ranges.map(r => r.ratio), [1, 1.5, 2.72, 4.08]);
  const b = D.getTransferCase('atlas4-4_3'); assert.equal(b.ranges[3].ratio, 11.69);
  const c = D.getTransferCase('combo-np231-np231'); assert.deepEqual(c.ranges.map(r => r.label).length, 4); assert.equal(c.ranges[1].ratio, c.ranges[2].ratio);
});
test('combos match the acceptance examples (with corrected NP203 2.01)', () => {
  const r = id => D.getTransferCase(id).ranges[3].ratio;
  assert.ok(Math.abs(r('combo-np231-np231') - 7.3984) < 1e-9);
  assert.ok(Math.abs(r('combo-np231-dana300') - 7.1264) < 1e-9);
  assert.ok(Math.abs(r('combo-np231-np205') - 5.3312) < 1e-9);
  assert.ok(Math.abs(r('combo-np203-np205') - 2.01 * 1.96) < 1e-9);
});
test('vehicle filter: JL 2020 gets 850RE, not the W5A580', () => {
  const ids = D.transmissionsForVehicle('Jeep', 'Wrangler JL', 2020).map(x => x.tx.id);
  assert.ok(ids.includes('850re')); assert.ok(!ids.includes('w5a580'));
});
test('vehicle filter: JK 2012 gets W5A580, 42RLE excluded (2007-2011 only)', () => {
  const ids = D.transmissionsForVehicle('Jeep', 'Wrangler JK', 2012).map(x => x.tx.id);
  assert.ok(ids.includes('w5a580')); assert.ok(!ids.includes('42rle'));
  assert.ok(D.transmissionsForVehicle('Jeep', 'Wrangler JK', 2009).map(x => x.tx.id).includes('42rle'));
});
test('candidates are hidden unless requested', () => {
  const v = D.transmissionsForVehicle('Jeep', 'Wrangler TJ/LJ', null, false).map(x => x.tx.id);
  const c = D.transmissionsForVehicle('Jeep', 'Wrangler TJ/LJ', null, true);
  assert.ok(c.length >= v.length); assert.ok(c.some(x => x.status === 'candidate'));
  assert.ok(D.transmissionsForVehicle('Jeep', 'Wrangler TJ/LJ', null, false).every(x => x.status === 'verified'));
});
test('Toyota Tacoma 2018 gets RC manual and not R155F', () => {
  const ids = D.transmissionsForVehicle('Toyota', 'Tacoma', 2018).map(x => x.tx.id);
  assert.ok(ids.includes('rc62f')); assert.ok(!ids.includes('r155f'));
});
test('alphabetical search independent of vehicle', () => {
  assert.ok(D.searchTransmissions('545').some(t => t.id === '545rfe'));
  const names = D.allTransmissions().map(t => t.name); assert.deepEqual(names, [...names].sort((a, b) => new Intl.Collator('en', { numeric: true, sensitivity: 'base' }).compare(a, b)));
});
test('45RFE offers the alternate 2nd prime gear separately; custom transmission parses gears', () => {
  assert.ok(D.gearOptions(D.getTransmission('45rfe')).some(g => g.alt && g.ratio === 1.5));
  assert.deepEqual(D.customTransmission('4.5, 2.7 1.0').forwardRatios, [4.5, 2.7, 1]);
});
test('make/model/year lists', () => {
  assert.ok(D.makes(false).includes('Jeep')); assert.ok(D.modelsFor('Jeep', false).includes('Wrangler JL'));
  assert.ok(D.yearsFor('Jeep', 'Wrangler JK').includes(2012));
});
