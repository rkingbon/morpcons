/** @mc-source  Vending Machine: idle ↔ dispensing — one snack drops from the glass window's bottom row into the tray. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const XS = [9, 11.25, 13.5];
const item = (x, y) => line(x, y, x, y + 1.4);

const parts = {
  body: { d: rect(4, 2.5, 16, 19, 2) },
  window: { d: rect(6.5, 4.5, 9.5, 9.5, 1) },
  keys: { d: line(18, 6, 18, 10.5) },
  tray: { d: poly([7.5, 16.6], [7.5, 19.2], [15, 19.2], [15, 16.6]) },
};
XS.forEach((x, i) => {
  parts[`a${i}`] = { d: item(x, 6.6) };
  if (i !== 1) parts[`b${i}`] = { d: item(x, 10.4) };
});
parts.drop = { d: item(XS[1], 10.4), dispensing: { d: line(10.2, 17.3, 12.3, 17.3) } };

export default registerMorpCon(defineMorpCon({
  name: 'vending-machine',
  title: 'Vending Machine',
  category: 'retail',
  tier: 'paid',
  tags: ['vending', 'machine', 'snacks', 'kiosk', 'automatic'],
  states: ['idle', 'dispensing'],
  duration: 700,
  parts,
  timing: { drop: { span: 1, ease: 'in' } },
  transitions: { 'dispensing>idle': { drop: { span: 0.8, ease: 'inOut' } } },
}));
