// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './page';

/** The page as plain HTML, for index.html. Run by vite.config.ts at build time and by the dev server. */
export function render(): string {
  return renderToStaticMarkup(<App />);
}
