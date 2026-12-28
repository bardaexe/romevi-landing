# Working on the ROME VI landing page: a guide for contributors and coding agents

This file is for everyone who changes this repository, people and AI coding agents alike. This is
the one-page site at https://romevi.net, rendered to static HTML at build time.
[CONTRIBUTING.md](CONTRIBUTING.md) has the license terms and the contributor agreement;
[README.md](README.md) explains the build and the deploy.

**Agents:** read this file and CONTRIBUTING.md before your first edit. If a request conflicts
with a hard rule, the rule wins: stop and say so in your answer.

## What is here

| Path                                         | What                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/page.tsx`                               | The page: the sections in order, nothing else                                |
| `src/sections/`                              | One file per section                                                         |
| `src/content/`                               | The words and lists the sections show, and the two code samples (`samples/`) |
| `src/components/`                            | Plain building blocks: wordmark, buttons, launcher picture, code cards       |
| `src/site.ts`                                | Every outside link (portal, server list, downloads, guides, community)       |
| `src/styles.css`                             | Theme tokens, fonts, the hero's entrance                                     |
| `src/entry-server.tsx`, `build/prerender.ts` | Render the page to HTML at build time                                        |
| `public/`                                    | Self-hosted font subsets and pictures                                        |

Imports go one way, and `npm run lint` fails on any other (Biome's `noRestrictedImports` in
`biome.json`): `components/` imports nothing from `sections/`, `content/`, `site.ts` or the page;
`content/` imports nothing outside itself; `sections/` use `components/`, `content/` and
`site.ts`; the page imports only `sections/`.

## Hard rules

1. **The page ships no JavaScript, analytics or tracking.** React runs only at build time.
2. **No game art or publisher marks.** No logos, game art, screenshots or trailer material of the
   game's publisher; the footer's disclaimer stays. No secrets or personal data.
3. **The samples are real.** Every `server.toml` table and key and every class, hook and method in
   `src/content/samples/` must exist in the docs' reference (`npm run check:samples`). Features
   named on the page come from the docs; when the server or the docs change, check the page.
4. **Self-contained.** The page links to the portal, the docs and the community, never to a
   repository file.
5. **Licenses:** the code is under the ROME VI Source-Available License (`LicenseRef-ROMEVI-1.0`);
   the fonts keep theirs. A new source file starts with its license header
   (`python scripts/check-licenses.py --fix`). GPL code never goes here.
6. **Portal accounts are for people 18 or older**; the page must not say otherwise.

## How code is written here

- One section per file, small components, the words in `content/`, links in `site.ts`.
- The look is the launcher's (its `src/styles.css` and `docs/DESIGN.md`): change the page with it.
- **No magic numbers.** A number whose meaning isn't obvious gets a named constant with a short
  doc comment (`NEARLY_FULL_SHARE`, `LOGO_SOURCE_WIDTH`). 0, 1, clear indexes, loop steps,
  Tailwind classes, CSS and design values stay.
- **No cryptic short names** (`server`, `build`, `classNames`, not `s`, `b`, `cx`). Loop counters,
  coordinates, `e` for an event in a handler and `_` are the exceptions.

## Build, test, check

Node 22.12 or newer. `npm run check` needs a romevi-docs checkout beside this one (for the
samples check).

```sh
npm run check                     # lint (Biome), typecheck, samples, build
python scripts/check-licenses.py
npm run format                    # fixes formatting and import order
```

## Git and deploys

- Small changes go straight on `main`. Use a branch only for a multi-phase plan or for agents
  working in parallel.
- Commit everything you change, in focused commits whose message says what and why. Outside
  contributors sign off (CONTRIBUTING.md).
- **A push to `main` deploys production** on Vercel. Push only after `npm run check` passes.

## For AI agents

- Read the files you change first. Run the checks yourself and report their real result lines;
  say what you could not run.
- Keep the diff to what was asked; put other ideas in your report, not in the code.
- Open design questions go to the owner first. Once the owner has decided, Opus 5.6
  researches, writes the plan and carries it out right after, with no second approval. While
  working, don't stop to ask what you can decide sensibly: decide, and list the decisions in your
  report.
- One agent per coherent piece of work, never one per file; parallel agents get their own
  worktree and branch, and the coordinating agent merges.
- An agent that only runs tests or checks and reports the result uses a light model (Sonnet, low
  effort); judging a failure and fixing it stays with Opus.
- Stop only processes you started (a dev or preview server you launched included). Never read or
  print secrets.
- No time estimates in plans or reports.
- **Plans, research notes and work logs are temporary.** When the work one describes is finished
  and merged, delete it in the same work; move what still holds into the lasting docs first.
  Never leave a finished plan behind, and never keep one "for history": git has it.
