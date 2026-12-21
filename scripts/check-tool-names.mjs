#!/usr/bin/env node
// Checks that every 1MSO.Church tool name the plugin mentions exists on the server.
//
//   node scripts/check-tool-names.mjs                 check against scripts/server-tools.json
//   node scripts/check-tool-names.mjs --update <src>  refresh the snapshot from the server's src folder
//
// <src> is the MCP server's source folder (1mso-platform/mcp/src). The snapshot is
// committed so the check also runs in CI without the server repo.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const snapshotPath = join(root, 'scripts', 'server-tools.json');
const pluginDir = join(root, 'plugins', '1mso');

function walk(dir, test, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, test, out);
    else if (test(name)) out.push(path);
  }
  return out;
}

const args = process.argv.slice(2);
if (args[0] === '--update') {
  if (!args[1]) { console.error('Usage: --update <path to 1mso-platform/mcp/src>'); process.exit(2); }
  const names = new Set();
  for (const file of walk(args[1], (n) => n.endsWith('.mjs'))) {
    const source = readFileSync(file, 'utf8');
    for (const m of source.matchAll(/registerTool\(\s*['"]([a-z0-9_]+)['"]/g)) names.add(m[1]);
    // Some files list their tools in a table (`pc_people_get: { area: ..., title: ... }`)
    // and register them in a loop, so the name isn't in the registerTool call.
    if (/registerTool\(\s*[A-Za-z_$]/.test(source)) {
      const listed = [...source.matchAll(/^\s*([a-z0-9]+(?:_[a-z0-9]+)+):\s*\{[^\n]*\btitle:/gm)].map((m) => m[1]);
      if (!listed.length) { console.error(`${file}: registers tools in a loop, but no tool table was found.`); process.exit(1); }
      for (const name of listed) names.add(name);
    }
  }
  const tools = [...names].sort();
  writeFileSync(snapshotPath, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), tools }, null, 2) + '\n');
  console.log(`Wrote ${tools.length} tools to ${relative(root, snapshotPath)}`);
  process.exit(0);
}

const { tools } = JSON.parse(readFileSync(snapshotPath, 'utf8'));
const known = new Set(tools);
const prefixes = [...new Set(tools.map((t) => t.split('_')[0]))];
const pattern = new RegExp(`\\b(?:${prefixes.join('|')})_[a-z0-9_]+\\b`, 'g');
// Deprecated names that must never come back.
const banned = new Set(['proof_paragraphs']);

let problems = 0;
for (const file of walk(pluginDir, (n) => n.endsWith('.md'))) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(pattern)) {
      if (!known.has(m[0]) || banned.has(m[0])) {
        console.error(`${relative(root, file)}:${i + 1}: unknown tool "${m[0]}"`);
        problems++;
      }
    }
    for (const name of banned) {
      if (line.includes(name)) { console.error(`${relative(root, file)}:${i + 1}: deprecated tool "${name}"`); problems++; }
    }
  });
}

const used = new Set();
for (const file of walk(pluginDir, (n) => n.endsWith('.md'))) {
  const body = readFileSync(file, "utf8");
  for (const m of body.matchAll(pattern)) used.add(m[0]);
  // Single-word tool names (like proof) only count when written in backticks.
  for (const t of tools.filter((t) => !t.includes("_"))) if (body.includes("`" + t + "`")) used.add(t);
}
const unused = tools.filter((t) => !used.has(t));
if (unused.length) console.log(`Not mentioned by any skill: ${unused.join(', ')}`);

if (problems) { console.error(`${problems} problem(s).`); process.exit(1); }
console.log(`OK: every tool name the plugin mentions is one of the server's ${tools.length} tools.`);
