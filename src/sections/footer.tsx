// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { Logo } from '../components/brand';
import { COLUMN, classNames } from '../components/ui';
import { site } from '../site';

export function Footer() {
  const links = [
    { href: site.download, label: 'Download' },
    { href: site.servers, label: 'Server list' },
    { href: site.install, label: 'Host a server' },
    { href: site.reference, label: 'Script reference' },
    { href: site.docs, label: 'Docs' },
    { href: site.privacy, label: 'Privacy' },
    ...(site.community ? [{ href: site.community, label: 'Community' }] : []),
    { href: site.credits, label: 'Credits' },
  ];
  return (
    <footer className="border-line border-t">
      <div className={classNames(COLUMN, 'py-12')}>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <span className="flex items-center gap-2.5">
            <Logo className="h-8" />
            <span className="font-display font-extrabold text-[17px] text-fg tracking-[-0.02em]">ROME VI</span>
          </span>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-body text-fg-2 transition-colors duration-150 hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 space-y-2 border-line border-t pt-6 text-caption text-fg-3">
          <p>
            ROME VI is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. You need your own copy of GTA VI. Portal
            accounts are for people 18 or older.
          </p>
          <p>© 2026 ROME VI</p>
        </div>
      </div>
    </footer>
  );
}
