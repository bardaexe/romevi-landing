// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

/** Every outside address the page links to, in one place. */
export const site = {
  portal: 'https://portal.romevi.net',
  /** The portal's Downloads page: the launcher for Windows and Linux, and the server. The launcher's own updater points here. */
  download: 'https://portal.romevi.net/downloads',
  /** The public server list: anyone can look, playing needs an account. */
  servers: 'https://portal.romevi.net/browse',
  register: 'https://portal.romevi.net/register',
  privacy: 'https://portal.romevi.net/privacy',
  docs: 'https://docs.romevi.net',
  /** The guides and lists people look for, each by its own page. */
  install: 'https://docs.romevi.net/owners/install',
  firstResource: 'https://docs.romevi.net/developers/first-resource',
  reference: 'https://docs.romevi.net/reference',
  natives: 'https://docs.romevi.net/natives',
  /** ROME VI as a mod in the game runtime a player already has. */
  mod: 'https://docs.romevi.net/players/other-launchers',
  /** The docs' Credits page: everyone whose work ROME VI is built on. */
  credits: 'https://docs.romevi.net/players/credits',
  /**
   * The ROME VI community on Fluxer: a never-expiring invite to #welcome. Empty means the page
   * says the community opens soon and shows no link.
   */
  community: 'https://fluxer.gg/28qlDRxj',
} as const;
