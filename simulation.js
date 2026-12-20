'use strict';
// All values are synthetic training examples, not actual equipment telemetry.
const scenarios = ['normal','heat','load','outage'];
const inventory = [
 ['SRV-01','01-02',36,49,22,210], ['SRV-02','03-04',42,62,23,225],
 ['SRV-03','05-06',29,39,22,190], ['SRV-04','07-08',54,67,24,260],
 ['SRV-05','09-10',46,51,23,230], ['SRV-06','11-12',31,44,22,205]
];
function telemetry(scenario='normal',step=0){
 if (!scenarios.includes(scenario)) throw new RangeError('Unknown scenario');
 if (!Number.isSafeInteger(step)||step<0) throw new RangeError('Step must be a nonnegative integer');
 return inventory.map(([id,u,c,m,t,w],i)=>{
  const drift=((step+i*3)%7)-3, online=!(scenario==='outage'&&i===3);
  const cpu=online?Math.min(100,Math.max(0,c+drift+(scenario==='load'&&i%2===0?58:0))):0;
  return {id,u,online,cpu,mem:online?Math.min(100,m+drift):0,
   temp:online?t+drift/3+(scenario==='heat'?12:0):null,
   power:online?w+Math.round(cpu*.6):0};
 });
}
function analyze(devices){
 const active=devices.filter(d=>d.online);
 return {online:active.length,cpu:active.length?Math.round(active.reduce((s,d)=>s+d.cpu,0)/active.length):0,
  temp:active.length?(active.reduce((s,d)=>s+d.temp,0)/active.length).toFixed(1):null,
  power:devices.reduce((s,d)=>s+d.power,0),
  alerts:devices.flatMap(d=>!d.online?[{id:d.id,msg:'Device unavailable — check status, power and authorized connectivity.'}]:
   [...(d.cpu>=85?[{id:d.id,msg:'High CPU — compare workload and process metrics.'}]:[]),
    ...(d.temp>=30?[{id:d.id,msg:'High inlet temperature — check airflow and escalate cooling issue.'}]:[])])};
}
function toCSV(devices){
 return ['device,rack_u,cpu_percent,memory_percent,inlet_c,power_w,state',...devices.map(d=>[
  d.id,d.u,d.online?d.cpu:'',d.online?d.mem:'',d.online?d.temp.toFixed(1):'',d.power,d.online?'Online':'Offline'
 ].join(','))].join('\n')+'\n';
}
if(typeof module!=='undefined') module.exports={telemetry,analyze,toCSV,scenarios};
