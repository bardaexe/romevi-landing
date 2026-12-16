// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { Download } from 'lucide-react';
import { Wordmark } from '../components/brand';
import { COLUMN, classNames, LinkButton } from '../components/ui';
import { sectionLinks } from '../content/nav';
import { site } from '../site';

const NAV_LINK =
  'font-bold font-display text-[13px] text-fg-3 uppercase leading-[28px] tracking-[0.1em] transition-colors duration-150 hover:text-fg-2';

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-line border-b bg-page/70 backdrop-blur-lg">
      <div className={classNames(COLUMN, 'flex h-16 items-center justify-between gap-6')}>
        <a href="#top" className="-mx-1.5 rounded-md px-1.5 py-1" aria-label="ROME VI, back to the top">
          <Wordmark />
        </a>
        <nav aria-label="Sections" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={NAV_LINK}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.docs} className={NAV_LINK}>
                Docs
              </a>
            </li>
          </ul>
          <LinkButton href={site.download} variant="primary" size="sm">
            <Download aria-hidden="true" />
            Download
          </LinkButton>
        </nav>
      </div>
    </header>
  );
}
