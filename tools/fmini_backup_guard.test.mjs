import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyPair } from './fmini_backup_guard.mjs';
const fixture=()=>({fmini1bkp:1,protocol:4,slots:Array.from({length:200},(_,slot)=>({slot,rec:slot.toString(16).padStart(2,'0')+'ab'}))});
test('independent equal readbacks, order and case normalization',()=>{
 const a=fixture(), b=fixture(); b.slots.reverse(); b.slots.forEach(r=>r.rec=r.rec.toUpperCase());
 const result=verifyPair(a,b); assert.equal(result.slots,200); assert.match(result.sha256,/^[0-9a-f]{64}$/); assert.deepEqual(result,verifyPair(b,a));
});
for(const [name,mutate] of [
 ['missing slot',b=>b.slots.pop()],
 ['duplicate slot',b=>b.slots[199]=b.slots[0]],
 ['changed record',b=>b.slots[128].rec='ffff'],
 ['invalid hex',b=>b.slots[0].rec='zz'],
 ['odd hex',b=>b.slots[0].rec='a'],
 ['wrong protocol',b=>b.protocol=3],
 ['wrong format',b=>b.fmini1bkp=2],
 ['invalid slot type',b=>b.slots[0].slot='0']
]) test(name,()=>{const b=fixture();mutate(b);assert.throws(()=>verifyPair(fixture(),b));});
