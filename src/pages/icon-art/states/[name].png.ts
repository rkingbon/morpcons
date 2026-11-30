import type { APIRoute, GetStaticPaths } from 'astro';
import type { MorpConDefinition } from 'morpcons/core';
import { icons } from 'morpcons/icons';
import { iconAtlas } from '../../../lib/server/icon-atlas';

export const prerender = true;

export const getStaticPaths: GetStaticPaths = () =>
  icons.map((icon) => ({ params: { name: icon.name }, props: { icon } }));

export const GET: APIRoute<{ icon: MorpConDefinition }> = ({ props: { icon } }) => iconAtlas(
  icon.states.map((state) => ({ icon, state })),
  224,
  icon.states.length,
);
