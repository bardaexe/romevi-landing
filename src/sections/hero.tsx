// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { BookOpen, Download } from 'lucide-react';
import { LauncherPicture } from '../components/launcher-picture';
import { beat, COLUMN, classNames, Eyebrow, LinkButton } from '../components/ui';
import { site } from '../site';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="vice-texture pointer-events-none absolute inset-0" />
      <div className={classNames(COLUMN, 'relative pt-16 pb-20 sm:pt-24 sm:pb-28')}>
        <div className="max-w-[920px]">
          <Eyebrow className="enter-fade" style={beat(0)}>
            Multiplayer for GTA VI
          </Eyebrow>
          <h1
            id="hero-title"
            className="enter mt-4 font-bold font-display text-[40px] text-fg leading-[44px] tracking-[-0.035em] sm:text-[60px] sm:leading-[62px]"
            style={beat(0, 12)}
          >
            Play GTA VI online, on servers the community runs.
          </h1>
          <p className="enter mt-6 max-w-[60ch] text-[17px] text-fg-2 leading-[28px]" style={beat(80, 8, 500)}>
            ROME VI is a free multiplayer platform for GTA VI on PC, made by the community. Get the launcher, pick a server and join. Server
            owners host their own worlds, and developers write what happens in them.
          </p>
          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={beat(140, 6, 500)}>
            <LinkButton href={site.download} variant="primary" size="lg">
              <Download aria-hidden="true" />
              Download the launcher
            </LinkButton>
            <LinkButton href={site.docs} variant="secondary" size="lg">
              <BookOpen aria-hidden="true" />
              Read the docs
            </LinkButton>
          </div>
          <p className="enter-fade mt-5 text-secondary text-fg-3" style={beat(140)}>
            For Windows 10 and 11, and Linux. You need your own copy of GTA VI and a ROME VI account.
          </p>
        </div>

        <div className="enter mt-14 sm:mt-20" style={beat(200, 16, 700)}>
          <LauncherPicture />
        </div>
      </div>
    </section>
  );
}
