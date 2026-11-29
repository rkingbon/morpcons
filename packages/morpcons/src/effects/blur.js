/** @mc-source  Blur: the old text dissolves into a blur while the new text sharpens in its place. */
import { defineTextEffect, registerTextEffect } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'blur',
  title: 'Blur swap',
  category: 'text',
  tier: 'paid',
  tags: ['blur', 'crossfade', 'swap', 'soft', 'status', 'label'],
  duration: 550,
  samples: ['Saving…', 'Saved', 'Syncing…', 'Up to date'],
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const next = ctx.el('span', null, to);
    ctx.vis.appendChild(next);
    if (!animate) return;
    const d = ctx.duration();
    ctx.ghost(from, [{ opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }, { opacity: 0, filter: 'blur(6px)', transform: 'scale(.96)' }], { duration: d * 0.7, easing: 'ease-in' });
    ctx.animate(next, [{ opacity: 0, filter: 'blur(6px)', transform: 'scale(1.04)' }, { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }], { duration: d, delay: d * 0.2, easing: 'cubic-bezier(.2,.8,.2,1)' });
  },
}));
