// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: GPL-3.0-or-later

/** Every outside address the page links to, in one place. */
export const site = {
  portal: 'https://portal.romevi.net',
  /** The portal's Downloads page: the launcher for Windows and Linux, and the server. The launcher's own updater points here. */
  download: 'https://portal.romevi.net/downloads',
  register: 'https://portal.romevi.net/register',
  privacy: 'https://portal.romevi.net/privacy',
  docs: 'https://docs.romevi.net',
  /** Where ROME VI's source code is: every repository, public under the GPL. */
  source: 'https://github.com/bardaexe',
  /** The portal's Licenses page: the GPL, where each part's source is, and the credits. */
  licenses: 'https://portal.romevi.net/licenses',
  /** The docs' Credits page: everyone whose work ROME VI is built on. */
  credits: 'https://docs.romevi.net/players/credits',
  /**
   * The ROME VI community on Fluxer: a never-expiring invite to #welcome. Empty means the page
   * says the community opens soon and shows no link.
   */
  community: 'https://fluxer.gg/28qlDRxj',
} as const;
