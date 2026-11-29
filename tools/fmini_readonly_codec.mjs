// Independent read-only codec; protocol reference: ruppert/fmini-1
// c39e186699a6478502267210579bda81480e3823/web/EDITOR_PROTOCOL.md
// No MIDI transport or flash-write commands. Hardware compatibility unverified.
function check(ok, msg) { if (!ok) throw new Error(msg); }
export function readRequest(slot) {
  check(Number.isInteger(slot) && slot >= 0 && slot < 200, "invalid slot");
  return [240,125,70,76,85,slot & 127,slot >> 7,247];
}
export function decodeRecord(frame, expectedSlot) {
  const req = readRequest(expectedSlot);
  check(frame.length >= 11 && req.slice(0,7).every((v,i)=>frame[i]===v) && frame.at(-1)===247,"header/slot");
  check(frame.slice(1,-1).every(v=>Number.isInteger(v)&&v>=0&&v<128),"non MIDI data");
  check(frame[7]===0,"device error");
  const n=frame[8]+128*frame[9];
  check(n>0 && frame.length===11+2*n,"record length");
  const bytes=[];
  for(let i=10;i<frame.length-1;i+=2){
    check(frame[i]<16 && frame[i+1]<16,"invalid nibble");
    bytes.push(frame[i]+16*frame[i+1]);
  }
  return {slot:expectedSlot,rec:bytes.map(v=>v.toString(16).padStart(2,"0")).join("")};
}
export function backup(records) {
  check(Array.isArray(records)&&records.length===200,"incomplete backup");
  const slots=records.slice().sort((a,b)=>a.slot-b.slot);
  slots.forEach((r,i)=>check(r.slot===i && typeof r.rec==="string" && /^(?:[0-9a-fA-F]{2})+$/.test(r.rec),"invalid or duplicate record"));
  return JSON.stringify({fmini1bkp:1,protocol:4,slots:slots.map(({slot,rec})=>({slot,rec}))});
}

// Run self-test with node tools/fmini_readonly_codec.mjs --self-test
if (typeof process !== 'undefined' && process.argv.includes('--self-test')) {
const records=[];
for(let s=0;s<200;s++){
 const raw=Array.from({length:256},(_,i)=>(i+s)%256);
 const f=[...readRequest(s).slice(0,-1),0,0,2,...raw.flatMap(v=>[v&15,v>>4]),247];
 const r=decodeRecord(f,s);
 check(r.rec===raw.map(v=>v.toString(16).padStart(2,"0")).join(""),"roundtrip");
 records.push(r);
 for(const bad of [f.slice(0,-2).concat(247),f.map((v,i)=>i===10?16:v),f.map((v,i)=>i===7?1:v)]){
 let rejected=false;try{decodeRecord(bad,s)}catch{rejected=true}check(rejected,"bad accepted");
 }
}
check(JSON.parse(backup(records)).slots.length===200,"backup");
for(const bad of [records.slice(1),records.slice(0,199).concat(records[0])]){let rejected=false;try{backup(bad)}catch{rejected=true}check(rejected,"bad backup");}

console.log('200 roundtrips, 600 malformed frames, 2 invalid backups passed');
}
