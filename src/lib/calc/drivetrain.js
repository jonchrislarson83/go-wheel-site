// Shared drivetrain helpers for the gearing, RPM and crawl calculators. Only records with verified ratios are in the data modules.
import transmissions from '../../data/drivetrain/transmissions.js';
import transferCases from '../../data/drivetrain/transfer-cases.js';
import { twoStageRanges } from './math.js';

export const CURRENT_YEAR = 2026;
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
export const byName = (a, b) => collator.compare(a.name, b.name);

export const allTransmissions = () => [...transmissions].sort(byName);
export const getTransmission = (id) => transmissions.find(t => t.id === id) || null;
export const allTransferCases = () => transferCases;
export const getTransferCase = (id) => transferCases.find(t => t.id === id) || null;

const yearsOk = (a, y) => !a.years || (y >= a.years[0] && y <= (a.years[1] ?? CURRENT_YEAR));

/** make -> sorted models -> year range, from application records. Candidate (unverified) mappings only count when includeCandidates is true. */
export function vehicleTree(includeCandidates = false) {
  const tree = {};
  for (const t of transmissions) for (const a of t.applications) {
    if (a.status !== 'verified' && !includeCandidates) continue;
    const m = (tree[a.make] ||= {});
    const e = (m[a.model] ||= { years: null });
    if (a.status === 'verified' && a.years) {
      const hi = a.years[1] ?? CURRENT_YEAR;
      e.years = e.years ? [Math.min(e.years[0], a.years[0]), Math.max(e.years[1], hi)] : [a.years[0], hi];
    }
  }
  return tree;
}
export const makes = (inc) => Object.keys(vehicleTree(inc)).sort(collator.compare);
export const modelsFor = (make, inc) => Object.keys(vehicleTree(inc)[make] || {}).sort(collator.compare);
/** Years that appear in a verified application range for this model. */
export function yearsFor(make, model) {
  const years = new Set();
  for (const t of transmissions) for (const a of t.applications)
    if (a.status === 'verified' && a.make === make && a.model === model && a.years) for (let y = a.years[0]; y <= (a.years[1] ?? CURRENT_YEAR); y++) years.add(y);
  return [...years].sort((a, b) => a - b);
}
/** Transmissions mapped to a make/model (and optional verified year). Returns [{tx, status}] where status is verified or candidate. */
export function transmissionsForVehicle(make, model, year, includeCandidates = false) {
  const out = [];
  for (const t of transmissions) {
    let best = null;
    for (const a of t.applications) {
      if (a.make !== make || a.model !== model) continue;
      if (a.status !== 'verified' && !includeCandidates) continue;
      if (year && a.status === 'verified' && !yearsOk(a, year)) continue;
      if (year && a.status !== 'verified' && a.years && !yearsOk(a, year)) continue;
      if (!best || (a.status === 'verified' && best.status !== 'verified')) best = a;
    }
    if (best) out.push({ tx: t, status: best.status, app: best });
  }
  return out.sort((a, b) => (a.status === b.status ? byName(a.tx, b.tx) : a.status === 'verified' ? -1 : 1));
}
const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
/** Searchable alphabetical list (independent of vehicle). Matches the name, id, type and any aliases, ignoring spaces and hyphens (so "AX-15" finds the AX15). */
export function searchTransmissions(q) {
  const s = norm(q);
  return allTransmissions().filter(t => !s || [t.name, t.id, t.type, ...(t.aliases || [])].some(x => norm(x).includes(s)));
}

/** Selectable gears for a transmission: each forward gear, plus optional alternate gears (e.g. 45RFE/545RFE 2nd prime). */
export function gearOptions(tx) {
  const ord = n => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);
  const opts = tx.forwardRatios.map((r, i) => ({ id: 'g' + i, label: `${ord(i + 1)}: ${r}`, ratio: r, forward: i + 1 }));
  for (const a of tx.altRatios || []) opts.push({ id: 'alt' + a.gear, label: `${a.label}: ${a.ratio}`, ratio: a.ratio, forward: a.gear, alt: true });
  if (tx.reverseRatio) opts.push({ id: 'rev', label: `Reverse: ${tx.reverseRatio}`, ratio: tx.reverseRatio, reverse: true });
  return opts;
}
export function customTransmission(ratiosText) {
  const r = String(ratiosText || '').split(/[\s,;]+/).map(parseFloat).filter(x => Number.isFinite(x) && x > 0);
  return { id: 'custom', name: 'Custom transmission', type: 'custom', forwardRatios: r, reverseRatio: null, altRatios: [], ratioSources: [], ratioNotes: 'Entered by you.' };
}

/** Ranges for a transfer case record. */
export const tcRanges = (tc) => tc.ranges.map((r, i) => ({ id: 'r' + i, label: r.label, ratio: r.ratio }));
export function customTransferCase(a, b) {
  const s = twoStageRanges(a, b);
  return { id: 'custom', name: 'Custom two-stage', kind: 'combo', ranges: s, stages: [a, b], ratioSources: [], ratioNotes: 'Entered by you: High, A, B, and compound A x B (the compound range is not multiplied again).' };
}
export const TC_GROUPS = [['single', 'Single transfer cases'], ['doubler', 'Atlas 4-speed (manufacturer-listed ranges)'], ['combo', 'Two-case combinations (math only)']];
