import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backupRoot = path.join(root, '.encoding-backup');
const allowed = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.html', '.json', '.txt', '.xml', '.md', '.mdx', '.svg', '.webmanifest', '.yml', '.yaml', '.toml', '.config']);
const cp1252 = new Map([
  [0x20ac, 0x80], [0x201a, 0x82], [0x0192, 0x83], [0x201e, 0x84], [0x2026, 0x85],
  [0x2020, 0x86], [0x2021, 0x87], [0x02c6, 0x88], [0x2030, 0x89], [0x0160, 0x8a],
  [0x2039, 0x8b], [0x0152, 0x8c], [0x017d, 0x8e], [0x2018, 0x91], [0x2019, 0x92],
  [0x201c, 0x93], [0x201d, 0x94], [0x2022, 0x95], [0x2013, 0x96], [0x2014, 0x97],
  [0x02dc, 0x98], [0x2122, 0x99], [0x0161, 0x9a], [0x203a, 0x9b], [0x0153, 0x9c],
  [0x017e, 0x9e], [0x0178, 0x9f],
]);
const marker = /(?:\u00c3\u0192|\u00c3\u201a|\u00c3\u00a2\u00e2\u201a\u00ac|\u00c3\u0192\u00c2\u00a2|\u00c3|\u00c2|\u00e2|\u00c5|\u00c4|\u00f0|\ufffd)/g;
const markerCount = (value) => [...value.matchAll(marker)].length;

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(absolute);
    else if (allowed.has(path.extname(entry.name).toLowerCase())) yield absolute;
  }
}

const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'scripts'))];
const publicRoot = path.join(root, 'public');
if (fs.existsSync(publicRoot)) for (const file of walk(publicRoot)) {
  if (['.html', '.svg', '.json', '.txt', '.xml', '.webmanifest'].includes(path.extname(file).toLowerCase())) files.push(file);
}
for (const file of ['index.html', 'README.md']) if (fs.existsSync(path.join(root, file))) files.push(path.join(root, file));

const initial = files.filter((file) => markerCount(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) > 0);
console.log('Files containing mojibake markers before repair:');
if (!initial.length) console.log('  (none)');
for (const file of initial) console.log(`  ${path.relative(root, file)}`);

function decodeWindows1252Run(run) {
  const bytes = [];
  for (const character of run) {
    const code = character.codePointAt(0);
    const byte = code <= 0xff ? code : cp1252.get(code);
    if (byte === undefined) return null;
    bytes.push(byte);
  }
  try {
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bytes));
    return decoded.includes('\ufffd') ? null : decoded;
  } catch {
    return null;
  }
}

function repairLine(line) {
  let value = line;
  let fixes = 0;
  for (let pass = 0; pass < 12; pass++) {
    let changed = false;
    value = value.replace(/[^\x00-\x7f]+/g, (run) => {
      if (!marker.test(run)) { marker.lastIndex = 0; return run; }
      marker.lastIndex = 0;
      const decoded = decodeWindows1252Run(run);
      if (decoded === null || markerCount(decoded) >= markerCount(run)) return run;
      changed = true;
      fixes++;
      return decoded;
    });
    if (!changed) break;
  }
  return { value, fixes };
}

let changedFiles = 0;
let fixesTotal = 0;
for (const file of new Set(files)) {
  const original = fs.readFileSync(file, 'utf8');
  const withoutBom = original.replace(/^\uFEFF/, '');
  const parts = withoutBom.split(/(\r\n|\n|\r)/);
  let fixes = 0;
  const repaired = parts.map((part, index) => {
    if (index % 2 === 1) return part;
    const result = repairLine(part);
    fixes += result.fixes;
    return result.value;
  }).join('');
  if (repaired === original) continue;
  const relative = path.relative(root, file);
  const backup = path.join(backupRoot, `${relative}.gz`);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.writeFileSync(backup, gzipSync(fs.readFileSync(file)));
  fs.writeFileSync(file, repaired, 'utf8');
  changedFiles++;
  fixesTotal += fixes;
  console.log(`${relative}: ${fixes} repair pass(es)`);
}
console.log(`Changed ${changedFiles} file(s); applied ${fixesTotal} repair pass(es).`);
