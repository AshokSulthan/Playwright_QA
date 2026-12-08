import test from 'node:test';import assert from 'node:assert/strict';import {checkNames,newRelease,gate,updateCheck,decide} from '../src/gate.js';
const sample=()=>newRelease('id','Synthetic release');const pass=r=>checkNames.forEach(k=>updateCheck(r,k,'pass'));
test('pending evidence blocks GO',()=>{const r=sample();assert.equal(gate(r).status,'NO-GO');assert.throws(()=>decide(r,'reviewer','GO'));});
test('all checks passing requires human decision',()=>{const r=sample();pass(r);assert.equal(gate(r).status,'READY FOR REVIEW');assert.equal(r.decision,null);decide(r,'Reviewer','GO');assert.equal(r.decision.decision,'GO');});
for(const k of checkNames)test(`${k} failure invalidates approval`,()=>{const r=sample();pass(r);decide(r,'Reviewer','GO');updateCheck(r,k,'fail');assert.equal(r.decision,null);assert.deepEqual(gate(r).blockers,[k]);assert.equal(r.history.at(-1).invalidated,true);});
test('invalid evidence and empty reviewer rejected',()=>{const r=sample();assert.throws(()=>updateCheck(r,'bogus','pass'));assert.throws(()=>updateCheck(r,'security','unknown'));assert.throws(()=>decide(r,' ','NO-GO'));});
test('reviewer can record NO-GO even if tests pass',()=>{const r=sample();pass(r);decide(r,'Reviewer','NO-GO');assert.equal(r.decision.decision,'NO-GO');});
test('same status is idempotent and retains approval',()=>{const r=sample();pass(r);decide(r,'Reviewer','GO');const before=r.revision;updateCheck(r,'security','pass');assert.equal(r.revision,before);assert.equal(r.decision.decision,'GO');});
