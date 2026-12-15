/** @mc-source  Video Message: idle ↔ recording — the round bubble's border refills clockwise like a timer and the camera turns into a record dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'video-message',
  title: 'Video Message',
  category: 'messaging',
  tier: 'paid',
  tags: ['video message', 'video note', 'record', 'circle video', 'chat', 'clip'],
  states: ['idle', 'recording'],
  duration: 650,
  parts: {
    track: { d: circle(12, 12, 9), recording: { opacity: 0.3 } },
    timer: { d: arc(12, 12, 9, -90, 270), draw: 0, recording: { draw: 1 } },
    body: { d: rect(7, 9.5, 7, 5, 1.5), origin: [12, 12], recording: { scale: 0.3, opacity: 0 } },
    lens: { d: polygon([14, 11.25], [17, 9.75], [17, 14.25], [14, 12.75]), origin: [12, 12], recording: { scale: 0.3, opacity: 0 } },
    dot: { d: circle(12, 12, 3.5), fill: 1, origin: [12, 12], scale: 0, recording: { scale: 1 } },
  },
  transitions: {
    'idle>recording': {
      body: { span: 0.4, ease: 'in' },
      lens: { span: 0.4, ease: 'in' },
      dot: { delay: 0.3, span: 0.5, ease: 'outBack' },
      track: { span: 0.25 },
      timer: { delay: 0.1, span: 0.9, ease: 'linear' },
    },
    'recording>idle': {
      dot: { span: 0.4 },
      timer: { span: 0.5 },
      track: { span: 0.5 },
      body: { delay: 0.3, span: 0.7, ease: 'outBack' },
      lens: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
  loops: { recording: (t) => ({ dot: { scale: 0.9 + 0.1 * Math.cos(t / 260) } }) },
}));
