// Modified for 福星何大師: branded outputs and reusable CLI. See ../../NOTICE.
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill, renderMedia, openBrowser } from '@remotion/renderer';

const action = process.argv[2] ?? 'stills';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), outDir: path.resolve('out/bundle'), webpackOverride: config => config });
const browser = await openBrowser('chrome', { chromiumOptions: { gl: 'angle' } });
try {
  const composition = await selectComposition({ serveUrl, id: 'FuXingMug', puppeteerInstance: browser });
  if (action === 'stills') {
    for (const frame of [38, 98, 164, 230, 335, 407, 449, 510, 640, 705]) {
      await renderStill({ serveUrl, composition, output: `out/qa/f${frame}.png`, frame,
        puppeteerInstance: browser, imageFormat: 'png' });
      console.log(`Frame ${frame} checked`);
    }
  } else {
    const bgm = action !== 'nobgm';
    await renderMedia({ serveUrl, composition, codec: 'h264', crf: 18, concurrency: 4,
      puppeteerInstance: browser, inputProps: { bgm },
      outputLocation: `out/${bgm ? 'fuxing-ho-brand-mug-v1' : 'fuxing-ho-brand-mug-no-bgm-v1'}.mp4`,
      onProgress: progress => {
        if (progress.renderedFrames % 100 === 0) console.log(`Rendered ${progress.renderedFrames}/720`);
      }, chromiumOptions: { gl: 'angle' } });
  }
} finally { await browser.close({ silent: true }); }
