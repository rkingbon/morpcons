/** @mc-source  Ant: idle ↔ carrying — a crumb rises onto the ant's back and the legs step in a walking cycle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, poly } from '../shapes.js';

// Side view facing right: abdomen, thorax, head in a row.
const abdomen = blob(ellipsePts(6.2, 15, 3.4, 2.5, 10));
const thorax = blob(ellipsePts(11.6, 15, 1.9, 1.5, 8));
const head = circle(16, 13.6, 2.1);
const legDefs = [
  [[10.6, 16.2], [8.6, 18.2], [7.8, 20.6]],
  [[11.6, 16.4], [12, 18.4], [11.6, 20.6]],
  [[12.6, 16.2], [14.6, 18.2], [15.6, 20.6]],
];
const crumb = blob([[10, 8.4], [12.6, 7.6], [14, 9.6], [12.4, 11.4], [9.8, 10.8]]);

export default registerMorpCon(defineMorpCon({
  name: 'ant',
  title: 'Ant',
  category: 'creatures',
  tier: 'paid',
  tags: ['ant', 'insect', 'colony', 'work', 'carry'],
  states: ['idle', 'carrying'],
  duration: 560,
  parts: {
    abdomen: { d: abdomen },
    thorax: { d: thorax },
    head: { d: head },
    eye: { d: circle(16.8, 13.2, 0.5), fill: 1 },
    antenna: { d: poly([16.8, 11.6], [17.8, 8.8], [20.2, 8]), origin: [16.8, 11.6], carrying: { rotate: 14 } },
    crumb: { d: crumb, origin: [11.8, 11.4], scale: 0, y: 3, carrying: { scale: 1, y: 0 } },
    ...Object.fromEntries(legDefs.map((pts, i) => [`leg${i}`, { d: poly(...pts), origin: pts[0] }])),
  },
  transitions: {
    'idle>carrying': {
      crumb: { span: 0.75, ease: 'outBack' },
      antenna: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'carrying>idle': { crumb: { span: 0.6, ease: 'in' }, antenna: { span: 0.6 } },
  },
  loops: {
    carrying: (t) => {
      const s = Math.sin(t / 110) * 14;
      const bob = { y: Math.abs(Math.sin(t / 110)) * -0.3 };
      return { leg0: { rotate: s }, leg1: { rotate: -s }, leg2: { rotate: s }, crumb: bob };
    },
  },
}));
