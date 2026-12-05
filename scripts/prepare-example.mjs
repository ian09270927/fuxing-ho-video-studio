// 福星何大師 — fetch original media locally; no music is redistributed as a standalone asset.
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const example = path.join(root, 'examples/brand-mug');
const fontVersion = '4662aa00aa3cbe69de11428b65ead922c2ab9683';
const sources = [
  ['public/fonts/NotoSansTC.ttf', `https://raw.githubusercontent.com/google/fonts/${fontVersion}/ofl/notosanstc/NotoSansTC%5Bwght%5D.ttf`],
  ['public/fonts/OFL.txt', `https://raw.githubusercontent.com/google/fonts/${fontVersion}/ofl/notosanstc/OFL.txt`],
  ['public/audio/music-source.mp3', 'https://assets.mixkit.co/music/841/841.mp3'],
  ['public/audio/sfx/fs-878248.mp3', 'https://cdn.freesound.org/previews/878/878248_19512113-hq.mp3'],
  ['public/audio/sfx/fs-568758.mp3', 'https://cdn.freesound.org/previews/568/568758_485650-hq.mp3'],
];
for (const [relative, url] of sources) {
  const dest = path.join(example, relative);
  if (existsSync(dest)) { console.log(`Present: ${relative}`); continue; }
  const response = await fetch(url, {signal: AbortSignal.timeout(120000)});
  if (!response.ok) throw new Error(`Download failed (${response.status}): ${url}`);
  const data = Buffer.from(await response.arrayBuffer());
  if (data.length < 1000 || response.headers.get('content-type')?.includes('text/html')) throw new Error(`Unexpected asset response: ${url}`);
  mkdirSync(path.dirname(dest), {recursive:true});
  writeFileSync(dest, data, {flag:'wx'});
  console.log(`Prepared: ${relative} (${data.length} bytes)`);
}
