/** @mc-source  Bracket: open → decided — the first-round pairs join, the semifinal line draws through and the winner slot fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bracket',
  title: 'Bracket',
  category: 'games',
  tier: 'paid',
  tags: ['bracket', 'tournament', 'knockout', 'competition'],
  states: ['open', 'decided'],
  duration: 700,
  parts: {
    top: { d: poly([3, 4], [8, 4], [8, 10], [3, 10]) },
    bot: { d: poly([3, 14], [8, 14], [8, 20], [3, 20]) },
    semis: { d: poly([8, 7], [13, 7], [13, 17], [8, 17]), draw: 0, decided: { draw: 1 } },
    final: { d: line(13, 12, 18, 12), draw: 0, decided: { draw: 1 } },
    slot: { d: circle(19.5, 12, 1.5), opacity: 0.35, origin: [19.5, 12], decided: { opacity: 1, fill: 1 } },
  },
  transitions: {
    'open>decided': {
      semis: { span: 0.5, ease: 'inOut' },
      final: { delay: 0.45, span: 0.3, ease: 'out' },
      slot: { delay: 0.7, span: 0.3, pop: 0.5 },
    },
    'decided>open': { slot: { span: 0.3 }, final: { delay: 0.2, span: 0.3 }, semis: { delay: 0.45, span: 0.55 } },
  },
}));
