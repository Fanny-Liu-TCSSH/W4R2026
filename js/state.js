export const STORAGE_KEY='w4r2026-exploration-v1';
const defaults=()=>({version:1,language:'zh',level:'basic',letterType:'solidarity',explored:[],chosen:'mali',reflection:'',final:['','',''],drafts:{},responses:{},feelings:{},warmup:[]});
let storageError=false,initial;
try{initial=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null')}catch{storageError=true}
export const state=Object.assign(defaults(),initial&&typeof initial==='object'&&!Array.isArray(initial)?initial:{});
if(!['zh','en'].includes(state.language))state.language='zh';
if(!['basic','standard'].includes(state.level))state.level='basic';
for(const key of ['explored','warmup'])if(!Array.isArray(state[key]))state[key]=[];
for(const key of ['drafts','responses','feelings'])if(!state[key]||typeof state[key]!=='object'||Array.isArray(state[key]))state[key]={};
if(!Array.isArray(state.final))state.final=['','',''];
if(typeof state.reflection!=='string')state.reflection='';
export const t=(zh,en)=>state.language==='zh'?zh:en;
export function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));storageError=false;return true}catch{storageError=true;return false}}
export function cannotStore(){return storageError}
export function clearProgress(){Object.assign(state,defaults());save()}
export function markExplored(id){if(!state.explored.includes(id))state.explored.push(id);save()}
export function draftKey(id,type){return id+':'+type}
export function setDraft(id,type,text){state.drafts[draftKey(id,type)]={text,savedAt:new Date().toISOString()};return save()}
export function getDraft(id,type){const d=state.drafts[draftKey(id,type)];return d&&typeof d.text==='string'?d.text:''}
