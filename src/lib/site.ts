/**
 * Public, build-time site configuration. Values come from PUBLIC_* env vars
 * (see .env.example). Nothing secret belongs here.
 */
import {
  PUBLIC_POLAR_CHECKOUT_PERSONAL_URL,
  PUBLIC_POLAR_CHECKOUT_TEAM_URL,
  PUBLIC_POLAR_PORTAL_URL,
  PUBLIC_PRICE_PERSONAL,
  PUBLIC_PRICE_TEAM,
  PUBLIC_TEAM_SEATS,
} from 'astro:env/client';

const httpsUrl = (v?: string) => (v && /^https:\/\/[^\s]+$/.test(v.trim()) ? v.trim() : null);

export const site = {
  name: 'MorpCons',
  tagline: 'Icons that morph between states.',
  version: '0.2.0',
  freeZip: '/downloads/morpcons-free-0.2.0.zip',
  portalUrl: httpsUrl(PUBLIC_POLAR_PORTAL_URL),
  plans: {
    personal: {
      id: 'personal',
      name: 'Personal',
      price: PUBLIC_PRICE_PERSONAL?.trim() || null,
      checkout: httpsUrl(PUBLIC_POLAR_CHECKOUT_PERSONAL_URL),
      blurb: 'One developer, unlimited projects — including client work.',
    },
    team: {
      id: 'team',
      name: 'Team',
      price: PUBLIC_PRICE_TEAM?.trim() || null,
      checkout: httpsUrl(PUBLIC_POLAR_CHECKOUT_TEAM_URL),
      seats: Number(PUBLIC_TEAM_SEATS) || 10,
      blurb: `Up to ${Number(PUBLIC_TEAM_SEATS) || 10} people at one company, sharing one key.`,
    },
  },
};

export const checkoutReady = Boolean(site.plans.personal.checkout || site.plans.team.checkout);
export const primaryCheckout = site.plans.personal.checkout || site.plans.team.checkout;
