#!/usr/bin/env node
// Mac/Chromium version of capture.py (Playwright). Deterministic: opens page?capture=1, waits for window.__ready,
// calls window.__seek(t) per frame and screenshots. Only ONE browser at a time on this Mac: a mkdir lock serialises runs.
// usage: node capture_pw.js page.html outdir --w 1440 --h 810 [--fps 60 --dur 7] [--times 1.2,3.4 --probe] [--dpr 1]
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PW_PATH || 'playwright');
const a = { w: 1440, h: 810, fps: 60, dur: 7, times: '', probe: false, dpr: 1 };
const pos = [];
for (let i = 2; i < process.argv.length; i++) {
  const k = process.argv[i];
  if (k === '--probe') a.probe = true;
  else if (k.startsWith('--')) a[k.slice(2)] = process.argv[++i];
  else pos.push(k);
}
const [page, out] = pos; fs.mkdirSync(out, { recursive: true });
const times = a.times ? a.times.split(',').map(Number) : Array.from({ length: Math.round(a.fps * a.dur) }, (_, i) => i / a.fps);
const LOCK = '/tmp/skill-factory-capture.lock';
const PROBE = `(()=>{const W=innerWidth,H=innerHeight,bad=[];for(const e of document.querySelectorAll('body *')){if(e.closest('[aria-hidden=true],script,style'))continue;const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own)continue;let vis=true;for(let p=e;p&&p!==document.body;p=p.parentElement){const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05){vis=false;break}}if(!vis)continue;const r=e.getBoundingClientRect();if(!r.width)continue;if(r.right>W+1||r.left<-1||r.bottom>H+1||r.top<-1)bad.push(e.textContent.trim().slice(0,24)+' @'+[r.left,r.top,r.right,r.bottom].map(Math.round).join(','))}return JSON.stringify({W,H,scrollW:document.documentElement.scrollWidth,outside:bad.slice(0,10)})})()`;
async function lock() { for (;;) { try { fs.mkdirSync(LOCK); fs.writeFileSync(LOCK + '/pid', String(process.pid)); return; } catch (e) {
  try { const pid = +fs.readFileSync(LOCK + '/pid', 'utf8'); process.kill(pid, 0); } catch (err) { if (err.code === 'ESRCH') { fs.rmSync(LOCK, { recursive: true, force: true }); continue; } }
  await new Promise(r => setTimeout(r, 2000)); } } }
(async () => {
  await lock();
  const unlock = () => fs.rmSync(LOCK, { recursive: true, force: true });
  process.on('exit', unlock);
  const b = await chromium.launch({ ...(process.env.CHROME_SHELL ? {executablePath:process.env.CHROME_SHELL} : {channel:'chrome'}), headless: true, args: [...(process.env.CHROME_SHELL ? ['--single-process','--in-process-gpu','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-gpu','--disable-gpu-compositing'] : ['--use-angle=metal']), ...(!process.env.CHROME_SHELL?['--enable-gpu']:[]), '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: +a.w, height: +a.h }, deviceScaleFactor: +a.dpr });
  const errors=[];
  p.on('request', r=>{if(/^https?:/.test(r.url()))errors.push('Network request: '+r.url())});
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('pageerror', e => errors.push(e.message));
  await p.goto('file://' + path.resolve(page) + '?capture=1');
  await p.waitForFunction('window.__ready === true', null, { timeout: 120000 });
  await p.waitForTimeout(300);
  if (await p.locator('#scene').isHidden()) throw Error('WebGL2 scene unavailable');
  const t0 = Date.now();
  for (let i = 0; i < times.length; i++) {
    const t = times[i];
    await p.evaluate(t => new Promise(r => { window.__seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); }), t);
    const name = a.times ? `t${t.toFixed(2)}.png` : `f${String(i).padStart(5, '0')}.png`;
    await p.screenshot({ path: path.join(out, name) });
    if (a.probe && a.times) console.log(`PROBE t=${t.toFixed(2)} ` + await p.evaluate(PROBE));
    if ((i + 1) % 60 === 0) console.log('frame', i + 1);
  }
  console.log(`captured ${times.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  await b.close();
  if(errors.length)throw Error(errors.join("\n"));
})().catch(e => { console.error(e); process.exit(1); });
