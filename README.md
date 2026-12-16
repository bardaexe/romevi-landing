# ROME VI landing page

The public front page of ROME VI (romevi.net): what ROME VI is, the launcher download, and the way
in for players, server owners and developers. It links to the portal (portal.romevi.net) and the
docs (docs.romevi.net).

## How it is built

- Vite, React and Tailwind CSS 4, in TypeScript, like the portal's web app.
- React runs only at build time. `vite.config.ts` renders `src/entry-server.tsx` to plain HTML
  into `index.html`; the output in `dist/` is one HTML page, one CSS file, fonts and images. The
  page ships no JavaScript, no analytics and no tracking.
- The look is the launcher's (romevi-client `src/styles.css` and `docs/DESIGN.md`): the same
  colour tokens, type (Inter, Schibsted Grotesk, Yellowtail in the wordmark), radius and the
  ROME VI mark. The pink under white button text is one step deeper (`#d53083`) so the label
  passes WCAG AA.
- Fonts are self-hosted Latin subsets in `public/fonts/` (Inter and Schibsted Grotesk under the
  SIL Open Font License, Yellowtail under the Apache License 2.0; `public/fonts/LICENSE.txt`).

| File              | What it is                                                                    |
| ----------------- | ----------------------------------------------------------------------------- |
| `src/app.tsx`     | The page: header, hero, players, server owners, developers, community, footer |
| `src/site.ts`     | Every outside link (portal, downloads, docs, community)                       |
| `src/components/` | The wordmark, buttons, the launcher picture and the code cards                |
| `src/styles.css`  | Theme tokens, fonts and the hero's entrance                                   |
| `vercel.json`     | Security headers and caching for Vercel                                       |

The community link is empty in `src/site.ts` until the Fluxer invite is chosen; the page then says
the invite opens soon. Put the invite URL in `community` to show a **Join on Fluxer** button and a
footer link.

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

The page's code is free software: you can redistribute it and/or modify it under the terms of
the GNU General Public License as published by the Free Software Foundation, either version 3 of
the License, or (at your option) any later version. See `LICENSE`. The fonts keep their own
licenses. The names "ROME VI" and "Rage Online Modding Engine VI" and the ROME VI logos and
artwork are not covered by the GPL: see `TRADEMARKS.md`. The ROME VI portal's Licenses page
(https://portal.romevi.net/licenses) says where the source of every part of ROME VI is.
Contributing: `CONTRIBUTING.md`.

## Credits

`NOTICE.md` credits the fonts and libraries the page is built with. Game names, pictures and
marks belong to their owners.
