import type { DefineComponent } from 'vue';
import type { SceneDefinition, ColorOverrides, ThemeName } from './index';

export interface MotiveSceneVueProps {
  scene: SceneDefinition | string;
  data?: Record<string, unknown>;
  labels?: Record<string, string>;
  theme?: ThemeName;
  colors?: ColorOverrides;
  size?: number | string;
  autoplay?: boolean;
  loop?: boolean;
  speed?: number;
  reducedMotion?: 'static' | 'ignore';
  title?: string;
}
export const MotiveScene: DefineComponent<MotiveSceneVueProps>;
export default MotiveScene;
