// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { Fact } from './types';

export const ownerFacts: Fact[] = [
  {
    title: 'Windows or Linux',
    text: '64-bit, on your hardware or a rented machine. The server never runs the game and needs no game files.',
  },
  { title: 'One UDP port', text: 'Open one port to the internet. Nothing listens on TCP.' },
  {
    title: 'Built in',
    text: 'A SQLite database, permissions, kick and ban commands, and a live console. No database server to set up.',
  },
  { title: 'Your own rules', text: 'Spawns, chat, jobs, money and game modes are resources: use the examples or write your own.' },
  { title: 'License key', text: 'Each server runs with a license key that you make on the portal.' },
];
