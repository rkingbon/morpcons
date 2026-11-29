import type { CSSProperties, ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
import type { MorpConChange, MorpConDefinition } from './index';
import type { LoaderDefinition } from './loader';
import type { NumberFormat, TextValue } from './text';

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
export interface MorpLoaderProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'title'> {
  name?: string;
  loader?: LoaderDefinition;
  size?: number;
  strokeWidth?: number;
  color?: string;
  speed?: number;
  paused?: boolean;
  title?: string;
  reducedMotion?: 'slow' | 'static' | 'ignore';
  className?: string;
  style?: CSSProperties;
}
export interface MorpLoaderHandle {
  play(): void;
  pause(): void;
}
export const MorpLoader: ForwardRefExoticComponent<MorpLoaderProps & RefAttributes<MorpLoaderHandle>>;
export interface MorpTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  effect: string;
  value?: TextValue;
  duration?: number;
  stagger?: number;
  delay?: number;
  format?: NumberFormat;
  locale?: string;
  reducedMotion?: 'instant' | 'ignore';
  appear?: boolean;
  className?: string;
  style?: CSSProperties;
}
export interface MorpTextHandle {
  set(value: TextValue, options?: { animate?: boolean }): void;
  readonly value: TextValue | undefined;
}
export const MorpText: ForwardRefExoticComponent<MorpTextProps & RefAttributes<MorpTextHandle>>;
export default MorpCon;
