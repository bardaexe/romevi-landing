// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { cx } from './ui';

/** The ROME VI mark (the launcher's public/logo.png, with room for its glow). Size it by height; 180 x 128 at source. */
export function Logo({ className }: { className?: string }) {
  return (
    <picture>
      <source srcSet="/logo.webp" type="image/webp" />
      <img
        src="/logo.png"
        alt=""
        width={180}
        height={128}
        decoding="async"
        draggable={false}
        className={cx('w-auto select-none', className)}
      />
    </picture>
  );
}

/**
 * "ROME VI" as the launcher sets it: the mark, then the name heavy; a script word after it when given.
 * The script font holds only the letters of "Launcher" (public/fonts/LICENSE.txt): another word needs a new subset.
 */
export function Wordmark({ script, size = 'md' }: { script?: string; size?: 'sm' | 'md' }) {
  const sm = size === 'sm';
  return (
    <span className={cx('flex items-center', sm ? 'gap-2' : 'gap-2.5')}>
      <Logo className={sm ? 'h-6' : 'h-8'} />
      <span className="flex items-baseline leading-none">
        <span className={cx('font-display font-extrabold text-fg tracking-[-0.02em]', sm ? 'text-[15px]' : 'text-[19px]')}>ROME VI</span>
        {script && <span className={cx('ml-1 font-script text-accent-fg', sm ? 'text-[18px]' : 'text-[22px]')}>{script}</span>}
      </span>
    </span>
  );
}
