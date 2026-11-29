/**
 * MorpCons — icons that morph between states, looping loaders, and text effects.
 * Importing this module defines <morp-con>, <morp-loader> and <morp-text> in the browser
 * (no-op on the server).
 */
import { defineElement } from './element.js';
import { defineLoaderElement } from './loader-element.js';
import { defineTextElement } from './text-element.js';

export {
  VERSION,
  easings,
  defineMorpCon,
  registerMorpCon,
  getMorpCon,
  listMorpCons,
  createMorpCon,
  toSVG,
} from './core.js';
export { defineLoader, registerLoader, getLoader, listLoaders, createLoader, loaderSVG } from './loader.js';
export { defineElement } from './element.js';
export { defineLoaderElement } from './loader-element.js';
export { defineTextEffect, registerTextEffect, getTextEffect, listTextEffects, createTextEffect, textEffectHTML, formatValue } from './text.js';
export { defineTextElement } from './text-element.js';

defineElement();
defineLoaderElement();
defineTextElement();
