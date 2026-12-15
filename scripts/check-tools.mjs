import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
const root=process.cwd(), failures=[];let checked=0;
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.name.startsWith('.')||['node_modules','runtime','vendor'].includes(e.name)?[]:e.isDirectory()?walk(resolve(dir,e.name)):[resolve(dir,e.name)])}
const files=walk(root),html=files.filter(f=>f.endsWith('.html')),home=readFileSync('index.html','utf8');
function target(file,url){if(/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url))return null;const p=resolve(dirname(file),url.split(/[?#]/)[0]);if(!p.startsWith(root+'/')&&p!==root)return null;return existsSync(p)&&statSync(p).isDirectory()?resolve(p,'index.html'):p}
for(const f of html){const s=readFileSync(f,'utf8');const markup=s.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style|textarea|title)\b([^>]*)>[\s\S]*?<\/\1\s*>/gi,(_,tag,attrs)=>'<'+tag+attrs+'></'+tag+'>');const tagRe=/<(?:script|link|a|img|iframe)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/gi;for(const m of markup.matchAll(tagRe)){const p=target(f,m[1]);if(p){checked++;if(!existsSync(p))failures.push(relative(root,f)+': missing '+m[1])}}
for(const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\bsrc\s*=/.test(m[1])||/type=["'](?:application\/json|text\/template)/.test(m[1]))continue;const result=spawnSync(process.execPath,['--check',...(m[1].includes('module')?['--input-type=module']:[])],{input:m[2],encoding:'utf8'});if(result.status!==0)failures.push(relative(root,f)+': inline JS '+result.stderr.slice(0,400));}}
for(const f of files.filter(x=>x.endsWith('.js')&&!x.endsWith('.min.js'))){const result=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});if(result.status!==0)failures.push(relative(root,f)+': JS syntax '+result.stderr.slice(0,400))}
const destinations=new Set([...home.matchAll(/href="([a-z][a-z0-9-]+\/(?:#[a-z]+)?)"/g)].map(m=>m[1]));
for(const dest of destinations){const p=target(resolve(root,'index.html'),dest);if(!existsSync(p))continue;const s=readFileSync(p,'utf8');if(!s.includes('data-kngs-shell'))failures.push(dest+': shared navigation missing');if(/http-equiv="refresh"/i.test(s))failures.push(dest+': homepage links to retired entry');}
console.log('Checked '+html.length+' HTML files, '+checked+' relative references and '+destinations.size+' homepage destinations.');
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}else console.log('Static checks passed.');
