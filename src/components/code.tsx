// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

import type { ReactNode } from 'react';

const LUA_KEYWORDS = new Set([
  'and',
  'break',
  'do',
  'else',
  'elseif',
  'end',
  'false',
  'for',
  'function',
  'if',
  'in',
  'local',
  'nil',
  'not',
  'or',
  'repeat',
  'return',
  'then',
  'true',
  'until',
  'while',
]);

// Comments, strings, numbers, words, and anything else one character at a time.
const LUA_TOKEN = /(--[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([\s\S])/g;
const CFG_TOKEN = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*")|(^[a-z_]+)|([\s\S])/gm;

const tone = {
  comment: 'text-fg-3 italic',
  bright: 'text-fg',
  keyword: 'text-accent-fg',
} as const;

/** Colours code at build time: keywords and commands in the accent, strings, numbers and names bright, comments dim. */
function highlight(code: string, language: 'lua' | 'cfg'): ReactNode[] {
  const nodes: ReactNode[] = [];
  let plain = '';
  const push = (text: string, kind: keyof typeof tone | null, key: number) => {
    if (!kind) {
      plain += text;
      return;
    }
    if (plain) nodes.push(plain);
    plain = '';
    nodes.push(
      <span key={key} className={tone[kind]}>
        {text}
      </span>,
    );
  };
  if (language === 'lua') {
    for (const match of code.matchAll(LUA_TOKEN)) {
      const [text, comment, stringLiteral, numberLiteral, word] = match;
      const kind = comment
        ? 'comment'
        : stringLiteral || numberLiteral
          ? 'bright'
          : word && LUA_KEYWORDS.has(word)
            ? 'keyword'
            : word && /^[A-Z]/.test(word)
              ? 'bright'
              : null;
      push(text, kind, match.index);
    }
  } else {
    for (const match of code.matchAll(CFG_TOKEN)) {
      const [text, comment, stringLiteral, command] = match;
      push(text, comment ? 'comment' : stringLiteral ? 'bright' : command ? 'keyword' : null, match.index);
    }
  }
  if (plain) nodes.push(plain);
  return nodes;
}

/** A code card in the launcher's card style: the file's name on top, then the code. */
export function CodeCard({ file, code, language }: { file: string; code: string; language: 'lua' | 'cfg' }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-fill-1">
      <figcaption className="flex h-10 items-center border-line border-b px-4 font-mono text-caption text-fg-3">{file}</figcaption>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a region that scrolls sideways must be reachable by keyboard. */}
      <pre tabIndex={0} className="overflow-x-auto px-4 py-4 font-mono text-[13px] text-fg-2 leading-[21px]">
        <code>{highlight(code.trim(), language)}</code>
      </pre>
    </figure>
  );
}
