export type Easing = 'linear' | 'in' | 'out' | 'inOut' | 'outBack' | 'spring' | ((p: number) => number);

export interface PartValues {
  d?: string;
  opacity?: number;
  draw?: number;
  rotate?: number;
  scale?: number;
  x?: number;
  y?: number;
  fill?: number;
}

export interface PartTiming {
  delay?: number;
  span?: number;
  ease?: Easing;
  pop?: number;
  flash?: number;
  wiggle?: number;
  shake?: number;
  hop?: number;
}

export interface MorpConDefinitionInput {
  name: string;
  title?: string;
  category?: string;
  tier?: 'free' | 'paid';
  tags?: string[];
  states: string[];
  cycle?: string[];
  duration?: number;
  ease?: Easing;
  revert?: Record<string, number>;
  parts: Record<string, PartValues & { origin?: [number, number]; mask?: string; role?: 'mask'; maskWidth?: number; [state: string]: unknown }>;
  timing?: Record<string, PartTiming>;
  transitions?: Record<string, Record<string, PartTiming> & { duration?: number }>;
  loops?: Record<string, (t: number) => Record<string, { rotate?: number; scale?: number; opacity?: number; x?: number; y?: number }>>;
}

export interface MorpConDefinition extends Readonly<Required<Pick<MorpConDefinitionInput, 'name' | 'title' | 'category' | 'tier' | 'tags' | 'states' | 'cycle' | 'duration'>>> {
  readonly revert?: Record<string, number>;
}

export interface MorpConChange {
  icon: string;
  from: string;
  to: string;
}

export interface MorpConOptions {
  icon?: MorpConDefinition | string;
  name?: string;
  state?: string;
  trigger?: 'none' | 'click' | 'hover';
  size?: number;
  strokeWidth?: number;
  color?: string | null;
  duration?: number | null;
  title?: string | null;
  reducedMotion?: 'instant' | 'ignore';
  revert?: Record<string, number> | null;
  onChange?(e: MorpConChange): void;
}

export interface MorpConController {
  readonly state: string;
  readonly icon: MorpConDefinition;
  readonly element: SVGSVGElement;
  setState(state: string, options?: { animate?: boolean }): MorpConController;
  next(): MorpConController;
  update(options: Partial<MorpConOptions>): MorpConController;
  on(event: 'change', fn: (e: MorpConChange) => void): () => void;
  destroy(): void;
}

export const VERSION: string;
export const easings: Record<string, (p: number) => number>;
export function defineMorpCon(def: MorpConDefinitionInput): MorpConDefinition;
export function registerMorpCon<T extends MorpConDefinition>(def: T): T;
export function registerMorpCon(...defs: MorpConDefinition[]): MorpConDefinition[];
export function getMorpCon(name: string): MorpConDefinition | undefined;
export function listMorpCons(): MorpConDefinition[];
export function createMorpCon(target: Element | string, options: MorpConOptions): MorpConController;
export function toSVG(icon: MorpConDefinition | string, options?: Omit<MorpConOptions, 'icon' | 'trigger' | 'onChange'>): string;
export function defineElement(tag?: string): void;
export function defineLoaderElement(tag?: string): void;
export * from './loader';
export function defineTextElement(tag?: string): void;
export { defineTextEffect, registerTextEffect, getTextEffect, listTextEffects, createTextEffect, textEffectHTML, formatValue } from './text';
export type * from './text';

declare global {
  interface HTMLElementEventMap {
    'morp-change': CustomEvent<MorpConChange>;
  }
}
