// Tastatură pe bara de figuri (ARIA tablist): săgeți/Home/End, roving tabindex, fără a declanșa pașii dansului.
// Rulează: node tests/tablist.test.mjs  (PW_ROOT=…/playwright/package.json dacă playwright nu e local)
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require=createRequire(process.env.PW_ROOT || import.meta.url); const {chromium}=require("playwright");
const URL_='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../index.html');
let pass=0,fail=0; const ok=(c,m)=>{ if(c){pass++;console.log('  ok  ',m);} else {fail++; console.log('FAIL:',m);} };
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL_); await p.waitForTimeout(1500);
const n=await p.locator('.figuri button').count();
ok(n>=1,'file de figuri: '+n);
if(n>=2){
  const st=()=>p.evaluate(()=>[...document.querySelectorAll('.figuri button')].map(b=>b.getAttribute('aria-selected')+':'+b.tabIndex).join(' '));
  ok((await st()).startsWith('true:0 false:-1'),'roving tabindex inițial: '+await st());
  await p.focus('.figuri button[aria-selected="true"]');
  const idx0=await p.evaluate(()=>typeof idx!=='undefined'?idx:null);
  await p.keyboard.press('ArrowRight');
  ok((await st()).startsWith('false:-1 true:0'),'ArrowRight → a doua figură: '+await st());
  ok(await p.evaluate(()=>document.activeElement.getAttribute('data-fig'))==='1','focusul urmează fila');
  ok(await p.evaluate(()=>typeof idx!=='undefined'?idx:null)===idx0,'ArrowRight nu a avansat pașii dansului');
  await p.keyboard.press('End'); ok(await p.evaluate(()=>document.activeElement.getAttribute('data-fig'))===String(n-1),'End → ultima');
  await p.keyboard.press('ArrowRight'); ok(await p.evaluate(()=>document.activeElement.getAttribute('data-fig'))==='0','ArrowRight circular');
  await p.keyboard.press('Home'); ok(await p.evaluate(()=>document.activeElement.getAttribute('data-fig'))==='0','Home');
}
ok(errs.length===0,'fără erori: '+errs);
await b.close(); console.log(`${pass} reușite, ${fail} eșuate`); process.exit(fail?1:0);
