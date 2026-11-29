/**
 * MorpCons — icons that morph between states, plus looping loaders.
 * Importing this module defines <morp-con> and <morp-loader> in the browser
 * (no-op on the server).
 */
import { defineElement } from './element.js';
import { defineLoaderElement } from './loader-element.js';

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

defineElement();
defineLoaderElement();
