# Portfolio

The personal site of Kinlo Tangiri: work, experience, writing and a reading list.
Live at [www.kinloephraim.com](https://www.kinloephraim.com).

It is a static single-page app. There is no backend, no account, no form and no database.
Every page is public.

## Stack

- React 18, TypeScript (strict), Vite 8, Tailwind CSS 3
- React Router 7 for routes, React Helmet Async for page titles and meta tags
- Fonts served from the site through Fontsource (Bricolage Grotesque, IBM Plex Sans)
- Vitest and Testing Library for unit tests, Playwright for end-to-end tests
- Hosted on Vercel; headers and rewrites in `vercel.json`

Node 24 (`.nvmrc`, `engines` in `package.json`).

## Commands

```bash
npm ci                  # install from the lockfile
npm run dev             # dev server
npm run lint            # ESLint over src/, e2e/, scripts/ and the config files, 0 warnings allowed
npm run typecheck       # tsc for src/ (tsconfig.json) and Node code (tsconfig.node.json)
npm test                # unit tests (Vitest)
npm run build           # writes public/sitemap.xml, typechecks src/, builds into dist/
npm run check:size      # gzip size of the home page JavaScript against the 106 kB budget
npm run preview         # serve the production build locally
npm run test:e2e        # build, serve and run the Playwright specs in e2e/
npm run audit:prod      # npm audit of production dependencies, fails at high severity or above
```

`npm run test:e2e` needs a browser once: `npx playwright install chromium`.
`npm run check:size` reads `dist/` by default; pass another build folder as an argument:
`npm run check:size -- <build folder>`.

## Routes

| Path | Page |
|---|---|
| `/` | Home: tagline, three selected projects, recognition and education |
| `/work` | All projects, in three groups |
| `/work/<slug>` | One case study per project |
| `/experience` | Roles, newest first |
| `/writing` and `/blog` | Articles (one page, two addresses) |
| `/blog/<id>` | One article |
| `/reading` | Papers the field of AI is built on |
| `/projects` | Redirects to `/work` |
| `/misc` | Redirects to `/#recognition` |

The route table is in `src/routes.tsx`. Every page is a lazy chunk. An unknown address shows the
not-found page.

## Editing content

All content is TypeScript data in `src/data/`:

- `projects.ts`: the projects and their case studies. Types in `src/types/project.ts`.
- `experience.ts`, `education.ts`, `recognition.ts`: the CV sections.
- `reading.ts`: the reading list.
- `blog-posts.ts`: article metadata (id, title, date, description). The article text is a component
  in `src/articles/`, registered by its `content` key in `src/pages/BlogPost.tsx`.
- `constants.ts`: name, tagline, page title, description, navigation, contact links, CV link.

`src/data/data.test.ts` checks the data files. `scripts/generate-sitemap.mjs` reads the project
slugs and article ids on every build and fails if it cannot read them; when you add or remove a
project, update `EXPECTED_PROJECTS` in that script.

Copy rules: sentence case, plain verbs, no em dashes, and only statements that can be backed up.

## Deploy

Changes go through a pull request into `main`, merged on the owner's yes. Vercel builds `main` and
serves `dist/` (build command: the Vercel default, `npm run build`; to confirm in the Vercel
project settings). CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, build, a
check that the committed sitemap matches the data, the size budget, end-to-end tests (routes,
pages, accessibility with axe in light and dark, network and CSP, the site shell) and the
production audit on every pull request.

`npm run preview` sends the same headers as production, Content Security Policy included:
`vite.config.ts` reads them from `vercel.json`.

Rollback: revert the merge commit on `main`, or promote the previous deployment in Vercel.

## More

- [CLAUDE.md](./CLAUDE.md): working rules for this repo (commands, budgets, security, branching)
- [SECURITY.md](./SECURITY.md): how to report a security problem
