/** @mc-source  Robot: idle ↔ speaking — the mouth opens and closes and the antenna light blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'robot',
  title: 'Robot',
  category: 'ai',
  tier: 'paid',
  tags: ['robot', 'bot', 'ai', 'assistant', 'chatbot', 'speaking', 'agent', 'automation'],
  states: ['idle', 'speaking'],
  duration: 460,
  parts: {
    head: { d: rect(4, 8, 16, 12, 3), origin: [12, 20] },
    antenna: { d: line(12, 8, 12, 6.2), origin: [12, 20] },
    light: { d: circle(12, 4, 1.2), origin: [12, 4], speaking: { fill: 1 } },
    eyeL: { d: circle(9, 12, 0.4), fill: 1, origin: [9, 12] },
    eyeR: { d: circle(15, 12, 0.4), fill: 1, origin: [15, 12] },
    lipTop: { d: line(9.5, 16.2, 14.5, 16.2), speaking: { d: line(10, 14.8, 14, 14.8) } },
    lipBot: { d: line(9.5, 16.2, 14.5, 16.2), speaking: { d: line(10, 17.6, 14, 17.6) } },
  },
  loops: {
    speaking: (t) => {
      const open = 0.5 - 0.5 * Math.cos((t / 260) * Math.PI * 2) * (0.6 + 0.4 * Math.sin(t / 370));
      return {
        lipTop: { y: 1.4 * (1 - open) },
        lipBot: { y: -1.4 * (1 - open) },
        light: { opacity: 0.35 + 0.65 * (Math.sin((t / 700) * Math.PI * 2) > -0.2 ? 1 : 0) },
      };
    },
  },
  transitions: {
    'idle>speaking': { light: { pop: 0.4, ease: 'out' }, head: { hop: 1.2 }, antenna: { hop: 1.2 } },
  },
}));
