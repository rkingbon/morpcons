/** @mc-source  Alarm Panel: disarmed → home → away — the panel's house indicator swaps from an open door to a dot (someone home) to a padlock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const C = [12, 13];
const show = (s) => ({ origin: C, opacity: 0, scale: 0.5, [s]: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'alarm-panel',
  title: 'Alarm Panel',
  category: 'privacy',
  tier: 'paid',
  tags: ['alarm panel', 'security system', 'arm', 'disarm', 'home alarm', 'keypad'],
  states: ['disarmed', 'home', 'away'],
  duration: 520,
  parts: {
    panel: { d: rect(3.5, 2, 17, 20, 3) },
    roof: { d: poly([7, 10], [12, 5.5], [17, 10]) },
    walls: { d: poly([8.5, 9], [8.5, 16], [15.5, 16], [15.5, 9]) },
    door: { d: poly([10.8, 16], [10.8, 12.5], [13.2, 12.5], [13.2, 16]), origin: [12, 16], disarmed: { opacity: 1, scale: 1 }, opacity: 0, scale: 0.5 },
    dot: { d: circle(12, 12.8, 1.2), fill: 1, ...show('home') },
    lock: { d: rect(10.2, 12.4, 3.6, 2.6, 0.6) + ' M 10.9 12.4 L 10.9 11.6 A 1.1 1.1 0 0 1 13.1 11.6 L 13.1 12.4', ...show('away') },
    keys: { d: circle(8, 19, 0.15) + ' ' + circle(12, 19, 0.15) + ' ' + circle(16, 19, 0.15) },
  },
  timing: { door: { span: 0.55, ease: 'outBack' }, dot: { span: 0.55, ease: 'outBack' }, lock: { span: 0.55, ease: 'outBack' } },
}));
