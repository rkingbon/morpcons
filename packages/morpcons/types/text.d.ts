export type TextValue = string | number;
export type NumberFormat = Intl.NumberFormatOptions | ((value: number) => string);

export interface TextEffectChange {
  from: string;
  to: string;
  fromValue: TextValue | null;
  toValue: TextValue;
  animate: boolean;
}

export interface TextEffectContext {
  readonly host: HTMLElement;
  /** aria-hidden layer the effect draws into. */
  readonly vis: HTMLElement;
  readonly doc: Document;
  readonly win: Window | null;
  readonly def: TextEffectDefinition;
  readonly opts: TextEffectOptions & Record<string, unknown>;
  duration(): number;
  stagger(): number;
  delay(): number;
  format(value: TextValue): string;
  el(tag: string, className?: string | null, text?: string): HTMLElement;
  clear(): void;
  animate(node: Element, keyframes: Keyframe[], options?: KeyframeAnimationOptions): Animation | null;
  loop(fn: (elapsedMs: number) => boolean | void): void;
  timeout(fn: () => void, ms: number): void;
  ghost(text: string, keyframes: Keyframe[], options?: KeyframeAnimationOptions): void;
  color(): string | null;
}

export interface TextEffectDefinitionInput {
  name: string;
  title?: string;
  category?: 'numbers' | 'text' | string;
  tier?: 'free' | 'paid';
  tags?: string[];
  duration?: number;
  stagger?: number;
  css?: string;
  samples?: TextValue[];
  set(ctx: TextEffectContext, change: TextEffectChange): void;
}

export interface TextEffectDefinition extends Readonly<Required<Omit<TextEffectDefinitionInput, 'set'>>> {
  readonly kind: 'text-effect';
  set(ctx: TextEffectContext, change: TextEffectChange): void;
}

export interface TextEffectOptions {
  effect?: TextEffectDefinition | string;
  name?: string;
  value?: TextValue;
  /** ms; defaults to the effect's own duration. */
  duration?: number | null;
  /** ms between characters/words. */
  stagger?: number | null;
  delay?: number;
  /** Intl.NumberFormat options, or a function, for number values. */
  format?: NumberFormat | null;
  locale?: string;
  /** 'instant' (default) skips animation when the user prefers reduced motion. */
  reducedMotion?: 'instant' | 'ignore';
  /** Animate the first value too. */
  appear?: boolean;
  [effectOption: string]: unknown;
}

export interface TextEffectController {
  readonly value: TextValue;
  readonly text: string;
  readonly effect: TextEffectDefinition;
  set(value: TextValue, options?: { animate?: boolean }): TextEffectController;
  update(options: Partial<TextEffectOptions>): TextEffectController;
  destroy(): void;
}

export function defineTextEffect(def: TextEffectDefinitionInput): TextEffectDefinition;
export function registerTextEffect<T extends TextEffectDefinition>(def: T): T;
export function registerTextEffect(...defs: TextEffectDefinition[]): TextEffectDefinition[];
export function getTextEffect(name: string): TextEffectDefinition | undefined;
export function listTextEffects(): TextEffectDefinition[];
export function createTextEffect(target: Element | string, options: TextEffectOptions): TextEffectController;
export function textEffectHTML(effect: TextEffectDefinition | string, value: TextValue, options?: Pick<TextEffectOptions, 'format' | 'locale'>): string;
export function formatValue(value: TextValue | null | undefined, options?: Pick<TextEffectOptions, 'format' | 'locale'>): string;
export function chars(text: string): string[];
export function alignRight(a: string[], b: string[]): [string[], string[]];
export function alignLeft(a: string[], b: string[]): [string[], string[]];
export function isDigit(c: string): boolean;
