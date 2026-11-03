#!/usr/bin/env node
// Set an admin password.
//
//   node scripts/hash-admin-password.mjs
//
// Prompts for the admin email and the password with the input hidden, then:
//   1. writes/updates ADMIN_PASSWORD_HASHES in .env.local
//   2. prints the exact command to push it to Vercel
//
// The password is read from a TTY with echo off. It is never written to disk,
// never printed, and never passed as a command-line argument — an argument
// would land in your shell history.
//
// The hash format here MUST stay identical to parseCredentialEntry() in
// src/lib/pledge/adminAuth.ts:
//
//   <email>:scrypt|<N>|<r>|<p>|<salt base64url>|<hash base64url>
//
// Entries are separated by ';'. '|' is used instead of '$' because '$' is
// expanded by shells and a credential that breaks when quoted is a credential
// that ends up pasted somewhere it should not be.

import { scryptSync, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const N = 16384, R = 8, P = 1, KEYLEN = 64;
const ENV_FILE = resolve(process.cwd(), '.env.local');
const VAR = 'ADMIN_PASSWORD_HASHES';

// ── terminal helpers ────────────────────────────────────────────────────────
//
// Input is read through one buffer that splits on CR or LF, so the script
// behaves the same whether a human is typing at a TTY (raw mode, one char at a
// time, Enter arrives as CR) or it is being driven by a pipe (cooked mode,
// Enter arrives as LF). A version that only worked interactively would be
// untestable, and untested credential tooling is how people get locked out.

const stdin = process.stdin;
let buffer = '';
const waiters = [];

function pump() {
  for (;;) {
    const cr = buffer.indexOf('\r');
    const lf = buffer.indexOf('\n');
    let cut = -1;
    if (cr >= 0 && (lf < 0 || cr < lf)) cut = cr;
    else if (lf >= 0) cut = lf;
    if (cut < 0 || waiters.length === 0) return;
    const line = buffer.slice(0, cut);
    // swallow a CRLF pair as one terminator
    buffer = buffer.slice(buffer[cut] === '\r' && buffer[cut + 1] === '\n' ? cut + 2 : cut + 1);
    waiters.shift()(line);
  }
}

stdin.setEncoding('utf8');
stdin.on('data', (chunk) => {
  buffer += chunk;
  // Ctrl-C only means anything in raw mode, where it is not a signal.
  if (stdin.isTTY && stdin.isRaw && buffer.includes('\u0003')) {
    stdin.setRawMode(false);
    process.stdout.write('\n');
    process.exit(130);
  }
  pump();
});

function nextLine() {
  return new Promise((resolvePromise) => {
    waiters.push(resolvePromise);
    pump();
  });
}

async function ask(question) {
  process.stdout.write(question);
  stdin.resume();
  return (await nextLine()).trim();
}

async function askHidden(question) {
  process.stdout.write(question);
  // Echo off only where there is a TTY to turn it off on. Piped input has
  // nothing to echo, so hiding is moot.
  if (stdin.isTTY) stdin.setRawMode(true);
  stdin.resume();
  const value = await nextLine();
  if (stdin.isTTY) {
    stdin.setRawMode(false);
    process.stdout.write('\n');
  }
  return value;
}

// ── hashing ─────────────────────────────────────────────────────────────────

function b64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function formatEntry(email, hashString) {
  return `${email}:${hashString}`;
}

// ── env file ────────────────────────────────────────────────────────────────

function readEntries() {
  if (!existsSync(ENV_FILE)) return [];
  const text = readFileSync(ENV_FILE, 'utf8');
  const line = text.split('\n').find((l) => l.trimStart().startsWith(`${VAR}=`));
  if (!line) return [];
  let value = line.slice(line.indexOf('=') + 1).trim();
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    value = value.slice(1, -1);
  }
  return value.split(';').map((s) => s.trim()).filter(Boolean);
}

function writeEntries(entries) {
  const joined = entries.join(';');
  const newLine = `${VAR}="${joined}"`;
  let text = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8') : '';
  const lines = text.split('\n');
  const idx = lines.findIndex((l) => l.trimStart().startsWith(`${VAR}=`));
  if (idx >= 0) lines[idx] = newLine;
  else {
    if (lines.length && lines[lines.length - 1].trim() !== '') lines.push('');
    lines.push('# Admin sign-in: <email>:scrypt|N|r|p|salt|hash, entries separated by ;');
    lines.push(newLine);
  }
  writeFileSync(ENV_FILE, lines.join('\n'));
}

// ── main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\nNBCFC admin password\n' + '─'.repeat(40));

  const email = (await ask('Admin email: ')).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('\nThat does not look like an email address. Nothing changed.\n');
    process.exit(1);
  }

  const password = await askHidden('Password (hidden): ');
  if (password.length < 12) {
    console.error('\nUse at least 12 characters. Nothing changed.\n');
    process.exit(1);
  }
  const again = await askHidden('Password again: ');
  if (password !== again) {
    console.error('\nThe two entries did not match. Nothing changed.\n');
    process.exit(1);
  }

  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, KEYLEN, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 });
  const hashString = `scrypt|${N}|${R}|${P}|${b64url(salt)}|${b64url(hash)}`;

  const entries = readEntries().filter((e) => {
    const colon = e.indexOf(':');
    return colon > 0 && e.slice(0, colon).trim().toLowerCase() !== email;
  });
  entries.push(formatEntry(email, hashString));
  writeEntries(entries);

  console.log(`\n  Saved ${entries.length} credential${entries.length === 1 ? '' : 's'} to .env.local`);
  console.log(`  Admins now: ${entries.map((e) => e.slice(0, e.indexOf(':'))).join(', ')}\n`);
  console.log('  Push it to Vercel (paste this — the value is read from the file, not typed):\n');
  console.log('    node scripts/hash-admin-password.mjs --print-vercel-command\n');
  console.log('  Or set it manually in the Vercel dashboard as a Sensitive variable:');
  console.log(`    Name:  ${VAR}`);
  console.log(`    Value: the line in .env.local starting with ${VAR}=\n`);
}

if (process.argv.includes('--print-vercel-command')) {
  const entries = readEntries();
  if (!entries.length) {
    console.error(`No ${VAR} found in .env.local. Run the script without flags first.`);
    process.exit(1);
  }
  console.log(`printf '%s' '${entries.join(';')}' | vercel env add ${VAR} production,preview --force`);
  process.exit(0);
}

main().catch((err) => {
  console.error('\nFailed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
