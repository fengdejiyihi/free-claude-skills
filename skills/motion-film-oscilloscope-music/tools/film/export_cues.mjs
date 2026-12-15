import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || '.';
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const root = html.match(/<[^>]*\bdata-composition-id=[^>]+>/)?.[0] || '';
const duration = Number(root.match(/data-duration=["']([\d.]+)["']/)?.[1]);
if (!(duration > 0 && duration <= 60)) throw Error('Set root data-duration in (0,60]');
const match = html.match(/window\.__CUES\s*=\s*(\[[\s\S]*?\])\s*;/);
if (!match) throw Error('Expected window.__CUES = [ ... ]; with literal JSON');
const cues = JSON.parse(match[1]);
const names = new Set();
let previous = 0;
for (const c of cues) {
  if (typeof c.id !== 'string' || !c.id.trim() || names.has(c.id) ||
      !Number.isFinite(c.t) || c.t < previous || c.t >= duration)
    throw Error('Invalid, duplicate or out-of-order cue ' + JSON.stringify(c));
  names.add(c.id);
  previous = c.t;
}
fs.writeFileSync(path.join(dir,'cues.json'), JSON.stringify({duration,cues},null,2)+'\n');
console.log(cues.length, 'cues in', duration, 'seconds');
