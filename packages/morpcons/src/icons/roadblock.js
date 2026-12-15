/** @mc-source  Blocked: open ↔ blocked — the striped barrier arm swings down off its post and lands across the road. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const H = [19, 15];
const arm = { origin: H, rotate: 76, blocked: { rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'roadblock',
  title: 'Blocked',
  category: 'alerts',
  tier: 'paid',
  tags: ['blocked', 'roadblock', 'blocker', 'impediment', 'stuck', 'dependency'],
  states: ['open', 'blocked'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: rect(6.5, 13.5, 14, 3, 1), fill: 1, maskWidth: 2.4, ...arm },
    roadL: { d: line(5, 21, 9.5, 5), mask: 'm' },
    roadR: { d: line(17, 21, 13.5, 5), mask: 'm' },
    lane: { d: 'M 11 21 L 11.1 18.5 M 11.2 15.5 L 11.3 13 M 11.4 10 L 11.5 8', mask: 'm' },
    post: { d: line(21, 13, 21, 21) },
    bar: { d: rect(6.5, 13.5, 14, 3, 1), ...arm },
    stripes: { d: 'M 8.5 16.5 L 10.5 13.5 M 12 16.5 L 14 13.5 M 15.5 16.5 L 17.5 13.5', ...arm },
  },
  timing: {
    m: { span: 0.75, ease: 'spring' },
    bar: { span: 0.75, ease: 'spring' },
    stripes: { span: 0.75, ease: 'spring' },
  },
  transitions: {
    'blocked>open': { m: { span: 0.6, ease: 'inOut' }, bar: { span: 0.6, ease: 'inOut' }, stripes: { span: 0.6, ease: 'inOut' } },
  },
}));
