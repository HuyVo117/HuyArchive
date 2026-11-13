/* global console, document, innerWidth, NodeFilter */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {launchBrowser,origin,output} from './browser.mjs';
const out=path.resolve(output);fs.mkdirSync(out,{recursive:true});const browser=await launchBrowser(),results=[],enlargement=[];
const routes=['','projects','projects/wake-up','projects/ai-waste-classification','projects/merge-ball-game','projects/gugugaga','about','skills','timeline','contact'];
const rgb=s=>s?.match(/[\d.]+/g)?.slice(0,3).map(Number);
const lum=c=>c.map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
try {const page=await browser.newPage(),client=await page.context().newCDPSession(page);await page.emulateMedia({reducedMotion:'reduce'});
for(const locale of ['vi','en'])for(const route of routes)for(const width of [390,1440]){
 await page.setViewportSize({width,height:width===390?844:900});const url=`/${locale}${route?'/'+route:''}`;await page.goto(origin+url,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 const structure=await page.evaluate(()=>{
  const headings=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>({level:Number(h.tagName[1]),text:h.textContent.trim()}));const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
  return {headings,duplicateIds:ids.filter((v,i)=>ids.indexOf(v)!==i),main:document.querySelectorAll('main').length,header:document.querySelectorAll('body>header').length,footer:document.querySelectorAll('body>footer').length,positiveTabIndex:document.querySelectorAll('[tabindex]').length?[...document.querySelectorAll('[tabindex]')].filter(e=>e.tabIndex>0).length:0,missingAlt:[...document.images].filter(i=>!i.alt.trim()).length,navNames:[...document.querySelectorAll('nav')].filter(n=>!n.hasAttribute('aria-label')).length};
 });assert.equal(structure.main,1);assert.equal(structure.header,1);assert.equal(structure.footer,1);assert.deepEqual(structure.duplicateIds,[]);assert.equal(structure.positiveTabIndex,0);assert.equal(structure.missingAlt,0);assert.equal(structure.navNames,0);for(let i=1;i<structure.headings.length;i++)assert.ok(structure.headings[i].level<=structure.headings[i-1].level+1);
 const ax=await client.send('Accessibility.getFullAXTree');const unnamed=ax.nodes.filter(n=>!n.ignored&&['link','button','combobox'].includes(n.role?.value)&&!n.name?.value?.trim());assert.deepEqual(unnamed,[]);
 const snapshot=await client.send('DOMSnapshot.captureSnapshot',{computedStyles:['color','font-size','font-weight'],includeBlendedBackgroundColors:true,includeTextColorOpacities:true});const strings=snapshot.strings,d=snapshot.documents[0],l=d.layout,index=new Map(l.nodeIndex.map((n,i)=>[n,i]));const failures=[];let checked=0,unmeasured=0;
 function decorative(node){for(let n=node;n>=0;n=d.nodes.parentIndex[n]){const a=d.nodes.attributes[n]||[];for(let i=0;i<a.length;i+=2)if(strings[a[i]]==='aria-hidden'&&strings[a[i+1]]==='true')return true;}return false;}
 for(let i=0;i<l.nodeIndex.length;i++){
  const node=l.nodeIndex[i],text=strings[l.text[i]];if(d.nodes.nodeType[node]!==3||!text?.trim()||decorative(node)||l.bounds[i][1]+l.bounds[i][3]<0)continue;
  let background;for(let n=node;n>=0;n=d.nodes.parentIndex[n]){const pos=index.get(n),value=pos===undefined?-1:l.blendedBackgroundColors[pos];if(value>=0){background=rgb(strings[value]);if(background)break;}}
  const styles=l.styles[i].map(v=>strings[v]),foreground=rgb(styles[0]);if(!background||!foreground){unmeasured++;continue;}const opacity=l.textColorOpacities[i]??1;const effective=foreground.map((v,j)=>v*opacity+background[j]*(1-opacity));const ratio=contrast(effective,background),large=parseFloat(styles[1])>=24||(parseFloat(styles[1])>=18.66&&parseInt(styles[2])>=700),minimum=large?3:4.5;checked++;if(ratio+1e-6<minimum)failures.push({text:text.slice(0,100),ratio,minimum,foreground:styles[0],background});
 }
 assert.deepEqual(failures,[],url+':contrast');results.push({url,width,headings:structure.headings.length,axInteractiveNames:ax.nodes.filter(n=>!n.ignored&&['link','button','combobox'].includes(n.role?.value)).length,contrastTextNodesChecked:checked,contrastUnmeasured:unmeasured,contrastFailures:failures,structure:'PASS'});
}
for(const locale of ['vi','en'])for(const route of ['','projects','projects/wake-up','about','skills','timeline','contact']){
 await page.setViewportSize({width:1440,height:900});const url=`/${locale}${route?'/'+route:''}`;await page.goto(origin+url,{waitUntil:'networkidle'});await page.evaluate(()=>document.documentElement.style.fontSize='200%');await page.evaluate(()=>document.fonts.ready);
 const result=await page.evaluate(()=>{const overflow=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode())){if(!n.textContent.trim()||!n.parentElement.getClientRects().length||n.parentElement.closest('script,style,.skip-link,nextjs-portal'))continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects())if(r.width>0&&(r.left<-.8||r.right>innerWidth+.8))overflow.push(n.textContent.trim().slice(0,70));}return {width:innerWidth,documentWidth:document.documentElement.scrollWidth,textOverflow:overflow};});assert.equal(result.documentWidth,1440,url);assert.deepEqual(result.textOverflow,[],url);enlargement.push({url,...result});if(locale==='vi'&&['','about'].includes(route))await page.screenshot({path:path.join(out,`${route||'home'}-text-200.png`),animations:'disabled'});
}
fs.writeFileSync(path.join(out,'accessibility-results.json'),JSON.stringify({browser:browser.version(),method:'Chromium AX tree, native DOMSnapshot blended backgrounds + WCAG text contrast math; keyboard/motion checks are separate. Not Lighthouse/axe or full WCAG certification.',normal:results,text200:enlargement},null,2));console.log(`PASS ${results.length} semantic/AX/contrast scans; ${enlargement.length} root-text-200% layouts.`);
}finally{await browser.close()}
