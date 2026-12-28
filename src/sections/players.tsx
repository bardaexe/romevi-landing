// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { ArrowUpRight, Download } from 'lucide-react';
import { LinkButton } from '../components/ui';
import { playerFacts, steps } from '../content/players';
import { site } from '../site';
import { Audience, Facts } from './audience';

export function Players() {
  return (
    <Audience
      id="players"
      eyebrow="For players"
      title="Find a server, press Join."
      intro={
        <>
          <p>
            The launcher installs ROME VI, keeps it up to date, signs you in and starts the game. The{' '}
            <a href={site.servers} className="text-accent-fg underline underline-offset-4">
              server list
            </a>{' '}
            is open to everyone, also without an account.
          </p>
          <p>ROME VI ships no game files and downloads none. You play with your own copy of GTA VI.</p>
          <p>
            Already playing in a runtime such as VODKA? ROME VI is{' '}
            <a href={site.mod} className="text-accent-fg underline underline-offset-4">
              one file in its mods folder
            </a>
            .
          </p>
        </>
      }
      actions={
        <>
          <LinkButton href={site.download} variant="primary" size="md">
            <Download aria-hidden="true" />
            Download the launcher
          </LinkButton>
          <LinkButton href={site.register} variant="secondary" size="md">
            Make an account
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </>
      }
    >
      <ol className="grid gap-3 sm:grid-cols-2">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-lg border border-line bg-fill-1 p-5">
            <span className="font-display font-semibold text-accent-fg text-secondary tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-semibold text-fg text-lead">{s.title}</h3>
            <p className="mt-1 text-fg-3 text-secondary">{s.text}</p>
          </li>
        ))}
      </ol>
      <Facts items={playerFacts} />
    </Audience>
  );
}
