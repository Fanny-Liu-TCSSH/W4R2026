import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const read=async file=>JSON.parse(await fs.readFile(path.join(root,'data',file),'utf8'));
const stories=await read('stories.json'),rights=await read('rights.json'),vocab=await read('vocabulary.json');
assert.deepEqual(stories.map(s=>s.id),['mali','hong-kong','egypt','tanzania','el-salvador','tunisia']);
const counts=[];
for(const s of stories){
  const count=text=>(text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[]).length;
  const b=count(s.basic.join(' ')),standard=count(s.standard.join(' '));
  assert(b>=100&&b<=130,s.id+' basic length '+b);assert(standard>=150&&standard<=185,s.id+' standard length '+standard);
  assert(s.timeline.length>=3&&s.timeline.length<=5);assert(s.vocab.length>=4&&s.vocab.length<=6);assert.equal(s.quiz.length,2);assert.equal(s.respond.length,2);
  assert.equal(s.rights.length,s.links.length);for(const n of s.rights)assert(rights[n]);for(const word of s.vocab)assert(vocab[word]);
  for(const asset of [s.portrait,s.poster,s.pdf])assert((await fs.stat(path.join(root,asset))).size>0);
  assert(s.solidarity.includes(s.id==='tanzania'?'Dear Humphrey\'s family,':'Dear '));
  counts.push({id:s.id,basic:b,standard,imagine:count(s.imagine),solidarity:count(s.solidarity),appeal:count(s.appealExample)});
}
assert(stories.find(s=>s.id==='mali').safety.includes('避免提及國際特赦組織'));
assert(!stories.find(s=>s.id==='mali').appealExample.includes('Amnesty'));
assert(stories.find(s=>s.id==='tanzania').appeal.includes('unless charged'));
assert(stories.find(s=>s.id==='tunisia').timeline.some(row=>row[0]==='2025 年 12 月 2 日'));
console.table(counts);
await fs.writeFile(path.join(root,'tests','content-check.json'),JSON.stringify({checkedAt:new Date().toISOString(),stories:counts,status:'passed'},null,2));
console.log('Content structure and source-asset checks passed.');
