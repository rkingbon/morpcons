/** @mc-source  Smart Speaker: idle ↔ listening — the light ring on top wakes up and its glowing points circle around the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const RX = 6;
const RY = 2.2;
const TY = 5.5;
const top = `M 6 ${TY} A ${RX} ${RY} 0 0 1 18 ${TY} A ${RX} ${RY} 0 0 1 6 ${TY}`;
const light = { d: circle(12, TY, 1.3), fill: 1, origin: [12, TY], opacity: 0, scale: 0, listening: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'smart-speaker',
  title: 'Smart Speaker',
  category: 'audio-video',
  tier: 'paid',
  tags: ['smart', 'speaker', 'assistant', 'voice'],
  states: ['idle', 'listening'],
  duration: 560,
  parts: {
    body: { d: `M 6 ${TY} L 6 19 Q 6 21.5 12 21.5 Q 18 21.5 18 19 L 18 ${TY}` },
    top: { d: top },
    grille: { d: 'M 9 12 L 9 12 M 12 12 L 12 12 M 15 12 L 15 12 M 9 15.5 L 9 15.5 M 12 15.5 L 12 15.5 M 15 15.5 L 15 15.5', listening: { opacity: 0.5 } },
    dot1: { ...light, x: -RX, listening: { opacity: 1, scale: 1, x: -RX } },
    dot2: { ...light, x: RX, listening: { opacity: 1, scale: 1, x: RX } },
  },
  timing: { dot1: { ease: 'outBack' }, dot2: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  loops: {
    listening: (t) => {
      const a = (t / 1400) * Math.PI * 2 + Math.PI;
      return {
        dot1: { x: Math.cos(a) * RX, y: Math.sin(a) * RY },
        dot2: { x: -Math.cos(a) * RX, y: -Math.sin(a) * RY },
      };
    },
  },
}));
