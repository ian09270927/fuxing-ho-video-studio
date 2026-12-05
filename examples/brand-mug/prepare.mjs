import fs from 'node:fs';
import ts from 'typescript';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Modified for 福星何大師: resolve paths relative to this script, not the invoking shell.
const root = path.dirname(fileURLToPath(import.meta.url));
fs.copyFileSync(path.resolve(root, '../../assets/brand-tokens.json'), path.join(root, 'src/brand-tokens.json'));
const text = fs.readFileSync(path.join(root, 'src/timeline.ts'), 'utf8');
const compiled = ts.transpileModule(text, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const timeline = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
fs.writeFileSync(path.join(root, 'timeline.render.json'), JSON.stringify(timeline, null, 2));
console.log('Exported the shared visual and sound timeline.');
