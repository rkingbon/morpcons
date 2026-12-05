/** @mc-source  Scooter: locked ↔ unlocked — the kickstand folds up under the deck and the handlebar light switches on with a beam. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'scooter',
  title: 'Scooter',
  category: 'vehicles',
  tier: 'free',
  tags: ['scooter', 'e-scooter', 'kick', 'rental', 'micromobility'],
  states: ['locked', 'unlocked'],
  duration: 540,
  parts: {
    rearW: { d: circle(5, 18, 2.5) },
    frontW: { d: circle(19, 18, 2.5) },
    deck: { d: line(5, 14, 17.6, 14) },
    stem: { d: line(19, 18, 16, 4.5) },
    bar: { d: line(13.5, 4.5, 16, 4.5) },
    stand: { d: line(10, 14, 8.5, 19.5), origin: [10, 14], unlocked: { d: line(10, 14, 14, 14) } },
    lamp: { d: circle(18.2, 8, 0.9), fill: 1, origin: [18.2, 8], opacity: 0, scale: 0.3, unlocked: { opacity: 1, scale: 1 } },
    beamA: { d: line(19.5, 7, 19.5, 7), opacity: 0, unlocked: { d: line(20.3, 6.8, 22, 5.8), opacity: 1 } },
    beamB: { d: line(19.8, 9.5, 19.8, 9.5), opacity: 0, unlocked: { d: line(20.3, 9.2, 22, 10.2), opacity: 1 } },
  },
  transitions: {
    'locked>unlocked': {
      stand: { span: 0.5, ease: 'outBack' },
      lamp: { delay: 0.35, span: 0.4, pop: 0.3 },
      beamA: { delay: 0.5, span: 0.5, ease: 'out' }, beamB: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'unlocked>locked': { beamA: { span: 0.35 }, beamB: { span: 0.35 }, lamp: { span: 0.4 }, stand: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
