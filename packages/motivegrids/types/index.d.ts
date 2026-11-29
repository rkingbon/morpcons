export type ThemeName = 'light' | 'dark' | 'auto';
export type ColorToken =
  | 'bg' | 'surface' | 'surface-2' | 'ink' | 'muted' | 'line'
  | 'accent' | 'accent-2' | 'positive' | 'warning' | 'danger';
export type ColorOverrides = Partial<Record<ColorToken | 'surface2' | 'accent2', string>>;

export type SceneField =
  | { key: string; label: string; type: 'number'; default: number; min?: number; max?: number; step?: number; unit?: string }
  | { key: string; label: string; type: 'text'; default: string }
  | { key: string; label: string; type: 'select'; default: string; options: Array<{ value: string; label: string }> }
  | { key: string; label: string; type: 'boolean'; default: boolean };

export interface SceneBuildApi {
  w: number;
  h: number;
  root: SVGGElement;
  defs: SVGDefsElement;
  el<K extends keyof SVGElementTagNameMap>(tag: K, attrs?: Record<string, unknown>, parent?: Element): SVGElementTagNameMap[K];
  set<T extends Element>(node: T, attrs: Record<string, unknown>): T;
  color(token: string): string;
  uid(name: string): string;
  data: Record<string, any>;
  labels: Record<string, string>;
  theme: ThemeName;
}

export interface SceneDefinition {
  readonly id: string;
  readonly title: string;
  readonly industry?: string;
  readonly tier: 'free' | 'paid';
  readonly summary?: string;
  readonly description?: string;
  readonly tags: readonly string[];
  readonly duration: number;
  readonly staticTime: number;
  readonly loopDelay: number;
  readonly viewBox: readonly [number, number];
  readonly fields: readonly SceneField[];
  readonly labels: Readonly<Record<string, string>>;
  describe?(data: Record<string, any>, labels: Record<string, string>): string;
  build(api: SceneBuildApi): { render(t: number): void; destroy?(): void } | void;
}

export interface SceneEvent {
  scene: string;
  time: number;
  iteration: number;
}
export type SceneEventName = 'ready' | 'play' | 'pause' | 'complete' | 'loop';

export interface SceneOptions {
  scene: SceneDefinition | string;
  data?: Record<string, unknown>;
  labels?: Record<string, string>;
  theme?: ThemeName;
  colors?: ColorOverrides | null;
  size?: number | string | null;
  autoplay?: boolean;
  loop?: boolean;
  speed?: number;
  reducedMotion?: 'static' | 'ignore';
  pauseWhenHidden?: boolean;
  title?: string | null;
  onReady?(e: SceneEvent): void;
  onPlay?(e: SceneEvent): void;
  onPause?(e: SceneEvent): void;
  onComplete?(e: SceneEvent): void;
  onLoop?(e: SceneEvent): void;
}

export interface SceneState {
  playing: boolean;
  time: number;
  duration: number;
  iteration: number;
  reducedMotion: boolean;
}

export interface SceneController {
  readonly element: HTMLDivElement;
  readonly scene: SceneDefinition;
  readonly state: SceneState;
  play(): SceneController;
  pause(): SceneController;
  replay(): SceneController;
  seek(ms: number): SceneController;
  showStatic(): SceneController;
  update(options: Partial<SceneOptions>): SceneController;
  on(event: SceneEventName, fn: (e: SceneEvent) => void): () => void;
  destroy(): void;
}

export const VERSION: string;
export const THEMES: Record<'light' | 'dark', Record<ColorToken, string>>;
export const COLOR_TOKENS: readonly ColorToken[];
export function createScene(target: Element | string, options: SceneOptions): SceneController;
export function defineScene<T extends Partial<SceneDefinition> & Pick<SceneDefinition, 'id' | 'title' | 'duration' | 'viewBox' | 'build'>>(def: T): SceneDefinition;
export function registerScene(...defs: Array<SceneDefinition | SceneDefinition[]>): void;
export function getScene(id: string): SceneDefinition | undefined;
export function listScenes(): SceneDefinition[];
export function resolveData(def: SceneDefinition, data?: Record<string, unknown>): Record<string, any>;
export function resolveLabels(def: SceneDefinition, labels?: Record<string, string>): Record<string, string>;
export function defineElement(tag?: string): void;
export * as anim from './anim';

export interface MotiveSceneElement extends HTMLElement {
  scene: string | SceneDefinition;
  data: Record<string, unknown> | undefined;
  labels: Record<string, string> | undefined;
  colors: ColorOverrides | undefined;
  readonly controller: SceneController | null;
  readonly state: SceneState | null;
  play(): void;
  pause(): void;
  replay(): void;
  seek(ms: number): void;
  showStatic(): void;
}

declare global {
  interface HTMLElementTagNameMap {
    'motive-scene': MotiveSceneElement;
  }
  interface HTMLElementEventMap {
    'mg-ready': CustomEvent<SceneEvent>;
    'mg-play': CustomEvent<SceneEvent>;
    'mg-pause': CustomEvent<SceneEvent>;
    'mg-complete': CustomEvent<SceneEvent>;
    'mg-loop': CustomEvent<SceneEvent>;
  }
}
