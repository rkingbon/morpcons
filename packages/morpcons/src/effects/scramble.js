/** @mc-source  Scramble: random glyphs resolve into the new text from left to right. */
import { defineTextEffect, registerTextEffect, alignLeft, chars } from '../text.js';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=?/<>';

export default registerTextEffect(defineTextEffect({
  name: 'scramble',
  title: 'Scramble',
  category: 'text',
  tier: 'free',
  tags: ['scramble', 'decode', 'hacker', 'glitch', 'reveal', 'cipher'],
  duration: 900,
  samples: ['Deploying build', 'All systems go', 'Access granted', 'Decrypting…'],
  set(ctx, { from, to, animate }) {
    const v = ctx.vis;
    if (!animate) {
      v.textContent = to;
      return;
    }
    const pool = chars(ctx.opts.chars || CHARSET);
    const [, b] = alignLeft(chars(from), chars(to));
    const n = b.length;
    const d = ctx.duration();
    // Each position resolves at its own time; earlier positions first, with a little jitter.
    const at = b.map((_, i) => d * (0.3 + 0.7 * (i / Math.max(1, n))) + Math.random() * d * 0.1);
    const pick = (i, bucket) => pool[(i * 7 + bucket * 13 + Math.floor(Math.random() * pool.length)) % pool.length];
    let lastBucket = -1;
    let cache = [];
    ctx.loop((t) => {
      const bucket = Math.floor(t / 55);
      if (bucket !== lastBucket) {
        cache = b.map((c, i) => pick(i, bucket));
        lastBucket = bucket;
      }
      let out = '';
      let done = true;
      for (let i = 0; i < n; i++) {
        if (t >= at[i]) out += b[i];
        else {
          done = false;
          out += b[i] === ' ' ? ' ' : cache[i];
        }
      }
      v.textContent = done ? to : out;
      return !done;
    });
  },
}));
