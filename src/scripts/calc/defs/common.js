// Helpers shared by the six calculator definitions.
import * as M from '../../../lib/calc/math.js';
import { fmt, toNum, field, inp, tirePick, dtFields, tcFields } from '../core.js';

export const BAD = 'Every value needs to be a number above zero.';
export const dia = (txt, meas) => M.tireDiameter(txt, meas);
export const row = (key, label, value, o = {}) => ({ key, label, value, cmp: true, digits: 2, ...o });
export const SPEEDS = [55, 60, 65, 70, 75, 80];
export const R = (label, html, o = {}) => ({ label, html, ...o });
export const num = (id, f, val, o = {}) => inp(id, f, val, { type: 'number', ...o });
export const tire = (id, f, val) => tirePick(id, f, val);
/** Vehicle and drivetrain panel: make, model, generation, transmission, gear (and optionally the transfer case). */
export function vehiclePanel(id, sh, o = {}) {
  return `<div class="cx-g cx-veh">${dtFields(id, sh.dt, { allowTop: true })}</div>${o.tc ? `<div class="cx-g">${tcFields(`${id}-t`, sh.tc, { allowNone: o.allowNone, range: o.range })}</div>` : ''}`;
}
export { fmt, toNum, field };
