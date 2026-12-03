import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'dist');
const actualRoot=await fs.realpath(root);
const actualOut=await fs.realpath(out).catch(()=>out);
if(path.dirname(actualOut)!==actualRoot)throw new Error('Refusing to replace an output directory outside this project.');
await fs.rm(out,{recursive:true,force:true});
await fs.mkdir(out,{recursive:true});
// Explicit publication allowlist. Original source PDFs, tools and student data are excluded.
for(const item of ['index.html','css','js','data','assets'])await fs.cp(path.join(root,item),path.join(out,item),{recursive:true,force:true});
await fs.writeFile(path.join(out,'.nojekyll'),'');
console.log('Prepared dist/. Before any public upload, confirm source-material and image permissions.');
