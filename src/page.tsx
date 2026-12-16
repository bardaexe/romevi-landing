// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { Community } from './sections/community';
import { Developers } from './sections/developers';
import { Footer } from './sections/footer';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Owners } from './sections/owners';
import { Players } from './sections/players';

/** The whole page: the sections in order, nothing else. */
export function App() {
  return (
    <>
      <a
        href="#main"
        className="-translate-y-20 fixed top-3 left-3 z-30 rounded-md bg-raised px-3 py-2 text-body text-fg shadow-float focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Players />
        <Owners />
        <Developers />
        <Community />
      </main>
      <Footer />
    </>
  );
}
