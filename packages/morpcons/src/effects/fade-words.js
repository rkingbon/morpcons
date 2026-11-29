/** @mc-source  Fade words: the new text arrives word by word, rising out of a soft blur. */
import { defineTextEffect, registerTextEffect } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'fade-words',
  title: 'Fade in words',
  category: 'text',
  tier: 'paid',
  tags: ['fade', 'words', 'blur', 'reveal', 'headline', 'stagger'],
  duration: 600,
  stagger: 70,
  samples: ['Design that moves', 'Motion with meaning', 'Small details matter'],
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const parts = to.split(/(\s+)/);
    const words = [];
    for (const p of parts) {
      if (!p) continue;
      if (/^\s+$/.test(p)) ctx.vis.appendChild(ctx.doc.createTextNode(p));
      else {
        const w = ctx.el('span', 'mc-tfx-ch', p);
        ctx.vis.appendChild(w);
        words.push(w);
      }
    }
    if (!animate) return;
    const d = ctx.duration();
    ctx.ghost(from, [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(4px)' }], { duration: d * 0.4, easing: 'ease-in' });
    words.forEach((w, i) =>
      ctx.animate(w, [
        { opacity: 0, filter: 'blur(8px)', transform: 'translateY(.3em)' },
        { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
      ], { duration: d, delay: d * 0.2 + i * ctx.stagger(), easing: 'cubic-bezier(.2,.8,.2,1)' }),
    );
  },
}));
