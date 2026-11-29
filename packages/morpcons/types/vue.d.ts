import type { DefineComponent } from 'vue';
import type { MorpConDefinition } from './index';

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
export default MorpCon;
