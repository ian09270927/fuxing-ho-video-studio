// 福星何大師: check imported / original compositions without copying Windows junctions.
// Comparison method adapted from video-shotcraft/workbench/scripts/parity.mjs; see NOTICE.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {mkdirSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const example = path.join(root,'examples/brand-mug');
const wb = path.join(root,'vendor/video-shotcraft/workbench');
const req = createRequire(path.join(example,'package.json'));
const {bundle} = req('@remotion/bundler');
const {renderStill,selectComposition,openBrowser} = req('@remotion/renderer');
const pythonIndex = process.argv.indexOf('--python');
const python = pythonIndex >= 0 ? process.argv[pythonIndex+1] : 'python';
const out = path.join(example,'out/qa/workbench');
mkdirSync(out,{recursive:true});
const serveUrl = await bundle({entryPoint:path.join(wb,'src/remotion/index.ts'),outDir:path.join(example,'out/bundle-workbench'),publicDir:path.join(example,'public'),webpackOverride:c=>({...c,resolve:{...c.resolve,symlinks:false,alias:{...(c.resolve?.alias??{}),'@proj':path.join(wb,'proj'),'@demos':path.join(wb,'demosrc')}}})});
const browser = await openBrowser('chrome',{chromiumOptions:{gl:'angle'}});
const results=[];
try {
  for (const frame of [98,335,440,640]) {
    const outputs=[];
    for (const id of ['ProjImported','ProjOriginal']) {
      const composition = await selectComposition({serveUrl,id,puppeteerInstance:browser});
      const output=path.join(out,`${id}-${frame}.png`);
      await renderStill({serveUrl,composition,output,frame,imageFormat:'png',puppeteerInstance:browser});
      outputs.push(output);
    }
    const compare = `import sys,json\nfrom PIL import Image,ImageChops\na=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')\nassert a.size==b.size\np=list(ImageChops.difference(a,b).getdata())\nprint(json.dumps({'bad':sum(max(x)>2 for x in p),'total':len(p),'max_channel_difference':max(max(x) for x in p)}))`;
    const r=spawnSync(python,['-c',compare,...outputs],{encoding:'utf8'});
    if(r.status!==0) throw new Error(r.stderr||'Pixel comparison failed');
    const value=JSON.parse(r.stdout);
    const pass=value.bad/value.total<.001;
    results.push({frame,...value,pass});
    console.log(JSON.stringify(results.at(-1)));
  }
} finally {await browser.close({silent:true});}
writeFileSync(path.join(root,'docs/工作台檢查.json'),JSON.stringify({tolerance:2,frames:results},null,2));
if(results.some(x=>!x.pass)) process.exitCode=1;
