// Optional screenshot + limited geometry capture, run from app root.
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const [label, url, ...flags] = process.argv.slice(2);
if (!['reference','local'].includes(label) || !url || !/^https?:\/\//i.test(url)) {
  console.error('Usage: node swatch-recreation-guide/tools/capture.mjs reference|local https://url [--headed]');
  process.exit(1);
}
const out=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../captures');
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:!flags.includes('--headed')});
let failures=0;
try {
  for (const [name,width,height] of [['desktop',1440,900],['mobile',390,844]]) {
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'en-GB'});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror', e=>errors.push(String(e).slice(0,300)));
    try {
      const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});
      if (!response || response.status()>=400) throw new Error('HTTP '+(response?.status()??'unknown'));
      await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]));
      // Warm a bounded number of lazy-loaded sections. No clicks or transactions.
      for(let i=0;i<12;i++) {
        const end=await page.evaluate(()=>{window.scrollBy(0,window.innerHeight);return window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;});
        await page.waitForTimeout(120); if(end) break;
      }
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.waitForTimeout(300);
      const info=await page.evaluate(()=>{
        const selectors='header,nav,main,footer,h1,h2,main section,main img,main button';
        const visible=Array.from(document.querySelectorAll(selectors)).filter(e=>{const b=e.getBoundingClientRect();const s=getComputedStyle(e);return b.width>0&&b.height>0&&s.visibility!=='hidden'&&s.display!=='none';}).slice(0,80);
        return {title:document.title,viewport:{width:innerWidth,height:innerHeight},scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,
          elements:visible.map(e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,id:e.id||undefined,rect:{x:Math.round(b.x),y:Math.round(b.y+scrollY),width:Math.round(b.width),height:Math.round(b.height)},font:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,color:s.color,background:s.backgroundColor,padding:s.padding,margin:s.margin,gap:s.gap,objectFit:s.objectFit};}),brokenImages:Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).length};
      });
      await page.screenshot({path:path.join(out,`${label}-${name}.png`),animations:'disabled',timeout:10000});
      await page.screenshot({path:path.join(out,`${label}-${name}-full.png`),fullPage:true,animations:'disabled',timeout:15000});
      await writeFile(path.join(out,`${label}-${name}.json`),JSON.stringify({timestamp:new Date().toISOString(),url:page.url(),httpStatus:response.status(),errors, ...info},null,2));
      console.log(`Captured ${label}-${name}. Verify content manually; HTTP success does not prove the page was not blocked.`);
    } catch(e) { failures++;console.error(`${name}: ${e.message}. Use manual screenshots if blocked; do not bypass.`); }
    finally { await context.close(); }
  }
} finally { await browser.close(); }
if(failures)process.exitCode=1;
