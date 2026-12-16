// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { ReactNode } from 'react';
import { COLUMN, classNames, Eyebrow } from '../components/ui';
import type { Fact } from '../content/types';

/** One audience: its pitch on the left, what it gets on the right. */
export function Audience({
  id,
  eyebrow,
  title,
  intro,
  actions,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-line border-t py-20 sm:py-28">
      <div className={classNames(COLUMN, 'grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20')}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="mt-3 font-bold font-display text-[32px] text-fg leading-[38px] tracking-[-0.03em] sm:text-[40px] sm:leading-[46px]"
          >
            {title}
          </h2>
          <div className="mt-5 max-w-[46ch] space-y-4 text-[16px] text-fg-2 leading-[26px]">{intro}</div>
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        </div>
        <div className="min-w-0 space-y-10">{children}</div>
      </div>
    </section>
  );
}

/** Flat rows between hairlines, as the launcher's settings: a name, then one or two plain sentences. */
export function Facts({ items }: { items: Fact[] }) {
  return (
    <ul className="divide-y divide-line border-line border-y">
      {items.map((fact) => (
        <li key={fact.title} className="grid gap-1.5 py-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
          <h3 className="font-semibold text-fg text-lead">{fact.title}</h3>
          <p className="text-[15px] text-fg-2 leading-[24px]">{fact.text}</p>
        </li>
      ))}
    </ul>
  );
}
