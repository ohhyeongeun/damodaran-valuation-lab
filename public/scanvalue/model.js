'use strict';
// All cash flows are incremental, in 만원. Throughput uses decimal MB/s.
const fields = {
  minutes: ['일 가동 시간 (분)',480,1,1440],
  days: ['연간 가동일',250,1,366],
  demand: ['일 수요 (건)',20,0,10000],
  prep: ['준비 시간 (분)',5,0,120],
  scan: ['기존 촬영 (분)',25,0.1,240],
  fast: ['변경 촬영 (분)',18,0.1,240],
  size: ['건당 기록량 (GB)',12,0,1000],
  block: ['동기 대기 비율 (%)',100,0,100],
  old: ['기존 쓰기 (MB/s)',50,0.1,100000],
  next: ['변경 쓰기 (MB/s)',400,0.1,100000],
  margin: ['건당 공헌이익 (만원)',6,0,10000],
  protocol: ['촬영 개선비 (만원)',16000,0,1e8],
  storage: ['장치 교체비 (만원)',4000,0,1e8],
  annualP: ['촬영 연간 추가비 (만원)',800,0,1e8],
  annualS: ['저장 연간 추가비 (만원)',200,0,1e8],
  years: ['평가 기간 (년)',5,1,30],
  rate: ['연 할인율 (%)',8,0,100],
  newPrep: ['변경 준비 시간 (분)',3,0,120],
  layout: ['동선 변경비 (만원)',3500,0,1e8],
  annualL: ['동선 연간 추가비 (만원)',100,0,1e8]
};
const defaults = Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v[1]]));
function bandwidth(data) {
  const jobs = data?.jobs;
  const speed = jobs?.[0]?.write?.bw_bytes;
  if (!Array.isArray(jobs) || jobs.length!==1 || jobs[0]?.error!==0 ||
      !Number.isFinite(speed) || speed<1e5 || speed>1e11)
    throw Error('오류 없는 단일 fio job의 write.bw_bytes가 필요합니다 (0.1~100000 MB/s).');
  return speed/1e6;
}
// One complete simulated preparation task, sampled uniformly.
function trajectory(csv,fps) {
  if (!Number.isFinite(fps) || fps<=0 || fps>1000) throw Error('표본 주파수를 확인하세요.');
  const lines=csv.trim().split(/\r?\n/);
  if (lines[0].trim().toLowerCase()==='x,y,z,yaw,pitch,roll') lines.shift();
  if (lines.length<2) throw Error('최소 두 표본이 필요합니다.');
  let last, meters=0;
  for (const line of lines) {
    const cols=line.split(',');
    const v=cols.map(Number);
    if (cols.length!==6 || cols.some(x=>!x.trim()) || v.some(x=>!Number.isFinite(x) || Math.abs(x)>1e6))
      throw Error('숫자 6열 x,y,z,yaw,pitch,roll 형식을 확인하세요.');
    if (last) meters+=Math.hypot(v[0]-last[0],v[1]-last[1],v[2]-last[2]);
    last=v;
  }
  const minutes=(lines.length-1)/fps/60;
  if (minutes>120) throw Error('준비 시간이 120분을 초과합니다.');
  return {minutes,meters};
}
function evaluate(p) {
  for (const [k,[label,,min,max]] of Object.entries(fields)) {
    if (!Number.isFinite(p[k]) || p[k]<min || p[k]>max ||
        (['days','demand','years'].includes(k) && !Number.isInteger(p[k])))
      throw Error(label+' 입력 범위를 확인하세요 ('+min+'~'+max+').');
  }
  const discount = Array.from({length:p.years},(_,i)=>(1+p.rate/100)**(-i-1));
  const factor = discount.reduce((a,b)=>a+b);
  const rows = [];
  for (const [i,name] of ['현행 유지','촬영 개선','저장 교체','촬영+저장','동선 변경','촬영+동선','저장+동선','전체 도입'].entries()) {
    const protocol = i & 1, storage = (i >> 1)&1, layout = i >> 2;
    const wait = p.size*1000/(storage?p.next:p.old)/60*p.block/100;
    const cycle = (layout?p.newPrep:p.prep)+(protocol?p.fast:p.scan)+wait;
    const capacity = Math.floor(p.minutes/cycle+1e-10);
    const count = Math.min(capacity,p.demand);
    const extra = count-(rows[0]?.count??count);
    const cost = protocol*p.protocol+storage*p.storage+layout*p.layout;
    const recurring = protocol*p.annualP+storage*p.annualS+layout*p.annualL;
    const flow = extra*p.days*p.margin-recurring;
    const npv = flow*factor-cost;
    const required = p.margin===0 ? (cost+recurring===0?0:Infinity)
      : Math.ceil((cost/factor+recurring)/(p.days*p.margin)-1e-10);
    rows.push({name,wait,cycle,capacity,count,extra,cost,flow,npv,required});
  }
  return rows;
}
if (typeof module!=='undefined') module.exports={evaluate,defaults,bandwidth,trajectory,cashEvents};

// Observable cash events, including the initial outlay at time zero.
function* cashEvents(row,p) {
  let balance=-row.cost;
  yield [row.name,0,'capex',-row.cost,1,-row.cost,balance];
  for(let year=1;year<=p.years;year++){
    const factor=1/(1+p.rate/100)**year;
    const present=row.flow*factor;
    balance+=present;
    yield [row.name,year,'operations',row.flow,factor,present,balance];
  }
}
