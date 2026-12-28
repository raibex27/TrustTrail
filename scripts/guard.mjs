#!/usr/bin/env node
// PreToolUse hook: asks before commands that destroy work. Text matching, not a security boundary.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const RULES = [
  [/\brm\s+(?:[^\n;|&]*\s)?-(?:[a-z]*r[a-z]*|-recursive)\b/i, 'recursive delete'],
  [/\b(?:remove-item|ri|rm|del|erase|rd|rmdir)\b[^\n;|&]*\s-(?:r|rec|recurse|fo|force)\b/i, 'recursive or forced delete (PowerShell)'],
  [/\b(?:rd|rmdir|del|erase)\b[^\n;|&]*\s\/s\b/i, 'recursive delete (cmd)'],
  [/\bfind\b[^\n;|&]*\s-delete\b/i, 'find -delete'],
  [/\bgit\b[^\n;|&]*\bpush\b[^\n;|&]*\s(?:-f\b|--force(?:-with-lease)?\b|--delete\b|--mirror\b|\+\S|:\S)/i, 'force push or remote delete'],
  [/\bgit\b[^\n;|&]*\breset\b[^\n;|&]*--hard\b/i, 'git reset --hard'],
  [/\bgit\b[^\n;|&]*\bclean\b[^\n;|&]*\s-[a-z]*f/i, 'git clean'],
  [/\bgit\b[^\n;|&]*\b(?:restore\s+(?!--staged)|checkout\s+(?:-f\b|--\s|\.(?:\s|$)))/i, 'discards uncommitted changes'],
  [/\bgit\b[^\n;|&]*\bbranch\b[^\n;|&]*\s-D\b/, 'force-deletes a branch'],
  [/\bgit\b[^\n;|&]*\bstash\s+(?:drop|clear)\b/i, 'deletes stashed work'],
  [/\b(?:drop\s+(?:table|database|schema)|truncate\s+table|delete\s+from)\b/i, 'destroys database data'],
  [/\b(?:terraform\s+destroy|kubectl\s+delete|docker\s+(?:system|volume)\s+(?:prune|rm))\b/i, 'deletes infrastructure'],
  [/\b(?:format-volume|clear-disk|clear-content)\b/i, 'erases data'],
  [/-encodedcommand\b|\b(?:curl|wget|irm|iwr)\b[^\n]*\|\s*(?:sh|bash|iex)\b/i, 'runs code that cannot be inspected first'],
];

export function check(command) {
  return RULES.find(([re]) => re.test(command))?.[1] ?? null;
}

const ask = (why) => console.log(JSON.stringify({ hookSpecificOutput: {
  hookEventName: 'PreToolUse', permissionDecision: 'ask', permissionDecisionReason: `[TrustTrail] ${why}` } }));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const command = JSON.parse(readFileSync(0, 'utf8'))?.tool_input?.command;
    if (typeof command !== 'string') ask('Could not read the command, so it was not checked.');
    else { const why = check(command); if (why) ask(`This ${why}. Approve only if you mean it.`); }
  } catch {
    ask('Could not read the request, so it was not checked.');
  }
}
