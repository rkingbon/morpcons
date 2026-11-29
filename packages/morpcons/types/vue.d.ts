import type { DefineComponent } from 'vue';
import type { MorpConDefinition } from './index';
import type { LoaderDefinition } from './loader';

export const MorpCon: DefineComponent<{
  name?: string;
  icon?: MorpConDefinition;
  state?: string;
  trigger?: 'none' | 'click' | 'hover';
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
  duration?: number;
  title?: string;
  reducedMotion?: 'instant' | 'ignore';
}>;
export const MorpLoader: DefineComponent<{
  name?: string;
  loader?: LoaderDefinition;
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
  speed?: number | string;
  paused?: boolean;
  title?: string;
  reducedMotion?: 'slow' | 'static' | 'ignore';
}>;
export default MorpCon;
