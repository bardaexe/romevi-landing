// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { classNames } from './ui';

/** The width of public/logo.png in pixels. */
const LOGO_SOURCE_WIDTH = 180;
/** The height of public/logo.png in pixels. */
const LOGO_SOURCE_HEIGHT = 128;

/** The ROME VI mark (the launcher's public/logo.png, with room for its glow). Size it by height; 180 x 128 at source. */
export function Logo({ className }: { className?: string }) {
  return (
    <picture>
      <source srcSet="/logo.webp" type="image/webp" />
      <img
        src="/logo.png"
        alt=""
        width={LOGO_SOURCE_WIDTH}
        height={LOGO_SOURCE_HEIGHT}
        decoding="async"
        draggable={false}
        className={classNames('w-auto select-none', className)}
      />
    </picture>
  );
}

/**
 * "ROME VI" as the launcher sets it: the mark, then the name heavy; a script word after it when given.
 * The script font holds only the letters of "Launcher" (public/fonts/LICENSE.txt): another word needs a new subset.
 */
export function Wordmark({ script, size = 'md' }: { script?: string; size?: 'sm' | 'md' }) {
  const small = size === 'sm';
  return (
    <span className={classNames('flex items-center', small ? 'gap-2' : 'gap-2.5')}>
      <Logo className={small ? 'h-6' : 'h-8'} />
      <span className="flex items-baseline leading-none">
        <span className={classNames('font-display font-extrabold text-fg tracking-[-0.02em]', small ? 'text-[15px]' : 'text-[19px]')}>
          ROME VI
        </span>
        {script && <span className={classNames('ml-1 font-script text-accent-fg', small ? 'text-[18px]' : 'text-[22px]')}>{script}</span>}
      </span>
    </span>
  );
}
