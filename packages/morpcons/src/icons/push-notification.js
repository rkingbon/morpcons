/** @mc-source  Push Notification: idle ↔ received — a small banner card drops onto the top of the phone's screen and bounces. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const drop = { opacity: 0, y: -4, received: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'push-notification',
  title: 'Push Notification',
  category: 'alerts',
  tier: 'free',
  tags: ['push notification', 'mobile alert', 'phone', 'banner', 'notify', 'app'],
  states: ['idle', 'received'],
  duration: 640,
  parts: {
    phone: { d: rect(5, 2, 14, 20, 2.5) },
    home: { d: line(10.5, 18.5, 13.5, 18.5) },
    card: { d: rect(7.5, 5, 9, 5, 1.5), ...drop },
    text: { d: line(10, 7.5, 14, 7.5), ...drop },
  },
  timing: {
    card: { span: 0.9, ease: 'spring' },
    text: { delay: 0.05, span: 0.9, ease: 'spring' },
  },
  transitions: { 'received>idle': { card: { span: 0.5, ease: 'in' }, text: { span: 0.5, ease: 'in' } } },
}));
