/** @mc-source  Restart Required: idle ↔ restart — the power symbol's ring breaks open and turns into a circular arrow as the stem folds into its head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly } from '../shapes.js';

const O = [12, 12.5];

export default registerMorpCon(defineMorpCon({
  name: 'restart',
  title: 'Restart Required',
  category: 'alerts',
  tier: 'paid',
  tags: ['restart', 'reboot', 'restart required', 'update', 'power', 'reload'],
  states: ['idle', 'restart'],
  duration: 720,
  parts: {
    ring: { d: arc(12, 12.5, 8.5, -55, 235), origin: O, restart: { d: arc(12, 12.5, 8.5, -40, 245) } },
    stem: { d: poly([12, 12], [12, 7.5], [12, 3]), origin: O, restart: { d: arcHead(12, 12.5, 8.5, 245, 3.4) } },
  },
  loops: {
    restart: (t) => {
      const r = { rotate: t * 0.12 };
      return { ring: r, stem: r };
    },
  },
  timing: {
    ring: { span: 0.75, ease: 'inOut' },
    stem: { delay: 0.1, span: 0.7, ease: 'inOut' },
  },
}));
