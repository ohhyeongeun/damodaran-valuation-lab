import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const {evaluate, defaults, bandwidth, trajectory} = runInNewContext(
  readFileSync('public/scanvalue/model.js','utf8')+'\n;({evaluate,defaults,bandwidth,trajectory})'
);
const run = overrides => evaluate({...defaults,...overrides});
test('full slots and demand cap',()=>{
  assert.deepEqual(Array.from(run({}),r=>r.count),[14,17,15,20,15,19,16,20]);
  assert.ok(run({demand:10}).every(r=>r.extra===0 && r.npv<=0));
});
test('asynchronous writes remove storage benefit',()=>{
  const rows=run({block:0});
  assert.equal(rows[2].extra,0);
  assert.equal(rows[3].count,rows[1].count);
});
test('cash timing and break-even',()=>{
  assert.equal(run({rate:0})[2].npv,2500);
  assert.ok(Math.abs(run({years:1,rate:10})[2].npv-(1300/1.1-4000))<1e-8);
  assert.equal(run({})[3].required,5);
  assert.equal(run({margin:0})[1].required,Infinity);
});
test('invalid inputs and fio conversion',()=>{
  for(const p of [{days:1.5},{old:0},{rate:NaN},{block:101}])
    assert.throws(()=>run(p));
  const job={error:0,write:{bw_bytes:250000000}};
  assert.equal(bandwidth({jobs:[job]}),250);
  for(const jobs of [[],[job,job],[{...job,error:1}]])
    assert.throws(()=>bandwidth({jobs}));
});

test('6-DoF sample intervals, path length and malformed tracks',()=>{
  const csv='x,y,z,yaw,pitch,roll\n0,0,0,0,0,0\n3,4,0,10,0,0\n3,4,1,0,0,0';
  const t=trajectory(csv,2);
  assert.equal(t.meters,6);
  assert.equal(t.minutes,1/60);
  assert.throws(()=>trajectory(csv,0));
  assert.throws(()=>trajectory(csv+'\n1,2,,,3,4',2));
});
test('layout cost is incremental and demand caps joint benefit',()=>{
  const r=run({});
  assert.equal(r[7].extra,r[3].extra);
  assert.ok(r[7].npv<r[3].npv);
  assert.equal(run({newPrep:5})[4].extra,0);
});
