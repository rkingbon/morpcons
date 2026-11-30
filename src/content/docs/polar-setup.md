---
title: Polar setup & hosting
description: For the site owner. Configure the Polar product, license-key and file benefits, checkout links, sandbox testing, and the server this site needs.
group: About
order: 52
---

This page is for whoever runs this site. Until these values are set, the site runs in **demo mode**: free icons work, Buy buttons are disabled with a note, and license unlock reports that it's unavailable. No fake checkout or fake unlock is ever shown.

## How the pieces fit

1. A visitor buys through **Polar hosted checkout** (one-time payment).
2. Polar grants two **benefits**: a **License key** and a **File downloads** benefit containing the full ZIP.
3. The customer finds both in their **Polar customer portal**.
4. In the Library, they paste the key. This site's server calls Polar's `POST /v1/license-keys/validate` with your organization token, organization id and benefit id. Only a key from **this** benefit unlocks.
5. The server sets a signed, HttpOnly cookie holding the key's **id** (never the key). Each paid download re-checks it with `GET /v1/license-keys/{id}`.

A redirect back from checkout proves nothing about payment: the `/thanks` page only explains where to find the key.

## 1. Create the product (start in the sandbox)

Use the sandbox first: <https://sandbox.polar.sh> (API `https://sandbox-api.polar.sh`). Sandbox and production need **separate** accounts, tokens and ids.

1. **Products → New product**, named for example *MorpCons — Personal*.
   - Pricing: **One-time**, **Fixed price** (your Personal price).
2. Create a second product, *MorpCons — Team*, also one-time and fixed price (your Team price). Mention the seat count in its description (the site shows `PUBLIC_TEAM_SEATS`, default 10).

## 2. Add the benefits

Create these once and attach them to **both** products:

1. **License key benefit**, for example *MorpCons license key*.
   - Prefix: `MORPCONS` (optional).
   - Expiration: none (lifetime).
   - Activation limit: off (this site doesn't use activations).
   - Copy the **benefit id** into `POLAR_BENEFIT_ID`.
2. **File downloads benefit**, for example *MorpCons full package*.
   - Create it with an initial ZIP in Polar, then copy its ID into `POLAR_DOWNLOAD_BENEFIT_ID`.
   - Use the release command below to add subsequent versions to this benefit.

Because both products share the same license-key benefit, one `POLAR_BENEFIT_ID` covers Personal and Team. A key from any **other** benefit (another product you sell) gets the "valid, but for a different product" message.

## 3. Checkout links

**Products → Checkout links → New link**, one per product (or one link with both products, which lets the buyer choose).

- Success URL: `https://YOUR-SITE/thanks?checkout_id={CHECKOUT_ID}`.
- Copy each link URL into `PUBLIC_POLAR_CHECKOUT_PERSONAL_URL` and `PUBLIC_POLAR_CHECKOUT_TEAM_URL`.

## 4. Organization access token

**Settings → Developers → New token**, with scopes **`license_keys:read`** and **`license_keys:write`** (the validate endpoint requires write). Put it in `POLAR_ACCESS_TOKEN`. It stays on the server and is never sent to browsers. Your organization id (in Settings) goes in `POLAR_ORGANIZATION_ID`.

## 5. Environment variables

Copy `.env.example` to `.env` (never commit it):

| Variable | Where | Example |
| --- | --- | --- |
| `POLAR_SERVER` | server | `sandbox` or `production` |
| `POLAR_ACCESS_TOKEN` | server, secret | `polar_oat_…` |
| `POLAR_ORGANIZATION_ID` | server | uuid |
| `POLAR_BENEFIT_ID` | server | uuid of the license-key benefit |
| `SESSION_SECRET` | server, secret | 32+ random characters |
| `MG_PRIVATE_DIR` | server | `release/private` |
| `TRUST_PROXY` | server | `true` only behind a proxy that sets `X-Forwarded-For` / `-Proto` |
| `PUBLIC_POLAR_CHECKOUT_PERSONAL_URL` | build | checkout link URL |
| `PUBLIC_POLAR_CHECKOUT_TEAM_URL` | build | checkout link URL |
| `PUBLIC_POLAR_PORTAL_URL` | build | `https://polar.sh/<org-slug>/portal` |
| `PUBLIC_PRICE_PERSONAL` / `PUBLIC_PRICE_TEAM` | build | `$49` (display only; Polar charges the product price) |

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`PUBLIC_*` values are baked into pages at **build time**, so rebuild after changing them. Server values are read at **runtime**.

### Publish an update to Polar

Create a separate Organization Access Token with `files:read`, `files:write`, `benefits:read`, and `benefits:write`. Save it as `POLAR_RELEASE_ACCESS_TOKEN` in your local `.env` or as a CI secret. Set `POLAR_DOWNLOAD_BENEFIT_ID` to the File Downloads benefit attached to both products. The command uses `POLAR_SERVER` and `POLAR_ORGANIZATION_ID` to select the target.

```bash
npm run release:polar -- --dry-run
npm run release:polar
```

The dry run checks that the current package can be packed without changing local release files or calling Polar. The release command uploads the versioned ZIP, adds it to the existing benefit, and saves the archive in `release/private/`. Earlier versions stay available in the customer portal. Run `npm run version:set patch` before publishing changed contents under a new version.

## 6. Test in the sandbox

1. Set the sandbox values, then run `npm run build && npm start`.
2. Buy through your checkout link with Stripe's test card `4242 4242 4242 4242` (any future date, any CVC).
3. Open the sandbox customer portal (`https://sandbox.polar.sh/<org-slug>/portal`) and copy the key. Sandbox emails only reach members of your sandbox organization.
4. In the Library: unlock with the key and check that the paid install code and downloads appear.
5. Try a wrong key (*not found*), a key from another product (*different product*), and revoke the key in the dashboard. The next paid download should be refused and the dialog should return to key entry.

## 7. Go to production

Repeat steps 1–4 in the production dashboard (<https://polar.sh>), set `POLAR_SERVER=production` and the production ids, token and links, then rebuild and redeploy.

## Hosting requirements

The marketing pages, Library and docs are static, but license validation and gated downloads **need a server**. The project uses `@astrojs/node` in standalone mode:

```bash
npm run build      # builds the site
npm start          # node ./dist/server/entry.mjs (PORT / HOST env vars supported)
```

- Any Node 22+ host works: a VPS, Render, Railway, Fly.io, or a container. Pure static hosting (GitHub Pages, S3) **cannot** run the license routes. If you deploy there, the site falls back to demo mode and paid files stay unavailable.
- `release/private/morpcons-full-*.zip` must exist on the server at `MG_PRIVATE_DIR`. It is never copied into `dist/client` or `public/`.
- Serve over **HTTPS** (session cookies are `Secure` on HTTPS). Behind a reverse proxy, set `TRUST_PROXY=true` so rate limiting sees real client IPs.
- Rate limiting and the status cache are **in memory**, which suits a single instance. If you run several instances, move them to a shared store such as Redis.
- On Vercel or Netlify, swap `@astrojs/node` for that platform's adapter. The API routes are standard Astro endpoints, but the full ZIP then needs object storage (read it from a private bucket in `src/pages/api/download/full.ts`).

## What is and isn't protected

- **Protected:** the readable paid source (`/api/icons/<id>/source`), the full package ZIP, and the paid install snippets. All require a fresh, positive Polar check.
- **Not protected, by design:** the Library's live previews run the real icons in the browser, so minified rendering code for every icon ships in the site's JavaScript. That is unavoidable for live previews. The key gates the readable source, types, examples, framework wrappers in the package, and updates. Usage rights come from the license terms.
