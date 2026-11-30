/** @mc-source  Ticket → Scanned — a scan line sweeps the ticket, then it folds into a round badge with a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line, poly } from '../shapes.js';

// Ticket with a notch in each short side. 12 points, clockwise from the top left.
const ticket = [
  [2.8, 6, 0.3], [12, 6], [21.2, 6, 0.3], [21.2, 9.8, 0], [19.2, 12], [21.2, 14.2, 0],
  [21.2, 18, 0.3], [12, 18], [2.8, 18, 0.3], [2.8, 14.2, 0], [4.8, 12], [2.8, 9.8, 0],
];
const badge = align(ellipsePts(12, 12, 8.6, 8.6, 12), ticket);
const dashes = 'M 15 8.4 L 15 9.4 M 15 11.5 L 15 12.5 M 15 14.6 L 15 15.6';

export default registerMorpCon(defineMorpCon({
  name: 'ticket-check',
  title: 'Ticket Scanned',
  category: 'commerce',
  tier: 'paid',
  tags: ['ticket', 'scan', 'check in', 'admission', 'event', 'pass', 'verified', 'booking', 'valid'],
  states: ['ticket', 'scanned'],
  duration: 760,
  parts: {
    body: { d: blob(ticket), scanned: { d: blob(badge) } },
    perf: { d: dashes, origin: [15, 12], scanned: { opacity: 0, scale: 0.3 } },
    beam: { d: line(2.8, 3.6, 2.8, 20.4), opacity: 0, scanned: { x: 18.4 } },
    check: { d: poly([8.2, 12.4], [10.9, 15], [16, 9.6]), draw: 0, scanned: { draw: 1 } },
  },
  transitions: {
    'ticket>scanned': {
      beam: { span: 0.45, ease: 'inOut', flash: 1 },
      perf: { delay: 0.35, span: 0.25 },
      body: { delay: 0.4, span: 0.6, ease: 'spring' },
      check: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'scanned>ticket': {
      beam: { span: 0.1 },
      check: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'inOut' },
      perf: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
