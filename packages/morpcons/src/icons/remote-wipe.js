/** @mc-source  Remote Wipe: idle → wiping → wiped — a remote signal hits the phone and a scan bar sweeps down its screen, erasing the content lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, rect } from '../shapes.js';

const wave = (y) => line(5.5, y, 12.5, y);

export default registerMorpCon(defineMorpCon({
  name: 'remote-wipe',
  title: 'Remote Wipe',
  category: 'privacy',
  tier: 'paid',
  tags: ['remote wipe', 'erase device', 'lost phone', 'mdm', 'factory reset', 'find device'],
  states: ['idle', 'wiping', 'wiped'],
  duration: 800,
  parts: {
    phone: { d: rect(3, 5, 12, 17, 2) },
    a1: { d: arc(15.5, 7.5, 3, -90, 0), wiping: { opacity: 0.45 } },
    a2: { d: arc(15.5, 7.5, 6, -90, 0), wiping: { opacity: 0.45 } },
    l1: { d: line(6, 10, 12, 10), wiping: { draw: 0, opacity: 0 }, wiped: { draw: 0, opacity: 0 } },
    l2: { d: line(6, 13.5, 12, 13.5), wiping: { draw: 0, opacity: 0 }, wiped: { draw: 0, opacity: 0 } },
    l3: { d: line(6, 17, 10, 17), wiped: { draw: 0, opacity: 0 } },
    sweep: { d: wave(8), opacity: 0, wiping: { d: wave(15.5), opacity: 1 }, wiped: { d: wave(19.5), opacity: 0 } },
    spark: { d: poly([6, 13.5], [8.2, 15.7], [12, 11.5]), origin: [9, 13.5], opacity: 0, scale: 0.3, wiped: { opacity: 1, scale: 1 } },
  },
  timing: {
    sweep: { span: 0.8 },
    l1: { delay: 0.15, span: 0.4 },
    l2: { delay: 0.4, span: 0.4 },
    l3: { delay: 0.2, span: 0.4 },
    spark: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
}));
