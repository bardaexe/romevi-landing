// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { ArrowUpRight, BookOpen } from 'lucide-react';
import { CodeCard } from '../components/code';
import { LinkButton } from '../components/ui';
import { developerFacts } from '../content/developers';
import { resourceFile, resourceLua } from '../content/samples/resource.lua';
import { site } from '../site';
import { Audience, Facts } from './audience';

export function Developers() {
  return (
    <Audience
      id="developers"
      eyebrow="For developers"
      title="Write resources in Pluto."
      intro={
        <>
          <p>
            A resource is a folder with a{' '}
            <code className="rounded-xs bg-fill-2 px-1 py-0.5 font-mono text-[14px] text-fg">manifest.lua</code> and scripts in Pluto, a
            superset of Lua 5.5. It runs on the server only, so players never receive your code.
          </p>
          <p>
            The docs explain how the parts fit together, and the reference lists every class and hook. The{' '}
            <a href={site.natives} className="text-accent-fg underline underline-offset-4">
              game natives
            </a>{' '}
            have a list of their own.
          </p>
        </>
      }
      actions={
        <>
          <LinkButton href={site.firstResource} variant="primary" size="md">
            <BookOpen aria-hidden="true" />
            Write your first resource
          </LinkButton>
          <LinkButton href={site.reference} variant="secondary" size="md">
            Script reference
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </>
      }
    >
      <CodeCard file={resourceFile} language="lua" code={resourceLua} />
      <Facts items={developerFacts} />
      <p className="text-fg-3 text-secondary">
        ROME VI is young. Parts of the shared world are built but not yet tried in the game, and the docs say which.
      </p>
    </Audience>
  );
}
