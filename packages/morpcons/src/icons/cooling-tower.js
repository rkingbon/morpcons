/** @mc-source  Cooling Tower: idle ↔ steaming — an open-topped hyperboloid tower; a puffy steam cloud billows up out of the opening. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const left = 'M 6 20 C 6.5 17 8.5 15.5 8.5 13 C 8.5 10.5 8 9 7.5 7';
const right = 'M 18 20 C 17.5 17 15.5 15.5 15.5 13 C 15.5 10.5 16 9 16.5 7';
const lip = 'M 7.5 7 A 4.5 1.4 0 0 1 16.5 7 A 4.5 1.4 0 0 1 7.5 7';
const cloud = 'M 9 5.6 C 7 5.6 6.8 3.2 8.8 3.2 C 9.2 1.2 12.4 1 13 2.8 C 15 2.4 16.8 4.6 15 5.6 Z';

export default registerMorpCon(defineMorpCon({
  name: 'cooling-tower',
  title: 'Cooling Tower',
  category: 'architecture',
  tier: 'paid',
  tags: ['cooling', 'tower', 'power', 'plant', 'energy', 'industry'],
  states: ['idle', 'steaming'],
  duration: 620,
  parts: {
    ground: { d: line(3, 20, 21, 20) },
    left: { d: left },
    right: { d: right },
    lip: { d: lip },
    cloud: { d: cloud, origin: [12, 6], scale: 0.2, opacity: 0, steaming: { scale: 1, opacity: 1 } },
  },
  loops: {
    steaming: (t) => ({ cloud: { y: -0.5 * (1 + Math.sin(t / 380)), opacity: 0.85 + 0.15 * Math.cos(t / 380) } }),
  },
  transitions: {
    'idle>steaming': { cloud: { span: 0.8, ease: 'outBack' } },
    'steaming>idle': { cloud: { span: 0.55, ease: 'in' } },
  },
}));
