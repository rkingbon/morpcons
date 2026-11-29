import type { CSSProperties, ForwardRefExoticComponent, RefAttributes } from 'react';
import type { SceneOptions, SceneState } from './index';

export interface MotiveSceneProps extends Omit<SceneOptions, 'pauseWhenHidden'> {
  className?: string;
  style?: CSSProperties;
  id?: string;
}
export interface MotiveSceneHandle {
  play(): void;
  pause(): void;
  replay(): void;
  seek(ms: number): void;
  showStatic(): void;
  readonly state: SceneState | null;
}
export const MotiveScene: ForwardRefExoticComponent<MotiveSceneProps & RefAttributes<MotiveSceneHandle>>;
export default MotiveScene;
