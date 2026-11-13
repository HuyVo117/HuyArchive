/* global process, console, document, window, performance, PerformanceObserver */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {launchBrowser, origin, output} from './browser.mjs';
const stage=process.argv[2]||'final',out=path.resolve(output);fs.mkdirSync(out,{recursive:true});
(async()=>{
const browser=await launchBrowser();const results=[];
// Warm server-side image transformations; each measured run still has a new browser context and disabled HTTP cache.
const warm=await browser.newPage();await warm.goto(origin+'/vi',{waitUntil:'networkidle'});await warm.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});await warm.close();
for(const mode of ['desktop','mobile'])for(const route of ['/vi','/vi/projects','/vi/about','/vi/contact'])for(let run=1;run<=3;run++){
 const context=await browser.newContext({viewport:{width:mode==='mobile'?390:1440,height:mode==='mobile'?844:900},deviceScaleFactor:1,isMobile:mode==='mobile',hasTouch:mode==='mobile'});const page=await context.newPage();const client=await context.newCDPSession(page);await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});await client.send('Performance.enable');
 if(mode==='mobile'){await client.send('Emulation.setCPUThrottlingRate',{rate:4});await client.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});}
 await page.addInitScript(()=>{
  window.qaPerf={lcp:0,cls:0,longTasks:[],supported:PerformanceObserver.supportedEntryTypes};
  for(const type of ['largest-contentful-paint','layout-shift','longtask'])if(PerformanceObserver.supportedEntryTypes.includes(type))new PerformanceObserver(list=>{for(const e of list.getEntries()){if(type==='largest-contentful-paint')window.qaPerf.lcp=e.startTime;if(type==='layout-shift'&&!e.hadRecentInput)window.qaPerf.cls+=e.value;if(type==='longtask')window.qaPerf.longTasks.push({start:e.startTime,duration:e.duration});}}).observe({type,buffered:true});
 });
 await page.goto(origin+route,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);
 const value=await page.evaluate(()=>{const p=window.qaPerf,nav=performance.getEntriesByType('navigation')[0],resources=performance.getEntriesByType('resource');return {fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null,lcp:p.lcp,cls:p.cls,domContentLoaded:nav.domContentLoadedEventEnd,load:nav.loadEventEnd,observationMs:performance.now(),longTaskBlockingMs:p.longTasks.reduce((sum,t)=>sum+Math.max(0,t.duration-50),0),longTasks:p.longTasks.length,transferBytes:nav.transferSize+resources.reduce((n,r)=>n+r.transferSize,0),jsBytes:resources.filter(r=>r.initiatorType==='script').reduce((n,r)=>n+r.encodedBodySize,0),cssBytes:resources.filter(r=>r.name.includes('.css')).reduce((n,r)=>n+r.encodedBodySize,0),fontBytes:resources.filter(r=>r.name.includes('.woff')).reduce((n,r)=>n+r.encodedBodySize,0),imageBytes:resources.filter(r=>r.initiatorType==='img'||r.name.includes('/_next/image')).reduce((n,r)=>n+r.encodedBodySize,0),fontLoaded:document.fonts.status,supported:p.supported}});
 const perf=await client.send('Performance.getMetrics');value.scriptDurationMs=(perf.metrics.find(m=>m.name==='ScriptDuration')?.value??0)*1000;results.push({mode,route,run,...value});await context.close();
}
const median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];const summary=[];for(const mode of ['desktop','mobile'])for(const route of ['/vi','/vi/projects','/vi/about','/vi/contact']){const xs=results.filter(r=>r.mode===mode&&r.route===route);summary.push({mode,route,...Object.fromEntries(['fcp','lcp','cls','longTaskBlockingMs','transferBytes','jsBytes','cssBytes','fontBytes','imageBytes','scriptDurationMs'].map(k=>[k,Math.round(median(xs.map(x=>x[k]))*100)/100]))});}
fs.writeFileSync(`${out}/performance-${stage}.json`,JSON.stringify({stage,environment:{os:os.platform()+' '+os.release(),cpu:os.cpus()[0].model,logicalCPUs:os.cpus().length,node:process.version,browser:browser.version(),origin,mobile:'390x844 DPR1; CPU4x; 150ms latency, download200000B/s, upload93750B/s',desktop:'1440x900 DPR1; unthrottled',runs:3,cache:'fresh browser context + HTTP cache disabled; server image transform cache warmed',method:'PerformanceObserver/CDP navigation window; no Lighthouse score or field/INP claim'},summary,results},null,2));console.log(JSON.stringify(summary));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
