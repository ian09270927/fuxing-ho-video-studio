// Download a pinned upstream reference without overwriting an existing checkout.
import {existsSync, mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const upstream = path.join(root, 'vendor/video-shotcraft');
const revision = 'c358f0c84e17d731fd4b16a96b4389675c8dc4bd';
const run = args => {
  const r = spawnSync('git', args, {encoding:'utf8'});
  if(r.status !== 0) throw new Error(r.stderr || `git exited ${r.status}`);
  return r.stdout.trim();
};
if(existsSync(upstream)) {
  const head = run(['-C',upstream,'rev-parse','HEAD']);
  if(head !== revision) throw new Error(`Existing upstream revision ${head} differs; preserve it and choose another vendor directory.`);
  console.log(`Using existing upstream ${head}`);
} else {
  mkdirSync(path.dirname(upstream), {recursive:true});
  run(['init',upstream]);
  run(['-C',upstream,'remote','add','origin','https://github.com/Vincentwei1021/video-shotcraft.git']);
  run(['-C',upstream,'fetch','--depth','1','origin',revision]);
  run(['-C',upstream,'checkout','--detach','FETCH_HEAD']);
  console.log(`Prepared upstream ${revision}`);
}
