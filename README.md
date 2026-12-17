# ROME VI landing page

The public front page of ROME VI (romevi.net): what ROME VI is, the launcher download, and the way
in for players, server owners and developers. It links to the portal (portal.romevi.net) and the
docs (docs.romevi.net).

## How it is built

- Vite, React and Tailwind CSS 4, in TypeScript, like the portal's web app.
- React runs only at build time. A Vite plugin (`build/prerender.ts`) renders
  `src/entry-server.tsx` to plain HTML into `index.html`; the output in `dist/` is one HTML
  page, one CSS file, fonts and images. The page ships no JavaScript, no analytics and no
  tracking.
- The look is the launcher's (romevi-client `src/styles.css` and `docs/DESIGN.md`): the same
  colour tokens, type (Inter, Schibsted Grotesk, Yellowtail in the wordmark), radius and the
  ROME VI mark. The pink under white button text is one step deeper (`#d53083`) so the label
  passes WCAG AA.
- Fonts are self-hosted Latin subsets in `public/fonts/` (Inter and Schibsted Grotesk under the
  SIL Open Font License, Yellowtail under the Apache License 2.0; `public/fonts/LICENSE.txt`).
  Yellowtail is cut down to the letters of "Launcher", the one word set in it; another word
  needs a new subset of the full font (Google Fonts), made with fontTools' `pyftsubset`.

| File                   | What it is                                                                                |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| `src/page.tsx`         | The page: the sections in order, nothing else                                             |
| `src/sections/`        | One file per section: header, hero, players, server owners, developers, community, footer |
| `src/content/`         | The words and lists the sections show, and the two code samples (`samples/`)              |
| `src/components/`      | The wordmark, buttons, the launcher picture and the code cards                            |
| `src/site.ts`          | Every outside link (portal, downloads, docs, community)                                   |
| `src/styles.css`       | Theme tokens, fonts and the hero's entrance                                               |
| `src/entry-server.tsx` | Renders the page to HTML                                                                  |
| `build/prerender.ts`   | The Vite plugin that puts that HTML into `index.html`                                     |
| `vercel.json`          | Security headers and caching for Vercel                                                   |

Imports go one way, and `npm run lint` fails on any other (Biome's `noRestrictedImports`, set
per folder in `biome.json`): `components/` imports nothing from `sections/`, `content/`, `site.ts`
or the page; `content/` imports nothing outside itself; `sections/` use `components/`,
`content/` and `site.ts`; the page imports only `sections/`.

Two naming rules hold for all code here (the owner's, for every ROME VI repository):

- **No magic numbers.** A number whose meaning isn't obvious gets a named constant with a short
  doc comment saying what it is (`NEARLY_FULL_SHARE`, `LOGO_SOURCE_WIDTH`). Obvious ones stay
  as they are: 0, 1, clear indexes, loop steps. Tailwind classes, CSS and design values such as
  the hero's entrance timings are not in scope.
- **No shortened names.** Don't bind a long path or value to a short name to save typing.
  Names say what the thing is (`server`, `build`, `classNames`, not `s`, `b`, `cx`); imports
  are fine, cryptic aliases are not. Plain loop counters (`i`), coordinates (`x`, `y`), `e` for
  an event in a handler and `_` are the exceptions.

The two code samples in `src/content/samples/` are real ROME VI code: every `server.cfg` command
and every class, hook and method in them must exist in the docs' reference. Change them when the
server changes. `npm run check:samples` checks them against the reference of a romevi-docs
checkout beside this one (`node scripts/check-samples.mjs <romevi-docs>` for another place), and
`npm run check` runs it, so `npm run check` needs romevi-docs checked out beside this repository.
Vercel runs only `npm run build`, which needs nothing outside this repository.

The community link in `src/site.ts` is the Fluxer invite: the community section shows a
**Join on Fluxer** button and the footer a Community link. Leave `community` empty and the page
says the invite opens soon instead, with no link.

## Run

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:5180, renders the page on every request
```

## Check and build

```sh
npm run lint       # Biome: lint (with accessibility rules) and formatting
npm run typecheck  # tsc
npm run build      # typecheck, then the static site into dist/
npm run preview    # serves dist/ at http://localhost:5181
npm run check:samples  # the code samples against ../romevi-docs/content/romevi-api.json
npm run check      # all of the above but preview
npm run format     # fixes formatting and import order
```

## Deploy on Vercel

The site is static: Vercel builds it with `npm run build` and serves `dist/` (both are set in
`vercel.json`). Nothing needs environment variables.

1. In Vercel, **Add New > Project** and import the GitHub repository `bardaexe/romevi-landing`.
2. Framework preset: **Vite** (picked from `vercel.json`). Leave the build command, output
   directory and install command as they are. Deploy.
3. Open the deployment's preview URL and check the page.
4. In the project's **Settings > Domains**, add `romevi.net` and `www.romevi.net`. Make one of
   them the primary and let Vercel redirect the other to it (the page's canonical URL is
   `https://romevi.net/`, so make the bare domain primary).
5. Point DNS where `romevi.net` is managed, as Vercel shows for each domain: for the bare domain
   an `A` record to Vercel's address, for `www` a `CNAME` to Vercel's. Leave the records for
   `portal.romevi.net`, `api.romevi.net` and `docs.romevi.net` as they are.
6. Vercel issues the HTTPS certificates when DNS answers. Each push to `main` then deploys to
   production; other branches get preview URLs.

## Rules for the content

- ROME VI is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive; the
  footer says so. No Rockstar or Take-Two logos, game art, screenshots or trailer material.
- Portal accounts are for people 18 or older.
- Features named on the page come from the ROME VI docs. When the docs change, check the page.

## License

The page's code is source-available, not open source: it is under the ROME VI Source-Available
License 1.0 (`LICENSES/ROMEVI-1.0.md`). The fonts keep their own licenses. `LICENSE` is the exact
list, `NOTICE.md` the credits, and `CONTRIBUTING.md` says how to contribute. The ROME VI
portal's Licenses page (https://portal.romevi.net/licenses) covers every part of ROME VI.

"ROME VI" and its logos are not licensed. Game names, pictures and marks belong to their owners.
