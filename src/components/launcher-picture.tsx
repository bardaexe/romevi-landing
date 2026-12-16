// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import { Search, Users } from 'lucide-react';
import { Wordmark } from './brand';
import { classNames } from './ui';

const builds = [
  { name: 'Release', line: 'Ready to play', selected: true },
  { name: 'Beta', line: 'Update available', selected: false },
  { name: 'Alpha', line: 'Not installed', selected: false },
];

/** From this share of its slots taken, a server's fill bar turns from the ok colour to the warning colour. */
const NEARLY_FULL_SHARE = 0.9;

const servers = [
  { name: 'Sunset Roleplay', owner: 'sunsetrp', tag: 'roleplay', players: 58, slots: 64 },
  { name: 'Harbor Freeroam', owner: 'harbor', tag: 'freeroam', players: 21, slots: 48 },
  { name: 'Night Shift Racing', owner: 'nightshift', tag: 'racing', players: 9, slots: 32 },
];

/**
 * The launcher's Server list, drawn in HTML from its own design (romevi-client docs/DESIGN.md,
 * "Servers"). An illustration: the names are made up, nothing in it is interactive, and screen
 * readers get one sentence for it.
 */
export function LauncherPicture() {
  return (
    <div
      role="img"
      aria-label="The ROME VI launcher showing its server list: three servers with their player counts and a Join button each."
      className="overflow-hidden rounded-xl border border-line-2 bg-page shadow-float"
    >
      <div aria-hidden="true" className="select-none">
        {/* The bar */}
        <div className="flex h-12 items-center justify-between border-line border-b bg-ground/60 px-4">
          <Wordmark size="sm" script="Launcher" />
          <div className="hidden gap-6 font-bold font-display text-[12px] uppercase leading-[20px] tracking-[0.1em] md:flex">
            <span className="text-fg-3">Play</span>
            <span className="text-fg">Servers</span>
            <span className="text-fg-3">System</span>
            <span className="text-fg-3">Settings</span>
          </div>
        </div>

        <div className="grid md:grid-cols-[196px_minmax(0,1fr)]">
          {/* The sidebar */}
          <div className="hidden border-line border-e bg-ground/40 px-2.5 pt-4 pb-6 md:block">
            <p className="px-2 pb-2 font-semibold text-[10px] text-fg-3 uppercase tracking-[0.12em]">Builds</p>
            {builds.map((build) => (
              <div
                key={build.name}
                className={classNames('flex h-[46px] items-center gap-2.5 rounded-lg px-2', build.selected && 'bg-fill-2')}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-fill-3 font-display font-semibold text-[12px] text-fg-2">
                  {build.name[0]}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-[13px] text-fg leading-[16px]">{build.name}</span>
                  <span className="block truncate text-[11px] text-fg-3 leading-[14px]">{build.line}</span>
                </span>
              </div>
            ))}
          </div>

          {/* The page */}
          <div className="px-4 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display font-semibold text-[17px] text-fg leading-[24px]">Server list</p>
                <p className="text-[12px] text-fg-3 leading-[16px]">Every listed server that is online now.</p>
              </div>
              <div className="hidden gap-6 text-right sm:flex">
                <span>
                  <span className="block text-[11px] text-fg-3">Servers</span>
                  <span className="block font-semibold text-[17px] tabular-nums leading-[22px]">3</span>
                </span>
                <span>
                  <span className="block text-[11px] text-fg-3">Players</span>
                  <span className="block font-semibold text-[17px] tabular-nums leading-[22px]">88</span>
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-md bg-fill-2 px-2.5 text-[12px] text-fg-3 sm:max-w-[260px]">
                <Search className="size-3.5 shrink-0" strokeWidth={1.75} />
                Search servers
              </div>
              {['roleplay', 'freeroam', 'racing'].map((tag) => (
                <span
                  key={tag}
                  className="hidden h-7 items-center rounded-md border border-line-2 px-2.5 text-[11px] text-fg-2 first:bg-fill-4 first:text-fg lg:inline-flex"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 divide-y divide-line overflow-hidden rounded-lg border border-line bg-fill-1">
              {servers.map((server) => {
                const share = server.players / server.slots;
                return (
                  <div key={server.name} className="flex items-center gap-3 px-3.5 py-3 sm:px-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-fill-3 font-display font-semibold text-[13px] text-fg">
                      {server.name[0]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-[13px] text-fg leading-[18px]">{server.name}</span>
                      <span className="flex items-center gap-1.5 text-[11px] text-fg-3 leading-[16px]">
                        <span className="truncate">by {server.owner} · free-roam</span>
                        <span className="hidden rounded-[4px] border border-line-2 px-1.5 text-[10px] text-fg-2 sm:inline">
                          {server.tag}
                        </span>
                      </span>
                    </span>
                    <span className="hidden w-20 shrink-0 sm:block">
                      <span className="flex items-center justify-end gap-1 text-[12px] tabular-nums">
                        <Users className="size-3 text-fg-3" strokeWidth={1.75} />
                        {server.players} <span className="text-fg-3">/ {server.slots}</span>
                      </span>
                      <span className="mt-1 block h-1 overflow-hidden rounded-full bg-fill-3">
                        <span
                          className={classNames('block h-full rounded-full', share >= NEARLY_FULL_SHARE ? 'bg-warn' : 'bg-ok')}
                          style={{ width: `${share * 100}%` }}
                        />
                      </span>
                    </span>
                    <span className="inline-flex h-7 shrink-0 items-center rounded-md bg-accent-button px-3 font-medium text-[12px] text-white">
                      Join
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
