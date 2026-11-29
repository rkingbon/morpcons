/**
 * MorpCons — icons that morph between states.
 * Importing this module defines <morp-con> in the browser (no-op on the server).
 */
import { defineElement } from './element.js';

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
export { defineElement } from './element.js';

defineElement();
