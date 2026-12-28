// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { ArrowUpRight, Download } from 'lucide-react';
import { CodeCard } from '../components/code';
import { LinkButton } from '../components/ui';
import { ownerFacts } from '../content/owners';
import { serverToml, serverTomlFile } from '../content/samples/server.toml';
import { site } from '../site';
import { Audience, Facts } from './audience';

export function Owners() {
  return (
    <Audience
      id="owners"
      eyebrow="For server owners"
      title="Host your own server."
      intro={
        <>
          <p>
            A ROME VI server is one program that you run on your own PC or a rented machine. Players find it in the launcher's server list.
          </p>
          <p>
            You decide what your world is: the server starts as free roam, and everything else comes from the resources you add. Role play,
            racing or your own game mode: that is up to you.
          </p>
        </>
      }
      actions={
        <>
          <LinkButton href={site.download} variant="primary" size="md">
            <Download aria-hidden="true" />
            Download the server
          </LinkButton>
          <LinkButton href={site.install} variant="secondary" size="md">
            How to host a server
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </>
      }
    >
      <CodeCard file={serverTomlFile} language="toml" code={serverToml} />
      <Facts items={ownerFacts} />
    </Audience>
  );
}
