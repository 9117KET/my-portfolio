# Security

## What this site is

A static site: HTML, JavaScript, CSS, fonts and images built by Vite and served by Vercel. It has
no backend, no accounts, no forms and no database, and it sets no cookies. It stores one value in the
browser, the colour theme, in `localStorage`. It holds no secrets: there are no API keys and no
environment variables.

## What is in place

- Response headers, set in `vercel.json` for every path: `Content-Security-Policy`,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy` and `Strict-Transport-Security`
  (without `preload`).
- The Content Security Policy allows scripts, styles, fonts and connections from the site only,
  with no inline script and no inline style: `default-src 'self'; script-src 'self'; style-src
  'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; frame-src
  https://open.spotify.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
  object-src 'none'`. `vite preview` serves the same headers, so the end-to-end tests run under
  this policy and fail on any violation.
- No page contacts another host when it loads. Fonts are served from the site itself, not from a
  font service. The Spotify player on the KET Academy podcast article loads only after a click,
  in a sandboxed frame.
- No source maps in the production build.
- CI on every pull request: lint, typecheck, unit tests, build, end-to-end tests and
  `npm audit --omit=dev --audit-level=high`, which fails on any advisory rated high or above
  in a production dependency. The workflow's actions are pinned to commit SHAs and its token can only
  read the repository.

## Reporting a problem

Email **kinlotangiri1@gmail.com** with what you found, how to reproduce it and what it lets
someone do. Please do not open a public issue for it.

It is the address the site shows, and the same contact is in
[`/.well-known/security.txt`](https://www.kinloephraim.com/.well-known/security.txt)
(source: `public/.well-known/security.txt`). An end-to-end test checks that the two match.
