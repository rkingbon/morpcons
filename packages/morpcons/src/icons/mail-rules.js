/** @mc-source  Mail Rules: idle ↔ sorted — the incoming envelope splits in two and each half follows a branch of the fork into its own tray. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const O = [12, 5];
const env = (x) => ({ origin: O, sorted: { x, y: 9.8, scale: 0.72 } });

export default registerMorpCon(defineMorpCon({
  name: 'mail-rules',
  title: 'Mail Rules',
  category: 'inbox',
  tier: 'paid',
  tags: ['mail rules', 'filters', 'sort', 'automation', 'route', 'inbox rules'],
  states: ['idle', 'sorted'],
  duration: 700,
  parts: {
    trayL: { d: poly([2, 17], [2, 21], [10, 21], [10, 17]) },
    trayR: { d: poly([14, 17], [14, 21], [22, 21], [22, 17]) },
    forkL: { d: 'M 12 10 C 12 13 6 12.5 6 15', sorted: { draw: 0, opacity: 0 } },
    forkR: { d: 'M 12 10 C 12 13 18 12.5 18 15', sorted: { draw: 0, opacity: 0 } },
    headL: { d: poly([4.3, 13.5], [6, 15.2], [7.7, 13.5]), sorted: { opacity: 0, y: 2 } },
    headR: { d: poly([16.3, 13.5], [18, 15.2], [19.7, 13.5]), sorted: { opacity: 0, y: 2 } },
    bodyA: { d: rect(8, 2, 8, 6, 1.2), ...env(-6) },
    flapA: { d: poly([8, 3.2], [12, 5.6], [16, 3.2]), ...env(-6) },
    bodyB: { d: rect(8, 2, 8, 6, 1.2), opacity: 0, ...env(6), sorted: { x: 6, y: 9.8, scale: 0.72, opacity: 1 } },
    flapB: { d: poly([8, 3.2], [12, 5.6], [16, 3.2]), opacity: 0, sorted: { x: 6, y: 9.8, scale: 0.72, opacity: 1 }, origin: O },
  },
  transitions: {
    'idle>sorted': {
      headL: { span: 0.35 },
      headR: { span: 0.35 },
      forkL: { delay: 0.2, span: 0.5 },
      forkR: { delay: 0.2, span: 0.5 },
      bodyA: { span: 0.85, ease: 'inOut' },
      flapA: { span: 0.85, ease: 'inOut' },
      bodyB: { delay: 0.1, span: 0.85, ease: 'inOut' },
      flapB: { delay: 0.1, span: 0.85, ease: 'inOut' },
      trayL: { delay: 0.8, span: 0.2, hop: -0.6 },
      trayR: { delay: 0.85, span: 0.15, hop: -0.6 },
    },
    'sorted>idle': {
      bodyA: { span: 0.7 },
      flapA: { span: 0.7 },
      bodyB: { span: 0.7 },
      flapB: { span: 0.7 },
      forkL: { delay: 0.45, span: 0.55, ease: 'out' },
      forkR: { delay: 0.45, span: 0.55, ease: 'out' },
      headL: { delay: 0.7, span: 0.3, ease: 'out' },
      headR: { delay: 0.7, span: 0.3, ease: 'out' },
    },
  },
}));
