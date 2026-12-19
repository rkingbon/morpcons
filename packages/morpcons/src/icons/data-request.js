/** @mc-source  Data Request: idle ↔ exported — an arrow draws up out of the database and curves down into the download tray. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'data-request',
  title: 'Data Request',
  category: 'privacy',
  tier: 'paid',
  tags: ['data request', 'download my data', 'gdpr', 'export', 'dsar', 'takeout'],
  states: ['idle', 'exported'],
  duration: 640,
  parts: {
    top: { d: 'M 2.5 5.5 A 5 2 0 0 1 12.5 5.5 A 5 2 0 0 1 2.5 5.5' },
    body: { d: 'M 2.5 5.5 L 2.5 13 A 5 2 0 0 0 12.5 13 L 12.5 5.5' },
    mid: { d: 'M 2.5 9.3 A 5 2 0 0 0 12.5 9.3' },
    tray: { d: poly([14, 15], [14, 21], [22, 21], [22, 15]), exported: { y: 0 } },
    arrow: { d: 'M 14.5 7.5 C 16.8 7.5 18 8.5 18 10.8 L 18 18.5', draw: 0, exported: { draw: 1 } },
    head: { d: poly([15.5, 16], [18, 18.5], [20.5, 16]), origin: [18, 18.5], opacity: 0, scale: 0.4, exported: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>exported': { arrow: { span: 0.7, ease: 'inOut' }, head: { delay: 0.6, span: 0.4, ease: 'outBack' }, tray: { delay: 0.7, span: 0.3, pop: 0.06 } },
    'exported>idle': { head: { span: 0.3 }, arrow: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
