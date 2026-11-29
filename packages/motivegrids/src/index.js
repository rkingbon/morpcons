/**
 * MotiveGrids — animated scenes for real-world software.
 *
 * Importing this module registers the <motive-scene> custom element in the
 * browser (it is a no-op on the server). Scene modules live in
 * `motivegrids/scenes/<id>` and must be passed to `registerScene()` or handed
 * directly to `createScene({ scene })`.
 */
import { defineElement } from './element.js';

export {
  VERSION,
  THEMES,
  COLOR_TOKENS,
  createScene,
  defineScene,
  registerScene,
  getScene,
  listScenes,
  resolveData,
  resolveLabels,
} from './core.js';
export { defineElement } from './element.js';
export * as anim from './anim.js';

defineElement();
