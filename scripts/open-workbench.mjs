// 福星何大師 — open the upstream editor against the bundled branded example.
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = (args, cwd=root) => {
  const result = spawnSync(process.execPath,args,{cwd,stdio:'inherit'});
  if(result.status !== 0) process.exit(result.status ?? 1);
};
run([path.join(root,'scripts/setup-upstream.mjs')]);
run([path.join(root,'examples/brand-mug/prepare.mjs')]);
run([path.join(root,'vendor/video-shotcraft/workbench/scripts/open.mjs'),path.join(root,'examples/brand-mug'),'--port','5199', ...(process.argv.includes('--no-open') ? ['--no-open'] : [])]);
