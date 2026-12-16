// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { ComponentProps, CSSProperties, ReactNode } from 'react';

export const classNames = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');

/** The page's centred column: every section's content sits in it. */
export const COLUMN = 'mx-auto w-full max-w-[1160px] px-6 sm:px-10';

const variants = {
  // The launcher's primary action: pink, a soft accent shadow, white label.
  primary:
    'bg-accent-button text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_8px_24px_-8px_color-mix(in_srgb,var(--color-accent)_60%,transparent)] hover:bg-accent-button-hover',
  secondary: 'border border-line-2 bg-fill-2 text-fg hover:bg-fill-3',
  ghost: 'text-fg-2 hover:bg-fill-2 hover:text-fg',
} as const;

const sizes = {
  sm: 'h-8 px-3 text-secondary [&_svg]:size-3.5',
  md: 'h-9 px-4 text-body [&_svg]:size-4',
  lg: 'h-12 px-6 text-lead font-semibold tracking-[-0.01em] rounded-lg [&_svg]:size-[18px]',
} as const;

type LinkButtonProps = ComponentProps<'a'> & { variant?: keyof typeof variants; size?: keyof typeof sizes };

/** A link drawn as the launcher's button. Every action on the page leads somewhere, so all are links. */
export function LinkButton({ variant = 'secondary', size = 'md', className, ...props }: LinkButtonProps) {
  return (
    <a
      className={classNames(
        'press inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium [&_svg]:shrink-0',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

/** The sidebar's group label: small, bold, tracked, upper case. */
export function Eyebrow({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <p className={classNames('font-semibold text-[12px] text-fg-3 uppercase leading-[16px] tracking-[0.12em]', className)} style={style}>
      {children}
    </p>
  );
}

/** Timing for one element of the hero's entrance. */
export const beat = (delay: number, rise?: number, duration?: number) =>
  ({
    '--delay': `${delay}ms`,
    ...(rise === undefined ? {} : { '--rise': `${rise}px` }),
    ...(duration === undefined ? {} : { '--dur': `${duration}ms` }),
  }) as CSSProperties;
