# CLAUDE.md: my-portfolio

Personal site of Kinlo Tangiri, live at `https://www.kinloephraim.com`. Static React app, no
backend. This repo is public: nothing private goes into any tracked file. See `README.md` for the
stack, routes and how content is edited.

Writing on the site and in docs: sentence case, plain verbs, no em dashes, and every figure,
date and claim backed by a source.

## SDLC

- Commands:
  - lint `npm run lint` (src/, e2e/, scripts/ and `*.config.ts`, 0 warnings allowed)
  - typecheck `npm run typecheck` (`tsconfig.json` for src/, `tsconfig.node.json` for e2e/,
    scripts/ and the config files)
  - unit and integration `npm test` (Vitest, jsdom, files `src/**/*.test.{ts,tsx}`)
  - build `npm run build` (prebuild writes `public/sitemap.xml`, then `tsc -b`)
  - size `npm run check:size` (reads `dist/`, or the folder given as an argument)
  - end-to-end `npm run test:e2e` (Playwright, Chromium, against `vite preview` on port 4321)
  - production audit `npm run audit:prod`
- Parallel end-to-end runs in one checkout: `E2E_PORT=<port> E2E_OUTDIR=dist-e2e-<nn> npx
playwright test e2e/<file>`. Never use ports 5173, 5174 or 4321 for a second run.
- Node: 24 (`.nvmrc`, `engines`).
- Budgets, from the 2026-12-04 baseline:
  - home page JavaScript at or under 106 kB gzip; `check:size` fails above it. 106 kB is the
    old site's like-for-like figure: what its home page loaded, counted by the same rule.
  - CSS at or under 5.89 kB gzip without the `@font-face` rules (reported, not gated).
  - measured at the end of the redesign (2026-12-04, Vite 8): home page JavaScript 100.74 kB
    (89.55 kB loaded by every page plus 11.19 kB for Home), CSS 5.87 kB without font rules
    (6.18 kB in all), `npm run build` about 5 s with the sitemap and `tsc -b` (`vite build`
    alone about 2 s).
  - runtime, one lab run (Chrome DevTools trace, mobile viewport, 4x CPU, Slow 4G, preview
    build, before the Vite 8 move): LCP 2.1 s. Layout shift on Home is gated at 0.1 by `e2e/shell.spec.ts` (390 px, the
    Home chunk held back 500 ms); it measured 0.31 before the loading state kept one viewport
    of space, 0 after.
- Environments: local (`npm run dev`), Vercel preview deployments per branch (to confirm),
  production `https://www.kinloephraim.com` (the apex redirects to `www`). No staging.
- Deploy path: pull request into `main`, CI green, merge on the owner's yes, Vercel builds `main`.
- Rollback: revert the merge commit on `main`, or promote the previous deployment in Vercel.
- Monitoring: none. No error tracker, no analytics, no uptime check.
- Records: feature records go in `docs/features/`.

## Security

- Data classes: all site content is public. The only personal data in the repo is the owner's
  name and the contact details the site publishes on purpose. The site collects and stores no
  visitor data.
- Access control matrix: not applicable. There are no accounts, no backend and no database.
  Every visitor is signed out; every page and every file in `dist/` is public.
- Never in the repo or the bundle: `.env` files, API keys or tokens of any kind, private keys,
  CV or ID scans, phone numbers, a street address, passwords, details of an unfixed
  vulnerability, analytics or tracker snippets without the owner's decision, `.map` files
  (`sourcemap: false` stays), a committed `dist/`.
- Secrets inventory: none. If one is ever needed: name it here, keep the value in Vercel's
  environment settings only, never in a `VITE_*` variable.
- Third parties: no page contacts another host on load (`e2e/network.spec.ts`). Fonts are
  self-hosted. The Spotify player on the KET Academy podcast article loads only after a click,
  in a frame with
  `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"`.
  Do not add scripts, trackers, fonts from a service or embeds without the owner's yes.
- Headers in `vercel.json`, which must match what `https://www.kinloephraim.com/` serves:
  `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`,
  `Strict-Transport-Security` (no `preload`). CSP: `default-src 'self'; script-src 'self';
style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; frame-src
https://open.spotify.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
object-src 'none'`. `src/headers.test.ts` checks the string; `vite.config.ts` serves the same
  headers from `vite preview`, so the end-to-end tests run under them. There is no CSP meta tag
  in `index.html` (the dev server's inline refresh script needs that). Check after each deploy
  with `curl -sI https://www.kinloephraim.com/`.
- Client code rules: no `dangerouslySetInnerHTML`, `eval` or `new Function`; every
  `target="_blank"` link has `rel="noopener noreferrer"`; `localStorage` holds the theme only;
  `ErrorBoundary` shows error details only under `import.meta.env.DEV`; no inline script in
  `index.html` (the theme script is `public/theme-init.js`).
- `security.txt`: lives in `public/.well-known/`, its contact is the site's email in
  `src/data/constants.ts` and matches `SECURITY.md` (`e2e/shell.spec.ts` checks it), renew
  `Expires` before 2027-12-31.
- Checks: `npm run audit:prod` in CI fails on any advisory rated high or above; run the full
  `npm audit` before a release. GitHub secret scanning and push protection stay on.
- A leaked secret: tell the owner. Rotate first, then clean history, each on his yes.

## Branching

- `main` is the only long-lived branch. Every change goes on a branch (`feat/...`, `fix/...`, `chore/...`,
  `docs/...`) cut from `main`, then a pull request into `main`, merged on the owner's yes.
- Never push to `main` directly. `dev` and `staging` are not used; add them only when the owner
  asks.

## Orchestration

- Orchestration working files in `.orchestration/` are local and git-ignored.
