import { readdir, readFile, stat } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
const root=resolve('dist'); const html=[];
async function walk(dir){for(const name of await readdir(dir)){const p=join(dir,name);(await stat(p)).isDirectory()?await walk(p):name.endsWith('.html')&&html.push(p)}}
await walk(root); const missing=[];
for(const file of html){const body=await readFile(file,'utf8');for(const match of body.matchAll(/(?:href|src)="([^"#]+)"/g)){const value=match[1];if(/^(https?:|mailto:|data:)/.test(value))continue;const clean=value.split('?')[0];const path=clean.startsWith('/')?join(root,clean):resolve(dirname(file),clean);const candidates=[path,join(path,'index.html')];let ok=false;for(const c of candidates){try{await stat(c);ok=true;break}catch{}}if(!ok)missing.push(`${file}: ${value}`)}}
if(missing.length){console.error(missing.join('\n'));process.exit(1)}console.log(`Checked ${html.length} HTML pages: all local links resolve.`);
