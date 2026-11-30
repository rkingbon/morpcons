export const ghostColumns = 12;
export const ghostLimit = 120;

export type GhostPack = 'icons' | 'unique' | 'loaders' | 'effects';

export const ghostTiles = {
  icons: { width: 22, height: 22, variants: 1 },
  unique: { width: 22, height: 22, variants: 1 },
  loaders: { width: 22, height: 22, variants: 2 },
  effects: { width: 128, height: 30, variants: 4 },
} satisfies Record<GhostPack, { width: number; height: number; variants: number }>;
