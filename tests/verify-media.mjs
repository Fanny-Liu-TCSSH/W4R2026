import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require(process.env.BUNDLED_NODE_MODULES||'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright'))}
const root=path.resolve(import.meta.dirname,'..'),base='http://127.0.0.1:4173/';
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:1920,height:1080},reducedMotion:'reduce'});
await page.goto(base);await page.locator('.hero h1').waitFor();await page.screenshot({path:path.join(root,'screenshots/desktop-home-viewport.png')});
await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(root,'screenshots/mobile-home-viewport.png')});
await page.goto(base+'#map');await page.locator('#world-map').waitFor();await page.waitForTimeout(100);await page.screenshot({path:path.join(root,'screenshots/mobile-map.png'),fullPage:true});
await page.goto(base+'#reflection');await page.locator('#final-0').fill('我會記得瑪爾瓦與女兒的故事。');await page.locator('#final-1').fill('One freedom I value is time with my family.');await page.locator('#final-2').fill('我可以認真聆聽不同的意見。');
await page.evaluate(()=>{window.print=()=>{}});
await page.locator('#print-final').click();
await page.pdf({path:path.join(root,'screenshots/reflection-print-preview.pdf'),format:'A4',printBackground:true});
await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
await page.goto(base);
const responsePromise=page.waitForResponse(r=>r.url().startsWith('https://www.youtube-nocookie.com/embed/'),{timeout:15000}).catch(()=>null);
await page.locator('#load-video').click();
const response=await responsePromise;await page.waitForTimeout(2500);
const frame=page.frames().find(f=>f.url().includes('youtube-nocookie.com/embed/'));
let player={};
if(frame){try{player=await frame.evaluate(()=>({text:document.body.innerText.slice(0,1200),title:document.title,hasPlayer:!!document.querySelector('#movie_player')}))}catch(err){player={error:err.message}}}
const metadata=await (await fetch('https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=yQ4EclnUENA&format=json')).json();
const report={verifiedAt:new Date().toISOString(),embedStatus:response?.status()||null,embedUrl:frame?.url()||null,metadata:{title:metadata.title,publisher:metadata.author_name,channel:metadata.author_url},player,printPreview:'screenshots/reflection-print-preview.pdf',note:'Player container and response inspected. School network availability and actual audiovisual playback remain environment-dependent.'};
await fs.writeFile(path.join(root,'tests/media-check.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));await browser.close();
