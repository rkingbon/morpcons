/** @mc-source  Mail closed ↔ open — the flap swings up over the top and the rim drops into the inner fold. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mail',
  title: 'Mail',
  category: 'communication',
  tier: 'free',
  tags: ['mail', 'email', 'envelope', 'inbox', 'letter', 'open', 'closed', 'message'],
  states: ['closed', 'open'],
  duration: 520,
  parts: {
    body: {
      d: 'M 2 5 L 2 17 A 2 2 0 0 0 4 19 L 20 19 A 2 2 0 0 0 22 17 L 22 5',
      open: { d: 'M 2 10 L 2 18 A 2 2 0 0 0 4 20 L 20 20 A 2 2 0 0 0 22 18 L 22 10' },
    },
    rim: { d: poly([2, 5], [12, 5], [22, 5]), open: { d: poly([2, 10], [12, 15.5], [22, 10]) } },
    flap: { d: poly([2, 5], [12, 12], [22, 5]), open: { d: poly([2, 10], [12, 3], [22, 10]) } },
  },
  timing: { flap: { ease: 'outBack' } },
  transitions: {
    'closed>open': { rim: { delay: 0.15, span: 0.85 } },
    'open>closed': { flap: { ease: 'inOut' }, rim: { span: 0.8 } },
  },
}));
