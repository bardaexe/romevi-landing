// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { ArrowUpRight } from 'lucide-react';
import { COLUMN, classNames, Eyebrow, LinkButton } from '../components/ui';
import { site } from '../site';

export function Community() {
  return (
    <section aria-labelledby="community-title" className="border-line border-t py-20 sm:py-24">
      <div className={classNames(COLUMN, 'flex flex-col items-start justify-between gap-8 md:flex-row md:items-center')}>
        <div>
          <Eyebrow>Community</Eyebrow>
          <h2 id="community-title" className="mt-3 font-bold font-display text-[28px] text-fg leading-[34px] tracking-[-0.025em]">
            Talk to the team and other players.
          </h2>
          <p className="mt-3 max-w-[52ch] text-[16px] text-fg-2 leading-[26px]">
            Our community lives on Fluxer: news, help with servers and resources, and people to play with.
          </p>
        </div>
        {site.community ? (
          <LinkButton href={site.community} variant="secondary" size="lg">
            Join on Fluxer
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        ) : (
          <p className="rounded-lg border border-line-2 border-dashed px-5 py-3 text-body text-fg-3">The invite opens soon.</p>
        )}
      </div>
    </section>
  );
}
