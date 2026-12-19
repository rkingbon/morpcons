/** @mc-source  Shared Folder: private ↔ shared — a second person slides out from behind the owner badge on the folder corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const back = 'M 5 20 L 4 20 A 2 2 0 0 1 2 18 L 2 5 A 2 2 0 0 1 4 3 L 8 3 A 2 2 0 0 1 9.7 3.9 L 10.5 5.1 A 2 2 0 0 0 12.2 6 L 20 6 A 2 2 0 0 1 22 8 L 22 10';
const FRONT = 'M 2 10 L 22 10 L 22 18 A 2 2 0 0 1 20 20 L 4 20 A 2 2 0 0 1 2 18 Z';
const head = (cx, cy) => circle(cx, cy - 2.2, 1.7);
const sh = (cx, cy) => `M ${cx - 3} ${cy + 3} A 3.5 3.5 0 0 1 ${cx + 3} ${cy + 3}`;
const P1 = [18.5, 18.5];
const P2 = [12.5, 18];
const person = (p) => head(...p) + ' ' + sh(...p);

export default registerMorpCon(defineMorpCon({
  name: 'folder-shared',
  title: 'Shared Folder',
  category: 'documents',
  tier: 'paid',
  tags: ['shared folder', 'team drive', 'collaborate', 'access', 'share'],
  states: ['private', 'shared'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: person(P1) + ' ' + person(P1), fill: 1, maskWidth: 3.6, shared: { d: person(P1) + ' ' + person(P2) } },
    m1: { role: 'mask', d: person(P1), fill: 1, maskWidth: 2.6 },
    back: { d: back, mask: 'm' },
    front: { d: FRONT, mask: 'm' },
    head2: { d: head(...P1), mask: 'm1', opacity: 0, shared: { d: head(...P2), opacity: 1 } },
    body2: { d: sh(...P1), mask: 'm1', opacity: 0, shared: { d: sh(...P2), opacity: 1 } },
    head1: { d: head(...P1) },
    body1: { d: sh(...P1) },
  },
  timing: { m: { ease: 'outBack' }, head2: { ease: 'outBack' }, body2: { ease: 'outBack' } },
}));
