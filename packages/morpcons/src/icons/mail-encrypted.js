/** @mc-source  Encrypted Email: plain ↔ encrypted — the flap seals down flat and a padlock drops onto the envelope's corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const drop = { opacity: 0, y: -5, encrypted: { opacity: 1, y: 0 } };
const BOX = rect(14, 15.5, 8, 6, 1.2);

export default registerMorpCon(defineMorpCon({
  name: 'mail-encrypted',
  title: 'Encrypted Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['encrypted email', 'secure mail', 'pgp', 's/mime', 'private', 'lock'],
  states: ['plain', 'encrypted'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: `${BOX} M 16 15.5 L 16 13.5 A 2 2 0 0 1 20 13.5 L 20 15.5`, fill: 1, maskWidth: 2.4, ...drop },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 10], [18, 7]), mask: 'm', encrypted: { d: poly([2, 7], [10, 12], [18, 7]) } },
    shackle: { d: 'M 16 15.5 L 16 13.5 A 2 2 0 0 1 20 13.5 L 20 15.5', ...drop },
    box: { d: BOX, ...drop },
  },
  timing: {
    flap: { span: 0.45, ease: 'inOut' },
    m: { delay: 0.3, span: 0.7, ease: 'outBack' },
    shackle: { delay: 0.3, span: 0.7, ease: 'outBack' },
    box: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
}));
