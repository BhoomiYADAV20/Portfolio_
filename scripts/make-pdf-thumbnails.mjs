import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';

const projectRoot = process.cwd();
const pdfFiles = [
  'public/certificates/ibm-skillsbuild.pdf',
  'public/certificates/infosys-certificate-2.pdf',
  'public/certificates/infosys-certificate-3.pdf',
  'public/certificates/web-development-training.pdf',
].map((file) => resolve(projectRoot, file));

function commandAvailable(command, args = ['--version']) {
  return spawnSync(command, args, { stdio: 'ignore', windowsHide: true }).status === 0;
}

async function renderWithNode(pdfjs, canvasModule, pdfPath) {
  const pdfjsLib = await import(pdfjs);
  const { createCanvas } = await import(canvasModule);
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(readFileSync(pdfPath)) }).promise;
  const page = await pdf.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: 1200 / base.width });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  let bytes;
  for (const quality of [85, 78, 70]) {
    bytes = canvas.toBuffer('image/webp', quality);
    if (bytes.length <= 200 * 1024 || quality === 70) break;
  }
  const output = join(dirname(pdfPath), `${basename(pdfPath, extname(pdfPath))}-thumb.webp`);
  writeFileSync(output, bytes);
  return output;
}

function renderWithPoppler(pdfPath, temp) {
  const prefix = join(temp, basename(pdfPath, extname(pdfPath)));
  execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-scale-to-x', '1200', '-scale-to-y', '-1', '-singlefile', '-png', pdfPath, prefix], { windowsHide: true });
  const png = `${prefix}.png`;
  const stem = basename(pdfPath, extname(pdfPath));
  const dir = dirname(pdfPath);
  if (commandAvailable('magick', ['-version'])) {
    const webp = join(dir, `${stem}-thumb.webp`);
    execFileSync('magick', [png, '-quality', '85', webp], { windowsHide: true });
    return webp;
  }
  const pngThumb = join(dir, `${stem}-thumb.png`);
  writeFileSync(pngThumb, readFileSync(png));
  const dataPath = resolve(projectRoot, 'src/data/certificates.ts');
  const source = readFileSync(dataPath, 'utf8');
  writeFileSync(dataPath, source.replaceAll(`${stem}-thumb.webp`, `${stem}-thumb.png`), 'utf8');
  return pngThumb;
}

async function renderWithMuPdf(pdfPath, temp) {
  const stem = basename(pdfPath, extname(pdfPath));
  const png = join(temp, `${stem}.png`);
  execFileSync('mutool', ['draw', '-q', '-F', 'png', '-w', '1200', '-o', png, pdfPath, '1'], { windowsHide: true });
  if (commandAvailable('magick', ['-version'])) {
    const webp = join(dirname(pdfPath), `${stem}-thumb.webp`);
    execFileSync('magick', [png, '-quality', '85', webp], { windowsHide: true });
    return webp;
  }
  const pngThumb = join(dirname(pdfPath), `${stem}-thumb.png`);
  writeFileSync(pngThumb, readFileSync(png));
  const dataPath = resolve(projectRoot, 'src/data/certificates.ts');
  const source = readFileSync(dataPath, 'utf8');
  writeFileSync(dataPath, source.replaceAll(`${stem}-thumb.webp`, `${stem}-thumb.png`), 'utf8');
  return pngThumb;
}

async function main() {
  const missing = pdfFiles.filter((file) => !existsSync(file));
  if (missing.length) throw new Error(`Missing PDF inputs:\n${missing.map((file) => `- ${file}`).join('\n')}`);
  let render;
  try {
    await import('pdfjs-dist/legacy/build/pdf.mjs');
    await import('@napi-rs/canvas');
    render = (file) => renderWithNode('pdfjs-dist/legacy/build/pdf.mjs', '@napi-rs/canvas', file);
  } catch {
    if (commandAvailable('pdftoppm', ['-v'])) render = (file, temp) => renderWithPoppler(file, temp);
    else if (commandAvailable('mutool', ['-v'])) render = (file, temp) => renderWithMuPdf(file, temp);
  }
  if (!render) {
    throw new Error('No PDF renderer is installed. Install pdfjs-dist with @napi-rs/canvas, or install Poppler (pdftoppm) / MuPDF (mutool), then rerun this script.');
  }
  const temp = mkdtempSync(join(tmpdir(), 'bhoomi-pdf-thumbs-'));
  try {
    for (const pdf of pdfFiles) {
      const output = await render(pdf, temp);
      const size = statSync(output).size;
      console.log(`${output} — ${size} bytes${size > 200 * 1024 ? ' (over 200 KB)' : ''}`);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
