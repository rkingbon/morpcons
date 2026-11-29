import type { CSSProperties, ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
import type { MorpConChange, MorpConDefinition } from './index';

export interface MorpConProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onChange' | 'title'> {
  name?: string;
  icon?: MorpConDefinition;
  state?: string;
  trigger?: 'none' | 'click' | 'hover';
  size?: number;
  strokeWidth?: number;
  color?: string;
  duration?: number;
  title?: string;
  reducedMotion?: 'instant' | 'ignore';
  revert?: Record<string, number>;
  onStateChange?(e: MorpConChange): void;
  className?: string;
  style?: CSSProperties;
}
export interface MorpConHandle {
  setState(state: string, options?: { animate?: boolean }): void;
  next(): void;
  readonly state: string | null;
}
export const MorpCon: ForwardRefExoticComponent<MorpConProps & RefAttributes<MorpConHandle>>;
export default MorpCon;
