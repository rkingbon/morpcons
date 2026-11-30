import { Resvg } from '@resvg/resvg-js';
import { toSVG, type MorpConDefinition } from 'morpcons/core';

export type IconFrame = { icon: MorpConDefinition; state: string };

export function iconAtlas(frames: readonly IconFrame[], tilePixels: number, columns: number) {
  return rasterAtlas(frames.map(({ icon, state }) => toSVG(icon, { size: tilePixels, state })), {
    tileWidth: tilePixels, tileHeight: tilePixels, columns,
  });
}

export function rasterAtlas(
  frames: readonly string[],
  { tileWidth, tileHeight, columns, fontFiles }: {
    tileWidth: number;
    tileHeight: number;
    columns: number;
    fontFiles?: string[];
  },
) {
  const width = tileWidth * columns;
  const height = tileHeight * Math.max(1, Math.ceil(frames.length / columns));
  const tiles = frames.map((frame, index) => {
    const x = (index % columns) * tileWidth;
    const y = Math.floor(index / columns) * tileHeight;
    return `<g transform="translate(${x} ${y})">${frame.replace('overflow="visible"', 'overflow="hidden"')}</g>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${tiles.join('')}</svg>`;
  const png = new Resvg(svg, { font: { loadSystemFonts: false, fontFiles } }).render().asPng();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'X-Content-Type-Options': 'nosniff' },
  });
}
