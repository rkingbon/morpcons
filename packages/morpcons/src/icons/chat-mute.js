/** @mc-source  Mute Chat: unmuted ↔ muted — the bell in the bubble rings once, then a slash cuts through both. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const bell = 'M 9 11.5 L 9 9 A 3 3 0 0 1 15 9 L 15 11.5 L 16 12.5 L 8 12.5 Z';
const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'chat-mute',
  title: 'Mute Chat',
  category: 'messaging',
  tier: 'paid',
  tags: ['mute chat', 'silence', 'notifications off', 'conversation', 'quiet', 'group'],
  states: ['unmuted', 'muted'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, muted: { draw: 1 } },
    bubble: { d: bubble, origin: [12, 10], mask: 'gap' },
    bell: { d: bell, origin: [12, 6], mask: 'gap' },
    clapper: { d: 'M 11 14.5 A 1.2 1.2 0 0 0 13 14.5', origin: [12, 6], mask: 'gap' },
    slash: { d: slash, draw: 0, muted: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'unmuted>muted': { slash: { delay: 0.2, span: 0.8 }, gap: { delay: 0.2, span: 0.8 } },
    'muted>unmuted': {
      slash: { span: 0.45 },
      gap: { span: 0.45 },
      bell: { delay: 0.2, span: 0.8, wiggle: 16 },
      clapper: { delay: 0.2, span: 0.8, wiggle: 22 },
    },
  },
}));
