#!/usr/bin/env node
// Records claims with the evidence behind them, and checks whether that evidence still holds.
import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = '.handoff';
const die = (msg) => { console.error(msg); process.exit(2); };
const hash = (f) => existsSync(f) ? createHash('sha256').update(readFileSync(f)).digest('hex') : null;

function parse(args) {
  const out = { files: [], cmd: [] };
  let key = null;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--') { out.cmd = args.slice(i + 1); break; }
    if (a.startsWith('--')) { key = a.slice(2); continue; }
    if (key === 'files') out.files.push(a);
    else if (key) { out[key] = a; key = null; }
    else die(`Unexpected argument: ${a}`);
  }
  return out;
}

function save(entry) {
  mkdirSync(DIR, { recursive: true });
  const file = join(DIR, `${entry.at.replace(/[:.]/g, '-')}-${randomUUID().slice(0, 8)}.json`);
  writeFileSync(file, JSON.stringify(entry, null, 2) + '\n');
  return file;
}

function status(e) {
  if (!e.command) return 'UNVERIFIED';
  if (e.exit !== 0) return 'FAILED';
  const files = Object.entries(e.files || {});
  if (!files.length) return 'UNVERIFIED';
  return files.every(([f, h]) => h && hash(f) === h) ? 'VERIFIED' : 'STALE';
}

const [mode, ...rest] = process.argv.slice(2);
if (mode === 'record' || mode === 'note') {
  const a = parse(rest);
  if (!a.claim || !a.by) die('Both --claim and --by are required.');
  const entry = { claim: a.claim, by: a.by, at: new Date().toISOString() };
  if (mode === 'record') {
    if (!a.cmd.length) die('record needs a command after --');
    if (!a.files.length) die('record needs --files: the files the claim depends on');
    const missing = a.files.filter((f) => !existsSync(f));
    if (missing.length) die(`No such file: ${missing.join(', ')}`);
    const before = Object.fromEntries(a.files.map((f) => [f, hash(f)]));
    const r = spawnSync(a.cmd[0], a.cmd.slice(1), { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
    entry.command = a.cmd;
    entry.exit = r.status ?? 1;
    entry.output = ((r.stdout || '') + (r.stderr || '') + (r.error ? String(r.error) : '')).slice(-2000);
    entry.files = before;
  }
  const file = save(entry);
  console.log(`${status(entry)}  ${entry.claim}\n${file}`);
  process.exit(mode === 'record' && entry.exit !== 0 ? 1 : 0);
} else if (mode === 'check') {
  const names = existsSync(DIR) ? readdirSync(DIR).filter((n) => n.endsWith('.json')).sort() : [];
  if (!names.length) { console.log('No claims recorded. Nothing here is verified.'); process.exit(1); }
  let bad = 0;
  for (const n of names) {
    let e;
    try { e = JSON.parse(readFileSync(join(DIR, n), 'utf8')); }
    catch { console.log(`UNREADABLE  ${n}`); bad++; continue; }
    const s = status(e);
    if (s !== 'VERIFIED') bad++;
    console.log(`${s.padEnd(10)}  ${e.claim}  (by ${e.by}, ${e.at})`);
  }
  process.exit(bad ? 1 : 0);
} else {
  die('Usage: handoff.mjs record|note|check');
}
