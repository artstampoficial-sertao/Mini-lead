// Offline only: compare two independent readbacks before allowing a backup to be trusted.
import { backup } from './fmini_readonly_codec.mjs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export function verifyPair(a,b) {
  function canonical(x) {
    if(x?.fmini1bkp!==1 || x.protocol!==4) throw Error('unsupported backup format');
    return backup(x.slots.map(r=>({slot:r.slot,rec:typeof r.rec==='string'?r.rec.toLowerCase():r.rec})));
  }
  const first=canonical(a), second=canonical(b);
  if(first!==second) throw Error('readbacks differ; do not restore');
  return {slots:200,sha256:createHash('sha256').update(first).digest('hex')};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    if(process.argv.length!==4) throw Error('usage: node tools/fmini_backup_guard.mjs first.bkp second.bkp');
    console.log(JSON.stringify(verifyPair(...process.argv.slice(2).map(p=>JSON.parse(readFileSync(p,'utf8'))))));
  } catch(e) { console.error(e.message); process.exitCode=1; }
}
