export interface LoaderValues {
  d?: string;
  opacity?: number;
  /** Visible stroke length, 0–1. */
  draw?: number;
  /** Where the visible stroke starts along the path, 0–1 (wraps). */
  offset?: number;
  rotate?: number;
  scale?: number;
  x?: number;
  y?: number;
  fill?: number;
}

export interface LoaderDefinitionInput {
  name: string;
  title?: string;
  category?: string;
  tier?: 'free' | 'paid';
  tags?: string[];
  /** Length of one cycle in ms. */
  duration?: number;
  /** Phase (0–1) used for the static frame (SSR, reduced motion "static"). */
  still?: number;
  parts: Record<string, LoaderValues & { d: string; origin?: [number, number] }>;
  /** Values per part at phase p ∈ [0, 1). */
  frame(p: number): Record<string, LoaderValues>;
}

export interface LoaderDefinition extends Readonly<Required<Pick<LoaderDefinitionInput, 'name' | 'title' | 'category' | 'tier' | 'tags' | 'duration' | 'still'>>> {
  readonly kind: 'loader';
}

export interface LoaderOptions {
  loader?: LoaderDefinition | string;
  name?: string;
  size?: number;
  strokeWidth?: number;
  color?: string | null;
  /** Playback speed multiplier. */
  speed?: number;
  paused?: boolean;
  title?: string | null;
  /** With prefers-reduced-motion: 'slow' (30% speed, default), 'static' (still frame) or 'ignore'. */
  reducedMotion?: 'slow' | 'static' | 'ignore';
}

export interface LoaderController {
  readonly loader: LoaderDefinition;
  readonly element: SVGSVGElement;
  readonly playing: boolean;
  play(): LoaderController;
  pause(): LoaderController;
  update(options: Partial<LoaderOptions>): LoaderController;
  destroy(): void;
}

export function defineLoader(def: LoaderDefinitionInput): LoaderDefinition;
export function registerLoader<T extends LoaderDefinition>(def: T): T;
export function registerLoader(...defs: LoaderDefinition[]): LoaderDefinition[];
export function getLoader(name: string): LoaderDefinition | undefined;
export function listLoaders(): LoaderDefinition[];
export function createLoader(target: Element | string, options: LoaderOptions): LoaderController;
export function loaderSVG(loader: LoaderDefinition | string, options?: Omit<LoaderOptions, 'loader' | 'name' | 'speed' | 'paused' | 'reducedMotion'> & { progress?: number }): string;
