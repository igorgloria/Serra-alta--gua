/* CETESB v2.1.1 — conta privada e sincronização de progresso. SDK fixado em 2.89.0. */
(()=>{
'use strict';
const URL = "https://svnwlqufklwtclqpunxs.supabase.co";
const PUBLIC_KEY = "sb_publishable_hTB5WjHwJrhCIBdfVR4YSQ_1uRg4wtS";
const el = id => document.getElementById(id);
const localRead = k => {try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}};
const validStatus = v => Object.hasOwn(STATUS,v);
const validNote = v => typeof v==='string';
const clean = data => ({
 progress:Object.fromEntries(Object.entries(data?.progress||{}).filter(([k,v])=>leafIds.has(k)&&validStatus(v))),
 notes:Object.fromEntries(Object.entries(data?.notes||{}).filter(([k,v])=>leafIds.has(k)&&validNote(v)))
});
const cleanPending = p => Object.fromEntries(Object.entries(p||{}).filter(([id,v])=>leafIds.has(id)&&v&&typeof v==='object').map(([id,v])=>[id,Object.fromEntries(Object.entries(v).filter(([k,x])=>(k==='status'&&validStatus(x))||(k==='notes'&&validNote(x))))]).filter(([,v])=>Object.keys(v).length));
let client=null, user=null, pending={}, knownRows=new Set(), timer=null, working=null, switching=false, cloudReady=false, epoch=0, cacheOK=true;
const accountKey = id => KEY+':account:'+id;
const countPending=()=>Object.keys(pending).length;
const show=(message,tag='Local',ok=false)=>{
 el('cloud-message').textContent=message;
 el('cloud-state').textContent=tag;
 el('cloud-state').className='status-tag'+(ok?' cloud-ok':'');
};
function setControls(){
 el('cloud-login').hidden=!!user;
 el('cloud-actions').hidden=!user;
 el('cloud-account').textContent=user?.email||'Conta autenticada';
 el('cloud-login-btn').disabled=switching||!client;
 el('cloud-sync').disabled=switching||!!working;
 el('cloud-migrate').disabled=switching||!!working||!cloudReady;
 el('cloud-logout').disabled=switching;
 el('import').disabled=!!user;
}
function writeCache(){
 if(!user)return;
 try{localStorage.setItem(accountKey(user.id),JSON.stringify({progress,notes,pending}));cacheOK=true;}
 catch{cacheOK=false;show('Não foi possível guardar a fila localmente. Mantenha a página aberta e exporte um backup.','Atenção');}
}
function rerender(){captureOpen();render();}
function schedule(){
 clearTimeout(timer);
 if(user&&countPending())timer=setTimeout(()=>sync(false),1200);
}
function record(id,field){
 if(!user||!leafIds.has(id)||!['status','notes'].includes(field))return;
 const value=field==='status'?(progress[id]||'todo'):(notes[id]||'');
 pending[id]={...(pending[id]||{}),[field]:value};
 writeCache();
 if(cacheOK)show('Alterações aguardando envio…','Pendente');
 schedule();
}
window.studyCloud={get active(){return !!user;},record};
async function fetchRows(uid){
 const {data,error}=await client.from('study_progress').select('topic_id,status,notes,updated_at').eq('user_id',uid).limit(1000);
 if(error)throw error;
 return data||[];
}
function applyRows(rows){
 const p={},n={};
 knownRows=new Set();
 for(const row of rows){
  if(!leafIds.has(row.topic_id))continue;
  knownRows.add(row.topic_id);
  if(validStatus(row.status))p[row.topic_id]=row.status;
  if(validNote(row.notes))n[row.topic_id]=row.notes;
 }
 for(const [id,change] of Object.entries(pending)){
  if(Object.hasOwn(change,'status'))p[id]=change.status;
  if(Object.hasOwn(change,'notes'))n[id]=change.notes;
 }
 progress=p;notes=n;
}
async function writePatch(uid,id,change){
 if(change.notes?.length>50000)throw Error('Anotação excede 50.000 caracteres; reduza o texto ou exporte o backup.');
 const filter=q=>q.eq('user_id',uid).eq('topic_id',id);
 let r=await filter(client.from('study_progress').update(change)).select('topic_id');
 if(r.error)throw r.error;
 if(r.data?.length)return;
 r=await client.from('study_progress').insert({user_id:uid,topic_id:id,...change});
 if(r.error?.code==='23505'){
  r=await filter(client.from('study_progress').update(change)).select('topic_id');
  if(r.error||!r.data?.length)throw r.error||Error('Registro não atualizado.');
 }else if(r.error)throw r.error;
}
function clearAcknowledged(id,sent){
 const current=pending[id];if(!current)return;
 for(const [field,value] of Object.entries(sent))if(current[field]===value)delete current[field];
 if(!Object.keys(current).length)delete pending[id];
}
async function sync(pull=true){
 if(!user||!client||switching)return false;
 if(working){await working;if(!user||switching)return false;if(countPending()||pull)return sync(pull);return true;}
 clearTimeout(timer);
 const uid=user.id,gen=epoch;
 const still=()=>user?.id===uid&&epoch===gen;
 const task=(async()=>{
  try{
   show('Sincronizando alterações…','Sincronizando');
   const snapshot=Object.entries(pending).map(([id,v])=>[id,{...v}]);
   for(const [id,change] of snapshot){
    if(!still())return false;
    await writePatch(uid,id,change);
    if(!still())return false;
    clearAcknowledged(id,change);knownRows.add(id);writeCache();
   }
   if(pull||!cloudReady){
    const rows=await fetchRows(uid);
    if(!still())return false;
    applyRows(rows);cloudReady=true;writeCache();rerender();
   }
   if(countPending()){
    show('Há novas alterações aguardando envio.','Pendente');
   }else if(cacheOK){show('Progresso sincronizado com o Supabase.','Sincronizado',true);}
   return true;
  }catch(error){
   if(still())show('Sincronização não concluída. Os dados locais foram mantidos. '+(error.message||'Tente novamente.'),'Atenção');
   return false;
  }
 })();
 working=task;setControls();
 try{return await task}finally{if(working===task){working=null;setControls();if(countPending()&&user&&epoch===gen&&cacheOK&&navigator.onLine){/* novas edições são agendadas pelo input; falhas aguardam clique/reconexão */}}}
}
async function activate(next){
 if(switching||!next||user?.id===next.id)return;
 switching=true;epoch++;clearTimeout(timer);user=next;cloudReady=false;knownRows=new Set();
 const cache=localRead(accountKey(next.id));const values=clean(cache);
 progress=values.progress;notes=values.notes;pending=cleanPending(cache.pending);
 for(const [id,v] of Object.entries(pending)){if(Object.hasOwn(v,'status'))progress[id]=v.status;if(Object.hasOwn(v,'notes'))notes[id]=v.notes;}
 setControls();rerender();show('Carregando a conta…','Conectando');
 switching=false;setControls();await sync(true);
}
function guest(){
 epoch++;clearTimeout(timer);user=null;pending={};knownRows=new Set();cloudReady=false;
 const local=clean(localRead(KEY));progress=local.progress;notes=local.notes;
 setControls();rerender();show('Modo local: os registros deste navegador não são enviados até você entrar e importar.','Local');
}
async function migrate(){
 if(!user||!cloudReady||working||switching)return;
 const original=clean(localRead(KEY));
 const ids=[...new Set([...Object.keys(original.progress),...Object.keys(original.notes)])].filter(id=>(original.progress[id]&&original.progress[id]!=='todo')||(original.notes[id]||'').length);
 if(!ids.length){toast('Não há progresso local para importar.');return;}
 if(!confirm('Importar '+ids.length+' tópicos locais para esta conta? Registros que já existem na nuvem NÃO serão sobrescritos. O original local será mantido.'))return;
 if(!await sync(true))return;
 if(!user)return;
 const uid=user.id,gen=epoch;
 const missing=ids.filter(id=>!knownRows.has(id));
 if(!missing.length){toast('Todos esses tópicos já possuem registro online. Nada foi sobrescrito.');return;}
 const items=missing.map(id=>({user_id:uid,topic_id:id,status:original.progress[id]||'todo',notes:original.notes[id]||''}));
 if(items.some(x=>x.notes.length>50000)){toast('Uma anotação ultrapassa 50.000 caracteres. Exporte e ajuste o backup local.');return;}
 switching=true;setControls();show('Importando registros locais…','Importando');
 try{
  const {error}=await client.from('study_progress').upsert(items,{onConflict:'user_id,topic_id',ignoreDuplicates:true});
  if(error)throw error;
  if(user?.id!==uid||epoch!==gen)return;
  toast('Importação enviada. Registros online existentes foram preservados.');
 }catch(e){show('Importação não concluída: '+(e.message||'tente novamente.'),'Atenção');}
 finally{switching=false;setControls();}
 if(user?.id===uid&&epoch===gen)await sync(true);
}
el('cloud-login').addEventListener('submit',async event=>{
 event.preventDefault();if(!client||switching)return;
 switching=true;setControls();show('Autenticando…','Conectando');
 try{
  const {data,error}=await client.auth.signInWithPassword({email:el('cloud-email').value.trim(),password:el('cloud-password').value});
  el('cloud-password').value='';
  if(error)throw error;
  switching=false;
  await activate(data.user);
 }catch(error){show('Não foi possível entrar. Confira e-mail, senha e se a conta foi criada no Supabase.','Atenção');}
 finally{el('cloud-password').value='';switching=false;setControls();}
});
el('cloud-sync').addEventListener('click',()=>sync(true));
el('cloud-migrate').addEventListener('click',migrate);
el('cloud-logout').addEventListener('click',async()=>{
 if(!user||switching)return;
 if(countPending()||working){const ok=await sync(false);if(!ok||countPending()){if(!confirm('Há alterações pendentes. Sair mesmo assim? Elas permanecerão no cache desta conta neste navegador; exporte antes se necessário.'))return;}}
 const uid=user.id;
 switching=true;setControls();clearTimeout(timer);
 try{
  const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;
  if(!countPending()){try{localStorage.removeItem(accountKey(uid));}catch{}}
  guest();
 }catch(e){show('Não foi possível sair: '+(e.message||'tente novamente.'),'Atenção');}
 finally{switching=false;setControls();}
});
window.addEventListener('online',()=>{if(user)sync(true)});
window.addEventListener('focus',()=>{if(user&&!working&&!switching&&!document.activeElement?.matches('textarea,input,select'))sync(true)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&user&&countPending())sync(false);});
async function init(){
 if(!window.supabase?.createClient){show('Biblioteca de conexão indisponível. O modo local continua funcionando.','Local');setControls();return;}
 client=window.supabase.createClient(URL,PUBLIC_KEY,{auth:{storageKey:'cetesb-serraalta-auth-v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 switching=true;setControls();
 try{
  const {data,error}=await client.auth.getSession();
  if(error)throw error;
  switching=false;
  if(data.session?.user)await activate(data.session.user);else guest();
 }catch(e){switching=false;guest();show('Não foi possível restaurar a sessão. Entre novamente.','Local');}
 finally{switching=false;setControls();}
 client.auth.onAuthStateChange((event,session)=>{
  if(event==='SIGNED_OUT')setTimeout(()=>{if(user&&!switching)guest();},0);
  if(event==='SIGNED_IN'&&session?.user)setTimeout(()=>{if(!switching&&user?.id!==session.user.id)activate(session.user);},0);
 });
}
init();
})();
