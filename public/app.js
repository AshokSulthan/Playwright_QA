let release, busy=false;
const el=id=>document.getElementById(id);
async function request(path,method='GET',body){const res=await fetch(path,{method,...(body===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Request failed');return data;}
function render(){
  if(!release)return;
  el('board').hidden=false;el('release').textContent=release.name;el('gate').textContent=release.gate.status;el('gate').classList.toggle('ready',!release.gate.blockers.length);
  el('blockers').textContent=release.gate.blockers.length?'Outstanding: '+release.gate.blockers.join(', '):'All simulated checks passed; human review still required.';
  el('go').disabled=busy||release.gate.blockers.length>0;el('no-go').disabled=busy;el('refresh-release').disabled=busy;
  el('decision').textContent=release.decision?`${release.decision.decision} — ${release.decision.reviewer}`:'No human decision recorded';
  // Create stable controls once, preserving keyboard focus across updates.
  for(const [name,status] of Object.entries(release.checks)){
    let select=el('check-'+name);
    if(!select){const row=document.createElement('div');row.className='check-row';const label=document.createElement('label');label.htmlFor='check-'+name;label.textContent=name;select=document.createElement('select');select.id=label.htmlFor;
      for(const value of ['pending','pass','fail']){const option=document.createElement('option');option.value=value;option.textContent=value;select.append(option);}
      select.addEventListener('change',()=>{const status=select.value;mutate(()=>request(`/api/releases/${release.id}/checks/${name}`,'PATCH',{status,revision:release.revision}));});row.append(label,select);el('checks').append(row);
    }
    select.value=status;select.disabled=busy;
  }
  el('history').replaceChildren();for(const entry of release.history){const li=document.createElement('li');li.textContent=entry.type==='check'?`#${entry.revision} ${entry.name}: ${entry.previous} → ${entry.status}${entry.invalidated?' (prior decision invalidated)':''}`:`#${entry.revision} ${entry.decision} — ${entry.reviewer}`;el('history').append(li);}
}
async function mutate(action){if(busy)return;busy=true;el('create').querySelector('button').disabled=true;render();try{release=await action();el('error').textContent='';}catch(e){el('error').textContent=e.message;}finally{busy=false;el('create').querySelector('button').disabled=false;render();}}
el('create').addEventListener('submit',e=>{e.preventDefault();mutate(async()=>{const result=await request('/api/releases','POST',{name:el('name').value});el('reviewer').value='';return result;});});
el('approval').addEventListener('submit',e=>{e.preventDefault();if(!e.submitter)return;mutate(()=>request(`/api/releases/${release.id}/decision`,'POST',{reviewer:el('reviewer').value,decision:e.submitter.value,revision:release.revision}));});
el('refresh-release').addEventListener('click',()=>mutate(()=>request(`/api/releases/${release.id}`)));
async function evidence(){el('refresh-evidence').disabled=true;try{const {evidence:r}=await request('/api/evidence');el('metrics').replaceChildren();el('metrics').hidden=!r;el('evidence-status').textContent=r?`Test evidence: ${r.status}`:'No local automated evidence yet. Run npm run test:e2e.';el('evidence-meta').textContent=r?`${r.generatedAt} · ${r.scope} run · ${r.commit||'commit not recorded'}`:'';if(r)for(const [label,value] of [['Total',r.total],['Passed',r.passed],['Failed',r.failed],['Flaky',r.flaky],['Skipped',r.skipped]]){const d=document.createElement('div');d.className='metric';const s=document.createElement('span');s.textContent=label;const n=document.createElement('strong');n.textContent=value;d.append(s,n);el('metrics').append(d);}}catch{el('metrics').hidden=true;el('evidence-meta').textContent='';el('evidence-status').textContent='Unable to load test evidence.';}finally{el('refresh-evidence').disabled=false;}}
el('refresh-evidence').addEventListener('click',evidence);evidence();
