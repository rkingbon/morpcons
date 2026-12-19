/** @mc-source  Switch Lens: rear ↔ front — the arrows spin half a turn around the lens and the lens dot swaps sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle } from '../shapes.js';

const C = [12, 13.75];
const BODY = 'M 2 9.5 Q 2 7.5 4 7.5 L 7.5 7.5 L 9 5 L 15 5 L 16.5 7.5 L 20 7.5 Q 22 7.5 22 9.5 L 22 18 Q 22 20 20 20 L 4 20 Q 2 20 2 18 Z';
const ARROWS = `${arc(C[0], C[1], 4.6, -40, 80)} ${arcHead(C[0], C[1], 4.6, 80, 2.4)} ${arc(C[0], C[1], 4.6, 140, 260)} ${arcHead(C[0], C[1], 4.6, 260, 2.4)}`;

export default registerMorpCon(defineMorpCon({
  name: 'lens-switch',
  title: 'Switch Lens',
  category: 'camera',
  tier: 'free',
  tags: ['switch', 'camera', 'selfie', 'front', 'rear'],
  states: ['rear', 'front'],
  duration: 640,
  parts: {
    body: { d: BODY },
    arrows: { d: ARROWS, origin: C, front: { rotate: 180 } },
    lens: { d: circle(19.2, 10.3, 0.3), front: { d: circle(4.8, 10.3, 0.3) } },
  },
  timing: { arrows: { span: 1, ease: 'inOut' }, lens: { delay: 0.25, span: 0.6, ease: 'inOut', hop: 1.5 } },
}));
