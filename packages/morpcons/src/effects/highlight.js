/** @mc-source  Highlight: a marker stroke sweeps behind the new text. */
import { defineTextEffect, registerTextEffect } from '../text.js';

export default registerTextEffect(defineTextEffect({
  name: 'highlight',
  title: 'Marker highlight',
  category: 'text',
  tier: 'paid',
  tags: ['highlight', 'marker', 'emphasis', 'underline', 'headline', 'callout'],
  duration: 700,
  samples: ['faster', 'simpler', 'delightful', 'yours'],
  css: `
.mc-tfx-highlight .mc-tfx-vis{isolation:isolate}
.mc-tfx-highlight .hl{position:absolute;left:-.12em;right:-.12em;top:.12em;bottom:.02em;z-index:-1;border-radius:.12em .3em .14em .26em;background:var(--mc-highlight,color-mix(in srgb,currentColor 22%,transparent));transform-origin:left center}
`,
  set(ctx, { from, to, animate }) {
    ctx.clear();
    const text = ctx.el('span', null, to);
    const mark = ctx.el('span', 'hl');
    if (ctx.opts.color) mark.style.background = ctx.opts.color;
    ctx.vis.appendChild(mark);
    ctx.vis.appendChild(text);
    if (!animate) return;
    const d = ctx.duration();
    ctx.ghost(from, [{ opacity: 1 }, { opacity: 0 }], { duration: d * 0.25 });
    ctx.animate(text, [{ opacity: 0, transform: 'translateY(.12em)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: d * 0.45, delay: d * 0.1, easing: 'ease-out' });
    ctx.animate(mark, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: d * 0.7, delay: d * 0.3, easing: 'cubic-bezier(.6,0,.2,1)' });
  },
}));
