/** @mc-source  Centrifuge: idle ↔ spinning — the rotor winds up, its tube slots spin and the rim opens into a speed arc. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const slots = 'M 12 6 L 12 9 M 18 12 L 15 12 M 12 18 L 12 15 M 6 12 L 9 12';

export default registerMorpCon(defineMorpCon({
  name: 'centrifuge',
  title: 'Centrifuge',
  category: 'lab',
  tier: 'paid',
  tags: ['centrifuge', 'spin', 'sample', 'lab', 'separate'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: {
    rim: { d: arc(12, 12, 9, -90, 270), spinning: { d: arc(12, 12, 9, -90, 180) } },
    slots: { d: slots, spinning: { rotate: 45 } },
    hub: { d: circle(12, 12, 0.5), fill: 1 },
  },
  loops: {
    spinning: (t) => ({ rim: { rotate: t * 0.5 }, slots: { rotate: t * 0.5 } }),
  },
  transitions: {
    'idle>spinning': { rim: { span: 0.7, ease: 'out' }, slots: { span: 0.9, ease: 'outBack' } },
    'spinning>idle': { rim: { span: 0.7 }, slots: { span: 0.8 } },
  },
}));
