import type { APIRoute, GetStaticPaths } from 'astro';
import { createRequire } from 'node:module';
import { formatValue, loaderSVG } from 'morpcons';
import { effects } from 'morpcons/effects';
import { icons } from 'morpcons/icons';
import { loaders } from 'morpcons/loaders';
import { unique } from 'morpcons/unique';
import { ghostColumns, ghostLimit, ghostTiles, type GhostPack } from '../../lib/ghost-art';
import { iconAtlas, rasterAtlas } from '../../lib/server/icon-atlas';

export const prerender = true;

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(ghostTiles).map((pack) => ({ params: { pack }, props: { pack } }));

const font = createRequire(import.meta.url).resolve('@expo-google-fonts/geist-mono/400Regular/GeistMono_400Regular.ttf');
const paid = <T extends { tier: string }>(definitions: readonly T[]) =>
  definitions.filter(({ tier }) => tier === 'paid');

export const GET: APIRoute<{ pack: GhostPack }> = ({ props: { pack } }) => {
  const { width, height, variants } = ghostTiles[pack];
  const tileWidth = width * 2;
  const tileHeight = height * 2;
  const options = { tileWidth, tileHeight, columns: ghostColumns };

  if (pack === 'loaders') {
    const definitions = paid(loaders);
    const frames = Array.from({ length: variants }, (_, variant) =>
      definitions.map((loader) => loaderSVG(loader, {
        size: tileWidth,
        progress: (loader.still + variant / variants) % 1,
      }))).flat();
    return rasterAtlas(frames.slice(0, ghostLimit), options);
  }

  if (pack === 'effects') {
    const definitions = paid(effects);
    const frames = Array.from({ length: variants }, (_, variant) => definitions.map((effect) => {
      const sample = formatValue(effect.samples[variant % effect.samples.length], { locale: 'en-US' });
      const label = sample.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      const fontSize = Math.min(24, Math.floor((tileWidth - 16) / (Math.max(1, sample.length) * 0.62)));
      return `<text x="${tileWidth / 2}" y="${tileHeight / 2 + fontSize / 3}" text-anchor="middle" font-family="Geist Mono" font-size="${fontSize}">${label}</text>`;
    })).flat();
    return rasterAtlas(frames.slice(0, ghostLimit), { ...options, fontFiles: [font] });
  }

  const frames = paid(pack === 'icons' ? icons : unique).slice(0, ghostLimit)
    .map((icon, index) => ({ icon, state: icon.states[index % icon.states.length] }));
  return iconAtlas(frames, tileWidth, ghostColumns);
};
