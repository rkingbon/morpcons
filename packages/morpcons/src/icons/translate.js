/** @mc-source  Translate: original ↔ translated — the letter A and the glyph 文 trade speech bubbles, each sliding across into the other's box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const BACK = 'M 4.5 2 H 12.5 A 2.5 2.5 0 0 1 15 4.5 V 10.5 A 2.5 2.5 0 0 1 12.5 13 H 8.5 L 5 16 V 13 H 4.5 A 2.5 2.5 0 0 1 2 10.5 V 4.5 A 2.5 2.5 0 0 1 4.5 2 Z';
const FRONT = 'M 12 9.5 H 19.5 A 2.5 2.5 0 0 1 22 12 V 17.5 A 2.5 2.5 0 0 1 19.5 20 H 19 V 22.5 L 16 20 H 12 A 2.5 2.5 0 0 1 9.5 17.5 V 12 A 2.5 2.5 0 0 1 12 9.5 Z';

// centres of the two boxes' free space
const P1 = [7.4, 7.2];
const P2 = [15.8, 14.9];
const DX = P2[0] - P1[0];
const DY = P2[1] - P1[1];

// A drawn at P1, 文 drawn at P2
const [ax, ay] = P1;
const [wx, wy] = P2;
const toP2 = { x: 0, y: 0, translated: { x: DX, y: DY } };
const toP1 = { x: 0, y: 0, translated: { x: -DX, y: -DY } };

export default registerMorpCon(defineMorpCon({
  name: 'translate',
  title: 'Translate',
  category: 'text',
  tier: 'paid',
  tags: ['translate', 'language', 'localize', 'i18n', 'translation', 'multilingual'],
  states: ['original', 'translated'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: FRONT, fill: 1, maskWidth: 2.4 },
    back: { d: BACK, mask: 'm' },
    front: { d: FRONT },
    aLegs: { d: poly([ax - 2.3, ay + 2.6], [ax, ay - 2.6], [ax + 2.3, ay + 2.6]), ...toP2 },
    aBar: { d: line(ax - 1.2, ay + 0.8, ax + 1.2, ay + 0.8), ...toP2 },
    wTop: { d: `${line(wx, wy - 3.3, wx, wy - 2.4)} ${line(wx - 2.6, wy - 1.6, wx + 2.6, wy - 1.6)}`, ...toP1 },
    wX: {
      d: `M ${wx - 2} ${wy - 1.6} C ${wx - 1} ${wy + 1} ${wx + 0.5} ${wy + 2.4} ${wx + 2.6} ${wy + 2.8} M ${wx + 2} ${wy - 1.6} C ${wx + 1} ${wy + 1} ${wx - 0.5} ${wy + 2.4} ${wx - 2.6} ${wy + 2.8}`,
      ...toP1,
    },
  },
  timing: {
    aLegs: { span: 0.75, ease: 'inOut' },
    aBar: { span: 0.75, ease: 'inOut' },
    wTop: { delay: 0.2, span: 0.8, ease: 'inOut' },
    wX: { delay: 0.2, span: 0.8, ease: 'inOut' },
  },
}));
