// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: GPL-3.0-or-later

import { ArrowUpRight, BookOpen, Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { Logo, Wordmark } from './components/brand';
import { CodeCard } from './components/code';
import { LauncherPicture } from './components/launcher-picture';
import { beat, cx, Eyebrow, LinkButton } from './components/ui';
import { site } from './site';

const COLUMN = 'mx-auto w-full max-w-[1160px] px-6 sm:px-10';

const nav = [
  { href: '#players', label: 'Players' },
  { href: '#owners', label: 'Server owners' },
  { href: '#developers', label: 'Developers' },
];

function Header() {
  return (
    <header className="sticky top-0 z-20 border-line border-b bg-page/70 backdrop-blur-lg">
      <div className={cx(COLUMN, 'flex h-16 items-center justify-between gap-6')}>
        <a href="#top" className="-mx-1.5 rounded-md px-1.5 py-1" aria-label="ROME VI, back to the top">
          <Wordmark />
        </a>
        <nav aria-label="Sections" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="font-bold font-display text-[13px] text-fg-3 uppercase leading-[28px] tracking-[0.1em] transition-colors duration-150 hover:text-fg-2"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.docs}
                className="font-bold font-display text-[13px] text-fg-3 uppercase leading-[28px] tracking-[0.1em] transition-colors duration-150 hover:text-fg-2"
              >
                Docs
              </a>
            </li>
          </ul>
          <LinkButton href={site.download} variant="primary" size="sm">
            <Download aria-hidden="true" />
            Download
          </LinkButton>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="vice-texture pointer-events-none absolute inset-0" />
      <div className={cx(COLUMN, 'relative pt-16 pb-20 sm:pt-24 sm:pb-28')}>
        <div className="max-w-[920px]">
          <Eyebrow className="enter-fade" style={beat(0)}>
            Multiplayer for GTA VI
          </Eyebrow>
          <h1
            id="hero-title"
            className="enter mt-4 font-bold font-display text-[40px] text-fg leading-[44px] tracking-[-0.035em] sm:text-[60px] sm:leading-[62px]"
            style={beat(0, 12)}
          >
            Play GTA VI online, on servers the community runs.
          </h1>
          <p className="enter mt-6 max-w-[60ch] text-[17px] text-fg-2 leading-[28px]" style={beat(80, 8, 500)}>
            ROME VI is a multiplayer platform for GTA VI. Get the launcher, pick a server and join. Server owners host their own worlds, and
            developers write what happens in them.
          </p>
          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={beat(140, 6, 500)}>
            <LinkButton href={site.download} variant="primary" size="lg">
              <Download aria-hidden="true" />
              Download the launcher
            </LinkButton>
            <LinkButton href={site.docs} variant="secondary" size="lg">
              <BookOpen aria-hidden="true" />
              Read the docs
            </LinkButton>
          </div>
          <p className="enter-fade mt-5 text-secondary text-fg-3" style={beat(140)}>
            For Windows 10 and 11, and Linux. You need your own copy of GTA VI and a ROME VI account.
          </p>
        </div>

        <div className="enter mt-14 sm:mt-20" style={beat(200, 16, 700)}>
          <LauncherPicture />
        </div>
      </div>
    </section>
  );
}

/** One audience: its pitch on the left, what it gets on the right. */
function Audience({
  id,
  eyebrow,
  title,
  intro,
  actions,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-line border-t py-20 sm:py-28">
      <div className={cx(COLUMN, 'grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20')}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="mt-3 font-bold font-display text-[32px] text-fg leading-[38px] tracking-[-0.03em] sm:text-[40px] sm:leading-[46px]"
          >
            {title}
          </h2>
          <div className="mt-5 max-w-[46ch] space-y-4 text-[16px] text-fg-2 leading-[26px]">{intro}</div>
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        </div>
        <div className="min-w-0 space-y-10">{children}</div>
      </div>
    </section>
  );
}

/** Flat rows between hairlines, as the launcher's settings: a name, then one or two plain sentences. */
function Facts({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="divide-y divide-line border-line border-y">
      {items.map((f) => (
        <li key={f.title} className="grid gap-1.5 py-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
          <h3 className="font-semibold text-fg text-lead">{f.title}</h3>
          <p className="text-[15px] text-fg-2 leading-[24px]">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

const steps = [
  { title: 'Make an account', text: 'On the ROME VI portal. Accounts are for people 18 or older.' },
  { title: 'Install the launcher', text: 'The installer for Windows, or the AppImage or .deb package for Linux.' },
  { title: 'Install a build', text: 'Point the launcher at your game files and install Release, the tested build.' },
  { title: 'Join a server', text: 'Pick one from the server list and press Join.' },
];

function Players() {
  return (
    <Audience
      id="players"
      eyebrow="For players"
      title="Find a server, press Join."
      intro={
        <>
          <p>The launcher installs ROME VI, keeps it up to date, signs you in and starts the game.</p>
          <p>ROME VI ships no game files and downloads none. You play with your own copy of GTA VI.</p>
        </>
      }
      actions={
        <>
          <LinkButton href={site.download} variant="primary" size="md">
            <Download aria-hidden="true" />
            Download the launcher
          </LinkButton>
          <LinkButton href={site.register} variant="secondary" size="md">
            Make an account
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </>
      }
    >
      <ol className="grid gap-3 sm:grid-cols-2">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-lg border border-line bg-fill-1 p-5">
            <span className="font-display font-semibold text-accent-fg text-secondary tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-semibold text-fg text-lead">{s.title}</h3>
            <p className="mt-1 text-fg-3 text-secondary">{s.text}</p>
          </li>
        ))}
      </ol>
      <Facts
        items={[
          {
            title: 'Server list',
            text: 'Every listed server that is online, the busiest first. Search by name, owner or country, or narrow it by tag.',
          },
          { title: 'Friends', text: 'See which friends are online and where they play, and join them from the list.' },
          { title: 'Channels', text: 'Release is the tested build for everyone. Beta and Alpha bring the next builds early.' },
          { title: 'Game settings', text: 'Set up the game from the launcher. Many settings apply while you play.' },
          {
            title: 'Your data',
            text: 'Gameplay telemetry helps fight cheating and is kept 90 days. Turn it off in Settings and you still join every server.',
          },
        ]}
      />
    </Audience>
  );
}

const serverCfg = `
sv_hostname "My ROME VI server"
set license_key "romevi_sk_..."
endpoint_add_udp "0.0.0.0:46060"
sv_maxclients 32

# start your resources, a folder at a time
ensure [core]
ensure [gameplay]
`;

function Owners() {
  return (
    <Audience
      id="owners"
      eyebrow="For server owners"
      title="Host your own server."
      intro={
        <>
          <p>
            A ROME VI server is one program that you run on your own PC or a rented machine. Players find it in the launcher's server list.
          </p>
          <p>You decide what your world is: the server starts as free roam, and everything else comes from the resources you add.</p>
        </>
      }
      actions={
        <>
          <LinkButton href={site.download} variant="primary" size="md">
            <Download aria-hidden="true" />
            Download the server
          </LinkButton>
          <LinkButton href={site.docs} variant="secondary" size="md">
            Owner guide
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        </>
      }
    >
      <CodeCard file="server.cfg" lang="cfg" code={serverCfg} />
      <Facts
        items={[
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
        ]}
      />
    </Audience>
  );
}

const resource = `

Player.OnJoining(function(player)
    player:Spawn(Vector3(-990.0, -2700.0, 20.0), 90.0)
end)

Command.Register('heal', function(player)
    if not player then return end
    player:SetHealth(200)
end)
`;

function Developers() {
  return (
    <Audience
      id="developers"
      eyebrow="For developers"
      title="Write resources in Lua."
      intro={
        <>
          <p>
            A resource is a folder with a{' '}
            <code className="rounded-xs bg-fill-2 px-1 py-0.5 font-mono text-[14px] text-fg">manifest.lua</code> and Lua 5.4 scripts. It
            runs on the server only, so players never receive your code.
          </p>
          <p>The docs explain how the parts fit together, and the reference lists every class, hook and native.</p>
        </>
      }
      actions={
        <LinkButton href={site.docs} variant="primary" size="md">
          <BookOpen aria-hidden="true" />
          Read the docs
        </LinkButton>
      }
    >
      <CodeCard file="resources/[local]/welcome/server.lua" lang="lua" code={resource} />
      <Facts
        items={[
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
        ]}
      />
      <p className="text-fg-3 text-secondary">
        ROME VI is young. Parts of the shared world are built but not yet tried in the game, and the docs say which.
      </p>
    </Audience>
  );
}

function Community() {
  return (
    <section aria-labelledby="community-title" className="border-line border-t py-20 sm:py-24">
      <div className={cx(COLUMN, 'flex flex-col items-start justify-between gap-8 md:flex-row md:items-center')}>
        <div>
          <Eyebrow>Community</Eyebrow>
          <h2 id="community-title" className="mt-3 font-bold font-display text-[28px] text-fg leading-[34px] tracking-[-0.025em]">
            Talk to the team and other players.
          </h2>
          <p className="mt-3 max-w-[52ch] text-[16px] text-fg-2 leading-[26px]">
            Our community lives on Fluxer: news, help with servers and resources, and people to play with.
          </p>
        </div>
        {site.community ? (
          <LinkButton href={site.community} variant="secondary" size="lg">
            Join on Fluxer
            <ArrowUpRight aria-hidden="true" />
          </LinkButton>
        ) : (
          <p className="rounded-lg border border-line-2 border-dashed px-5 py-3 text-body text-fg-3">The invite opens soon.</p>
        )}
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { href: site.download, label: 'Download' },
    { href: site.portal, label: 'Portal' },
    { href: site.docs, label: 'Docs' },
    { href: site.privacy, label: 'Privacy' },
    ...(site.community ? [{ href: site.community, label: 'Community' }] : []),
    { href: site.source, label: 'Source code' },
    { href: site.credits, label: 'Credits' },
  ];
  return (
    <footer className="border-line border-t">
      <div className={cx(COLUMN, 'py-12')}>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <span className="flex items-center gap-2.5">
            <Logo className="h-8" />
            <span className="font-display font-extrabold text-[17px] text-fg tracking-[-0.02em]">ROME VI</span>
          </span>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-body text-fg-2 transition-colors duration-150 hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 space-y-2 border-line border-t pt-6 text-caption text-fg-3">
          <p>
            ROME VI is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. You need your own copy of GTA VI. Portal
            accounts are for people 18 or older.
          </p>
          <p>
            ROME VI is free software under the{' '}
            <a href={site.licenses} className="underline-offset-2 transition-colors duration-150 hover:text-fg hover:underline">
              GNU General Public License
            </a>
            , built on the work of many others.
          </p>
          <p>© 2026 ROME VI and the ROME VI contributors</p>
        </div>
      </div>
    </footer>
  );
}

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
