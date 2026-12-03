import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end('Bad request');return}
if(pathname.startsWith('/W4R2026/'))pathname=pathname.slice('/W4R2026'.length);
if(pathname==='/W4R2026')pathname='/';
if(pathname.endsWith('/'))pathname+='index.html';
const target=path.resolve(root,'.'+pathname);const relative=path.relative(root,target);
if(relative.startsWith('..')||path.isAbsolute(relative)||/^(source-materials|tmp|\.git)(\/|\\|$)/.test(relative)){res.writeHead(403);res.end('Not served');return}
fs.stat(target,(err,stat)=>{if(err||!stat.isFile()){res.writeHead(404);res.end('Not found');return}res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});fs.createReadStream(target).pipe(res)})}).listen(port,'127.0.0.1',()=>{console.log('Local preview: http://127.0.0.1:'+port+'\nSubpath preview: http://127.0.0.1:'+port+'/W4R2026/');if(process.argv.includes('--open')&&process.platform==='win32')spawn('cmd.exe',['/c','start','','http://127.0.0.1:'+port],{windowsHide:true,stdio:'ignore'}).unref()});
