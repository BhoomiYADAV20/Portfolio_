const fs = require('node:fs');
const path = require('node:path');
const names = ['bhoomi-main', 'bhoomi-2', 'bhoomi-3'];
const files = fs.readdirSync('src/assets/photos');
for (const name of names) {
  const file = files.find((entry) => entry.startsWith(`${name}.`));
  if (!file) throw new Error(`Missing ${name}`);
  const data = fs.readFileSync(path.join('src/assets/photos', file));
  let format, width, height;
  if (data[0] === 137 && data.toString('ascii', 1, 4) === 'PNG') {
    format = 'PNG'; width = data.readUInt32BE(16); height = data.readUInt32BE(20);
  } else if (data[0] === 255 && data[1] === 216) {
    format = 'JPEG';
    let offset = 2;
    while (offset < data.length) {
      if (data[offset] !== 255) { offset++; continue; }
      const marker = data[offset + 1];
      const length = data.readUInt16BE(offset + 2);
      if ([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)) {
        height = data.readUInt16BE(offset + 5); width = data.readUInt16BE(offset + 7); break;
      }
      offset += 2 + length;
    }
  } else if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
    format = 'WebP';
  } else throw new Error(`Unrecognized image signature: ${file}`);
  console.log(`${name}: ${file} ${format} ${width ?? '?'}x${height ?? '?'} (${data.length} bytes)`);
}
let covers = [];
for (const root of ['public/projects', 'public/experience', 'public/certificates']) {
  const walk = (dir) => { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, entry.name); if (entry.isDirectory()) walk(full); else if (/\.(svg|webp)$/i.test(entry.name)) covers.push(full); } };
  walk(root);
}
for (const file of covers) {
  const data = fs.readFileSync(file);
  if (file.endsWith('.svg') && !data.toString('utf8', 0, 500).includes('<svg')) throw new Error(`Invalid SVG ${file}`);
  console.log(`cover: ${file} (${data.length} bytes)`);
}
console.log(`Checked ${covers.length} cover assets.`);
