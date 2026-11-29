/** @mc-source  Shimmer: a light sweeps across the text on a loop — for "Thinking…" and loading labels. */
import { defineTextEffect, registerTextEffect } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'shimmer',
  title: 'Shimmer',
  category: 'text',
  tier: 'paid',
  tags: ['shimmer', 'thinking', 'ai', 'loading', 'skeleton', 'shine'],
  duration: 450,
  samples: ['Thinking…', 'Searching the web…', 'Writing a draft…', 'Almost done…'],
  css: `
.mc-tfx-shimmer .mc-tfx-vis>span{display:inline-block;background:linear-gradient(100deg,currentColor 0%,currentColor 38%,color-mix(in srgb,currentColor 30%,transparent) 50%,currentColor 62%,currentColor 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:inherit;animation:mc-tfx-shimmer 1.8s linear infinite}
@keyframes mc-tfx-shimmer{from{background-position:120% 0}to{background-position:-120% 0}}
@media (prefers-reduced-motion:reduce){.mc-tfx-shimmer .mc-tfx-vis>span{animation:none;background:none;-webkit-text-fill-color:currentColor}}
`,
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const next = ctx.el('span', null, to);
    ctx.vis.appendChild(next);
    if (!animate) return;
    const d = ctx.duration();
    ctx.ghost(from, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-.35em)' }], { duration: d, easing: 'ease-in' });
    ctx.animate(next, [{ opacity: 0, transform: 'translateY(.35em)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: d, delay: d * 0.3, easing: 'ease-out' });
  },
}));
