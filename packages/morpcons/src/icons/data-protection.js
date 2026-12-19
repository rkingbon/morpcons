/** @mc-source  Data Protection: exposed ↔ protected — the database shrinks back as a solid shield grows up behind it, the cylinder cut out of its face. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const SHIELD =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
let k = 0;
const shield = (s) => SHIELD.replace(/-?\d+\.?\d*/g, (n) => {
  const c = k++ % 2 === 0 ? 12 : 12;
  return String(Math.round((c + (parseFloat(n) - c) * s) * 1000) / 1000);
});
const cyl = (x0, x1, yt, yb, ry) => {
  const rx = (x1 - x0) / 2;
  return {
    top: `M ${x0} ${yt} A ${rx} ${ry} 0 0 1 ${x1} ${yt} A ${rx} ${ry} 0 0 1 ${x0} ${yt}`,
    walls: `M ${x0} ${yt} L ${x0} ${yb} A ${rx} ${ry} 0 0 0 ${x1} ${yb} L ${x1} ${yt}`,
    band: `M ${x0} ${(yt + yb) / 2} A ${rx} ${ry} 0 0 0 ${x1} ${(yt + yb) / 2}`,
    sil: `M ${x0} ${yt} A ${rx} ${ry} 0 0 1 ${x1} ${yt} L ${x1} ${yb} A ${rx} ${ry} 0 0 1 ${x0} ${yb} Z`,
  };
};
const BIG = cyl(4.5, 19.5, 5.5, 18.5, 2.6);
const SMALL = cyl(8.5, 15.5, 8.6, 15.4, 1.3);

export default registerMorpCon(defineMorpCon({
  name: 'data-protection',
  title: 'Data Protection',
  category: 'privacy',
  tier: 'free',
  tags: ['data protection', 'gdpr', 'database security', 'protect data', 'privacy', 'backup'],
  states: ['exposed', 'protected'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: BIG.sil, fill: 1, maskWidth: 3.2, protected: { d: SMALL.sil } },
    shield: { d: shield(0.4), mask: 'm', opacity: 0, protected: { d: shield(1), opacity: 1, fill: 1 } },
    top: { d: BIG.top, protected: { d: SMALL.top } },
    walls: { d: BIG.walls, protected: { d: SMALL.walls } },
    band: { d: BIG.band, protected: { d: SMALL.band } },
  },
  transitions: {
    'exposed>protected': {
      m: { span: 0.5 }, top: { span: 0.5 }, walls: { span: 0.5 }, band: { span: 0.5 },
      shield: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'protected>exposed': {
      shield: { span: 0.5, ease: 'in' },
      m: { delay: 0.3, span: 0.7, ease: 'outBack' }, top: { delay: 0.3, span: 0.7, ease: 'outBack' },
      walls: { delay: 0.3, span: 0.7, ease: 'outBack' }, band: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
