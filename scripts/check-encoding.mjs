import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allowed = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.html', '.json', '.txt', '.xml', '.md', '.mdx', '.svg', '.webmanifest', '.yml', '.yaml', '.toml', '.config']);
const marker = /(?:\u00c3\u0192|\u00c3\u201a|\u00c3\u00a2\u00e2\u201a\u00ac|\u00c3\u0192\u00c2\u00a2|\u00c3|\u00c2|\u00e2|\u00c5|\u00c4|\u00f0|\ufffd)/;
function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(file);
    else if (allowed.has(path.extname(entry.name).toLowerCase())) yield file;
  }
}
const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'scripts'))];
const publicRoot = path.join(root, 'public');
if (fs.existsSync(publicRoot)) for (const file of walk(publicRoot)) {
  if (['.html', '.svg', '.json', '.txt', '.xml', '.webmanifest'].includes(path.extname(file).toLowerCase())) files.push(file);
}
for (const file of ['index.html', 'README.md']) if (fs.existsSync(path.join(root, file))) files.push(path.join(root, file));
const bad = [...new Set(files)].filter((file) => marker.test(fs.readFileSync(file, 'utf8')));
if (bad.length) {
  console.error('Encoding check failed; mojibake marker(s) found:');
  for (const file of bad) console.error(`  ${path.relative(root, file)}`);
  process.exitCode = 1;
} else {
  console.log(`Encoding check passed (${new Set(files).size} text files scanned).`);
}
