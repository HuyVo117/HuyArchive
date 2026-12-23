/* global console, document, window, navigator, Element, EventTarget, innerHeight, scrollY, getComputedStyle */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {launchBrowser,origin,output} from './browser.mjs';
const out=path.resolve(output);fs.mkdirSync(out,{recursive:true});
const browser=await launchBrowser(), results=[];
try {
const context=await browser.newContext({viewport:{width:1440,height:900}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
await context.addInitScript(()=>{
 window.motionCalls=[];
 const animate=Element.prototype.animate;
 Element.prototype.animate=function(frames,options){window.motionCalls.push({tag:this.tagName,cls:this.className,text:this.textContent.slice(0,70),frames,options});return animate.call(this,frames,options)};
 const add=EventTarget.prototype.addEventListener,remove=EventTarget.prototype.removeEventListener,tracked=new Map();
 function relevant(target,type){return type==='change'&&target.constructor.name==='MediaQueryList'||type==='visibilitychange'&&target===document||type==='focusin'&&target instanceof Element&&target.classList.contains('experience-scope')}
 EventTarget.prototype.addEventListener=function(type,listener,options){if(relevant(this,type)){if(!tracked.has(this))tracked.set(this,new Map());const bucket=tracked.get(this);if(!bucket.has(type))bucket.set(type,new Set());bucket.get(type).add(listener)}return add.call(this,type,listener,options)};
 EventTarget.prototype.removeEventListener=function(type,listener,options){if(relevant(this,type))tracked.get(this)?.get(type)?.delete(listener);return remove.call(this,type,listener,options)};
 window.motionListenerCount=()=>[...tracked.values()].reduce((sum,bucket)=>sum+[...bucket.values()].reduce((n,x)=>n+x.size,0),0);
});
async function test(name,fn){await fn();results.push({name,status:'PASS'});console.log('PASS '+name)}
await test('Desktop hero reveal timings, portrait and usable CTA',async()=>{
 await page.goto(origin+'/vi',{waitUntil:'networkidle'});await page.waitForFunction(()=>window.motionCalls.some(c=>c.tag==='H1'));
 const calls=await page.evaluate(()=>window.motionCalls),name=calls.find(c=>c.tag==='H1'),cta=calls.find(c=>c.cls==='actions');assert.equal(name.options.duration,500);assert.equal(name.frames[0].transform,'translateY(12px)');assert.equal(cta.options.delay,120);assert.equal(cta.frames[0].opacity,1);assert.ok(calls.some(c=>c.cls==='portrait-shell'));
 await page.getByRole('link',{name:'Khám phá dự án',exact:true}).click();await page.waitForURL('**#projects');assert.equal(await page.evaluate(()=>document.activeElement.id),'projects');
});
await test('Scroll reveal once, bounded desktop stagger and no residual styles',async()=>{
 await page.goto(origin+'/vi');await page.waitForFunction(()=>window.motionCalls.length>0);const last=page.locator('.case').last();await last.scrollIntoViewIfNeeded();await page.waitForFunction(()=>window.motionCalls.some(c=>c.cls.includes('case ')&&c.text.includes('Merge')));const count=await page.evaluate(()=>window.motionCalls.filter(c=>c.cls.includes('case ')).length);await page.evaluate(()=>window.scrollTo(0,0));await last.scrollIntoViewIfNeeded();await page.waitForTimeout(600);assert.equal(await page.evaluate(()=>window.motionCalls.filter(c=>c.cls.includes('case ')).length),count);const calls=await page.evaluate(()=>window.motionCalls.filter(c=>c.cls.includes('case ')));assert.ok(calls.every(c=>c.options.delay<=60));assert.equal(await last.evaluate(e=>getComputedStyle(e).opacity),'1');
});
await test('Project card keyboard focus and hover parity',async()=>{
 await page.goto(origin+'/vi/projects');const card=page.locator('.catalog-card').first(),title=card.locator('.catalog-title a');await title.focus();assert.notEqual(await title.evaluate(e=>getComputedStyle(e).outlineStyle),'none');assert.match(await title.evaluate(e=>getComputedStyle(e).textDecorationLine),/underline/);await page.keyboard.press('Enter');await page.waitForURL('**/vi/projects/wake-up/');assert.equal(await page.locator('h1').innerText(),'Wake Up');
});
await test('App Router entry fade, heading focus, back/forward scroll and refresh',async()=>{
 await page.goto(origin+'/vi/about');const skills=page.locator('.personal-related a').first();await skills.scrollIntoViewIfNeeded();const y=await page.evaluate(()=>{document.addEventListener('click',()=>window.clickedY=scrollY,{once:true,capture:true});return scrollY});await skills.click();await page.waitForURL('**/vi/skills/');await page.waitForFunction(()=>document.activeElement.tagName==='H1');assert.ok((await page.evaluate(()=>window.motionCalls)).some(c=>c.cls==='personal-intro'&&c.options.duration===180));await page.goBack();await page.waitForURL('**/vi/about/');await page.waitForTimeout(300);const restored=await page.evaluate(()=>scrollY);assert.ok(Math.abs(restored-await page.evaluate(()=>window.clickedY))<5,JSON.stringify({before:y,clicked:await page.evaluate(()=>window.clickedY),restored,metrics:await page.evaluate(()=>({height:document.documentElement.scrollHeight,view:innerHeight,font:document.fonts.status,focus:document.activeElement.tagName,link:document.querySelector('.personal-related a').getBoundingClientRect().y}))}));await page.goForward();await page.waitForURL('**/vi/skills/');await page.reload();assert.equal(await page.locator('h1').count(),1);
});
await test('Repeated client routes clean up listeners and active animations',async()=>{
 await page.goto(origin+'/vi/about');await page.waitForFunction(()=>document.documentElement.dataset.motion==='enabled');const before=await page.evaluate(()=>window.motionListenerCount());for(let i=0;i<3;i++){await page.locator('.dossier-nav a[href^="/vi/skills"]').click();await page.waitForURL('**/vi/skills/');await page.locator('.dossier-nav a[href^="/vi/about"]').click();await page.waitForURL('**/vi/about/');}await page.waitForTimeout(650);assert.equal(await page.evaluate(()=>window.motionListenerCount()),before);assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
});
await test('Language switch preserves detail route, query and hash',async()=>{
 await page.goto(origin+'/vi/projects/wake-up/?from=qa#credits');await page.getByRole('link',{name:'English',exact:true}).click();await page.waitForURL('**/en/projects/wake-up/?from=qa#credits');assert.equal(await page.locator('html').getAttribute('lang'),'en');
});
await test('Mobile hero has shorter timing and no CTA stagger',async()=>{
 await page.setViewportSize({width:390,height:844});await page.goto(origin+'/vi');await page.waitForFunction(()=>window.motionCalls.some(c=>c.tag==='H1'));const calls=await page.evaluate(()=>window.motionCalls);assert.equal(calls.find(c=>c.tag==='H1').options.duration,320);assert.equal(calls.find(c=>c.tag==='H1').frames[0].transform,'translateY(6px)');assert.ok(calls.every(c=>c.options.delay===0));
});
await test('Mobile menu during animation: Escape, return, rapid reopen and resize',async()=>{
 const trigger=page.getByRole('button',{name:'Mở menu',exact:true});for(let i=0;i<3;i++){await trigger.click();assert.equal(await page.locator('dialog').evaluate(e=>e.open),true);await page.keyboard.press('Escape');assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);assert.ok(await trigger.evaluate(e=>e===document.activeElement));assert.notEqual(await page.locator('body').evaluate(e=>getComputedStyle(e).overflow),'hidden');}await trigger.click();await page.setViewportSize({width:1024,height:900});await page.waitForFunction(()=>!document.querySelector('dialog').open);assert.notEqual(await page.locator('body').evaluate(e=>getComputedStyle(e).overflow),'hidden');
});
await test('Live reduced motion cancels animation and leaves readable content',async()=>{
 await page.goto(origin+'/vi',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.motionCalls.some(c=>c.tag==='H1'));await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.documentElement.dataset.motion==='disabled');assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);assert.equal(await page.locator('h1').evaluate(e=>getComputedStyle(e).opacity),'1');await page.emulateMedia({reducedMotion:'no-preference'});
});
await test('Initially reduced motion never starts hero or scroll animation',async()=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(origin+'/en');await page.waitForFunction(()=>document.documentElement.dataset.motion==='disabled');await page.locator('.case').last().scrollIntoViewIfNeeded();assert.equal(await page.evaluate(()=>window.motionCalls.length),0);await page.emulateMedia({reducedMotion:'no-preference'});
});
for(const fallback of ['saveData','noAnimations','noObserver','noViewTransition'])await test('Fallback '+fallback+' retains navigation and content',async()=>{
 const c=await browser.newContext({viewport:{width:390,height:844}});await c.addInitScript(mode=>{if(mode==='saveData')Object.defineProperty(navigator,'connection',{value:Object.assign(new EventTarget(),{saveData:true}),configurable:true});if(mode==='noAnimations')Element.prototype.animate=undefined;if(mode==='noObserver')window.IntersectionObserver=undefined;if(mode==='noViewTransition')document.startViewTransition=undefined},fallback);const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(origin+'/vi/about');await p.locator('.dossier-nav a[href^="/vi/skills"]').click();await p.waitForURL('**/vi/skills/');assert.equal(await p.locator('.equipment-group').count(),5);assert.equal(await p.locator('h1').evaluate(e=>getComputedStyle(e).opacity),'1');if(['saveData','noAnimations'].includes(fallback))assert.equal(await p.locator('html').getAttribute('data-motion'),'disabled');await c.close();
});
await test('Touch navigation has no hover requirement',async()=>{
 const c=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await c.newPage();await p.goto(origin+'/en/projects');assert.equal(await p.evaluate(()=>window.matchMedia('(hover: hover)').matches),false);await p.locator('.catalog-title a').first().tap();await p.waitForURL('**/en/projects/wake-up/');assert.equal(await p.locator('h1').innerText(),'Wake Up');await c.close();
});
await test('Failed photos preserve identity text and accessible fallback',async()=>{
 const c=await browser.newContext({viewport:{width:390,height:844}});await c.route('**/images/**',route=>route.abort());const p=await c.newPage();await p.goto(origin+'/vi/about');await p.evaluate(()=>{for(const i of document.images)i.loading='eager'});await p.waitForFunction(()=>document.querySelectorAll('.image-fallback').length===2);assert.equal(await p.locator('h1').innerText(),'Võ Nhật Huy');const alts=await p.locator('.image-fallback').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')));assert.ok(alts.every(Boolean));await c.close();
});
assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'motion-results.json'),JSON.stringify({results,pageErrors:errors},null,2));
} finally {await browser.close()}
