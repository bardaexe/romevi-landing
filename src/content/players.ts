// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { Fact } from './types';

/** The four steps from nothing to playing, numbered on the page. */
export const steps: Fact[] = [
  { title: 'Make an account', text: 'On the ROME VI portal. Accounts are for people 18 or older.' },
  { title: 'Install the launcher', text: 'The installer for Windows, or the AppImage or .deb package for Linux.' },
  { title: 'Install a build', text: 'Point the launcher at your game files and install Release, the tested build.' },
  { title: 'Join a server', text: 'Pick one from the server list and press Join.' },
];

export const playerFacts: Fact[] = [
  {
    title: 'Server list',
    text: 'Every listed server that is online, the busiest first. Search by name, owner or country, or narrow it by tag.',
  },
  { title: 'Friends', text: 'See which friends are online and where they play, and join them from the list.' },
  {
    title: 'Channels',
    text: "Release is the tested build for everyone. Dev is the team's working build, for accounts with the developer role.",
  },
  { title: 'Game settings', text: 'Set up the game from the launcher. Many settings apply while you play.' },
  {
    title: 'Your data',
    text: 'While you play on servers, ROME VI records what your player does, to fight cheating, and keeps it 90 days. You read this and accept it before your first server.',
  },
];
