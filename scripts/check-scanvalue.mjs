import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const {evaluate, defaults, bandwidth, trajectory, cashEvents} = runInNewContext(
  readFileSync('public/scanvalue/model.js','utf8')+'\n;({evaluate,defaults,bandwidth,trajectory,cashEvents})'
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

// Independent integer oracle. Default durations in seconds, exact rational factors.
test('bounded specification and observable cash flows',()=>{
  let checked=0;
  for(const demand of [0,10,14,15,17,19,20,21,100])
  for(const block of [0,25,50,75,100])
  for(const years of [1,5,30])
  for(const rate of [0,8,100])
  for(const margin of [0,1,6,50]){
    const p={...defaults,demand,block,years,rate,margin};
    const base=100n, q=BigInt(100+rate);
    const denominator=q**BigInt(years);
    const numerator=rate===0 ? BigInt(years)*denominator :
      base*(denominator-base**BigInt(years))/BigInt(rate);
    const rows=evaluate(p);
    assert.equal(rows.length,8);
    for(const [i,row] of rows.entries()){
      const seconds=(i&1?1080:1500)+(i&4?180:300)+(i&2?30:240)*block/100;
      const slots=Math.floor(28800/seconds);
      const initial=Math.min(demand,Math.floor(28800/(1800+240*block/100)));
      const capex=(i&1?16000:0)+(i&2?4000:0)+(i&4?3500:0);
      const recurring=(i&1?800:0)+(i&2?200:0)+(i&4?100:0);
      const extra=Math.min(demand,slots)-initial;
      const net=extra*250*margin-recurring;
      const exact=BigInt(net)*numerator-BigInt(capex)*denominator;
      const expected=Number(exact)/Number(denominator);
      assert.equal(row.capacity,slots);
      assert.equal(row.count,Math.min(demand,slots));
      assert.equal(row.extra,extra);
      assert.ok(Math.abs(row.npv-expected)<1e-6);
      assert.equal(row.extra>=row.required,exact>=0n);
      const events=Array.from(cashEvents(row,p));
      assert.equal(events.length,years+1);
      assert.equal(events[0][3],-capex);
      let total=-0;
      for(const [year,event] of events.entries()){
        assert.equal(event[1],year);
        assert.equal(event[2],year?'operations':'capex');
        assert.equal(event[3],year?net:-capex);
        total+=event[5];
        assert.equal(total,event[6]);
      }
      assert.ok(Math.abs(total-expected)<1e-6);
      checked++;
    }
  }
  assert.equal(checked,12960);
});
