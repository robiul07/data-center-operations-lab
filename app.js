'use strict';
let count=0;const el=id=>document.getElementById(id),scenario=el('scenario');
function render(){
 const ds=telemetry(scenario.value,count),metrics=analyze(ds);
 el('tick').textContent='Step '+count;el('online').textContent=metrics.online+'/'+ds.length;
 el('cpu').textContent=metrics.cpu+'%';el('temp').textContent=metrics.temp===null?'—':metrics.temp+'°C';
 el('power').textContent=(metrics.power/1000).toFixed(2)+' kW';
 el('rack').replaceChildren();el('devices').replaceChildren();el('alerts').replaceChildren();
 for(const d of ds){
  const row=document.createElement('div');row.className='server';
  const name=document.createElement('strong');name.textContent=d.id;
  const track=document.createElement('div');track.className='track';
  const fill=document.createElement('div');fill.className='fill';fill.style.width=d.cpu+'%';track.append(fill);
  const value=document.createElement('output');value.textContent=d.online?d.cpu+'%':'Offline';
  row.append(name,track,value);el('rack').append(row);
  const tr=document.createElement('tr');for(const v of [d.id,d.u,d.online?d.cpu+'%':'—',d.online?d.mem+'%':'—',d.online?d.temp.toFixed(1)+'°C':'—',d.power+' W',d.online?'Online':'Offline']){
   const td=document.createElement('td');td.textContent=v;tr.append(td)}
  el('devices').append(tr);
 }
 for(const a of metrics.alerts.length?metrics.alerts:[{id:'Normal',msg:'No training thresholds exceeded.'}]){
  const box=document.createElement('div');box.className='alert'+(metrics.alerts.length?'':' good');
  box.textContent=a.id+': '+a.msg;el('alerts').append(box)}
}
scenario.addEventListener('change',()=>{count=0;render()});
el('step').addEventListener('click',()=>{count++;render()});
el('reset').addEventListener('click',()=>{scenario.value='normal';count=0;render()});
el('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([toCSV(telemetry(scenario.value,count))],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='telemetry-'+scenario.value+'-'+count+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
render();
