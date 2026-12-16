// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { Fact } from './types';

export const developerFacts: Fact[] = [
  {
    title: 'Class-style API',
    text: 'Player, Vehicle, Command, Storage, Database, Http and more, each documented with every parameter.',
  },
  {
    title: 'Pages',
    text: 'HTML, CSS and JavaScript drawn over the game: a HUD, a menu, a shop. A page talks to its script on the server.',
  },
  {
    title: 'In-game functions',
    text: "Code that must run every frame in a player's game, written in your server script, with the game's natives.",
  },
  { title: 'Several worlds', text: 'Routing buckets keep players, entities, time and weather apart on one server.' },
  { title: 'The server decides', text: "Money, items and permissions live on the server, out of players' reach." },
];
