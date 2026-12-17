// Copyright (c) 2026 ROME VI and the ROME VI contributors.
// SPDX-License-Identifier: LicenseRef-ROMEVI-1.0

/*
 * Checks the page's two code samples (src/content/samples/) against ROME VI's reference, the
 * romevi-api.json that a romevi-docs checkout has in content/:
 *
 *   the Lua sample   every `Class.Name(...)` is a function or hook of that class, every
 *                    `Class(...)` a class that can be called, and every `value:Name(...)` a method
 *                    (of the class the value is named after, `player` -> Player, or of any class);
 *   the server.cfg   every line's first word is a command, and every `set <name>` names one of
 *                    the server's settings or convars; none of them retired.
 *
 *   node scripts/check-samples.mjs [<romevi-docs checkout>]     (default: ../romevi-docs)
 *
 * Exits 1 when a name is not in the reference, 2 when the reference cannot be read. Plain Node,
 * no packages: the samples are read as text, not imported.
 */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_DOCS = join(ROOT, '..', 'romevi-docs');
const SAMPLES = join(ROOT, 'src', 'content', 'samples');
/** The reference's schema this check understands: classes with functions, methods and hooks. */
const SCHEMA_VERSION = 3;
/** A reference entry in use (others are ignored or refused: retired names). */
const ACTIVE = 'active';
/** The commands whose second word names a setting or a variable. */
const SET_COMMANDS = new Set(['set', 'setr']);

const EXIT_NOT_IN_REFERENCE = 1;
const EXIT_NO_REFERENCE = 2;

/** The text of `export const <name> = `...`;` in a sample file. */
function sample(file, name) {
  const text = readFileSync(join(SAMPLES, file), 'utf8');
  const match = new RegExp(`export const ${name} = \`([\\s\\S]*?)\`;`).exec(text);
  if (!match) throw new Error(`${file} has no template string ${name}`);
  return match[1];
}

function readReference(docs) {
  const path = join(docs, 'content', 'romevi-api.json');
  let api;
  try {
    api = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    console.error(`Cannot read the reference at ${path}: ${error.message}`);
    console.error('Pass the path of a romevi-docs checkout: node scripts/check-samples.mjs <romevi-docs>');
    process.exit(EXIT_NO_REFERENCE);
  }
  if (api.schema_version !== SCHEMA_VERSION) {
    console.error(`${path} is of schema version ${api.schema_version}; this check reads version ${SCHEMA_VERSION}`);
    process.exit(EXIT_NO_REFERENCE);
  }
  return api;
}

/** Lua without its comments and strings, so a word inside them is not taken for a name. */
function luaCode(lua) {
  return lua
    .replace(/--\[(=*)\[[\s\S]*?\]\1\]/g, '')
    .replace(/--[^\n]*/g, '')
    .replace(/\[(=*)\[[\s\S]*?\]\1\]/g, "''")
    .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''");
}

/** The class and every class it builds on (`extends` names the one below it: Pickup, Object, Entity). */
function withAncestors(classes, name) {
  const chain = [];
  for (let current = classes.get(name); current && !chain.includes(current); current = classes.get(current.extends ?? ''))
    chain.push(current);
  return chain;
}

function checkLua(api, lua) {
  const classes = new Map(api.classes.map((apiClass) => [apiClass.name, apiClass]));
  const memberIds = new Set(
    api.classes.flatMap((apiClass) =>
      ['functions', 'methods', 'hooks', 'properties'].flatMap((key) => apiClass[key].map((member) => member.id)),
    ),
  );
  const code = luaCode(lua);
  const problems = [];
  const checked = new Set();

  // Class.Name(...): a function or a hook of a class.
  for (const [, className, name] of code.matchAll(/\b([A-Z]\w*)\.([A-Za-z_]\w*)\s*\(/g)) {
    checked.add(`${className}.${name}`);
    if (!classes.has(className)) problems.push(`${className}.${name}: the reference has no class ${className}`);
    else if (!memberIds.has(`ref:function/${className}.${name}`) && !memberIds.has(`ref:hook/${className}.${name}`)) {
      problems.push(`${className}.${name}: ${className} has no function or hook ${name}`);
    }
  }
  // Class(...): a class that can be called (Vector3(x, y, z)).
  for (const [, className] of code.matchAll(/(?<![.:\w])([A-Z]\w*)\s*\(/g)) {
    checked.add(`${className}(...)`);
    if (!classes.has(className)) problems.push(`${className}(...): the reference has no class ${className}`);
    else if (!classes.get(className).call) problems.push(`${className}(...): ${className} cannot be called`);
  }
  // value:Name(...): a method of the class the value is named after, or of any class.
  for (const [, value, name] of code.matchAll(/\b([a-z_]\w*):([A-Za-z_]\w*)\s*\(/g)) {
    checked.add(`${value}:${name}`);
    const className = [...classes.keys()].find((candidate) => candidate.toLowerCase() === value.toLowerCase());
    const owners = className ? withAncestors(classes, className) : [...classes.values()];
    if (!owners.some((owner) => memberIds.has(`ref:method/${owner.name}:${name}`))) {
      problems.push(`${value}:${name}: ${className ? `${className} has` : 'no class has'} no method ${name}`);
    }
  }
  return { problems, checked };
}

function checkCfg(api, cfg) {
  const commands = new Map();
  for (const command of api.commands) {
    commands.set(command.name, command);
    for (const alias of command.aliases ?? []) if (!commands.has(alias)) commands.set(alias, command);
  }
  const variables = new Map([...api.convars, ...api.settings].map((entry) => [entry.name, entry]));
  const problems = [];
  const checked = new Set();
  for (const line of cfg.split('\n')) {
    const words = line.trim().split(/\s+/);
    const word = words[0];
    if (!word || word.startsWith('#') || word.startsWith('//')) continue;
    checked.add(word);
    const command = commands.get(word);
    if (!command) {
      problems.push(`${word}: the reference has no command ${word}`);
      continue;
    }
    if (command.status !== ACTIVE) problems.push(`${word}: the command is ${command.status}`);
    if (SET_COMMANDS.has(command.name) && words[1]) {
      const name = words[1].replace(/^"|"$/g, '');
      checked.add(`${word} ${name}`);
      const variable = variables.get(name);
      if (!variable) problems.push(`${word} ${name}: the server has no setting or convar ${name}`);
      else if (variable.status && variable.status !== ACTIVE) problems.push(`${word} ${name}: the setting is ${variable.status}`);
    }
  }
  return { problems, checked };
}

const docs = resolve(process.argv[2] ?? DEFAULT_DOCS);
const api = readReference(docs);
const results = [
  ['resource.lua.ts', checkLua(api, sample('resource.lua.ts', 'resourceLua'))],
  ['server.cfg.ts', checkCfg(api, sample('server.cfg.ts', 'serverCfg'))],
];
let failed = false;
for (const [file, { problems, checked }] of results) {
  console.log(`${file}: ${[...checked].join(', ')}`);
  for (const problem of problems) console.error(`  ${problem}`);
  failed ||= problems.length > 0;
}
if (failed) {
  console.error(`The samples use names that are not in the reference of ${docs} (protocol ${api.protocol}).`);
  process.exit(EXIT_NOT_IN_REFERENCE);
}
console.log(`Every name in the samples is in the reference of ${docs} (protocol ${api.protocol}).`);
