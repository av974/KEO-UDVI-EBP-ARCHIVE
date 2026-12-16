import {respond,catalog as book,crisisReply,activationStatus,verifyRelease} from './keo.js';
let lw,request;
function stop(){
 if(lw)lw.terminate();
 lw=undefined;generate=undefined;
 if(request)request.reject(Error('Arrêt'));
 request=undefined;
 $('#stop').hidden=true;
 $('#start').textContent='Charger le modèle local';document.querySelectorAll('.shortcuts button[data-q]').forEach(b=>b.hidden=false);
 $('#start').disabled=false;
 loading.textContent='Le mode guidé reste disponible.';
 local=false;mode.textContent='Agent KEO';
}
function sendToWorker(payload){
 return new Promise((resolve,reject)=>{
  request={resolve,reject};
  lw.postMessage(payload)
 })
}
async function setup(){
 lw=new Worker(new URL('./draft-worker.js',import.meta.url),{type:'module'});
 lw.onerror=stop;
 lw.onmessage=({data})=>{
  if(data.type==='progress'){loading.textContent='Téléchargement du modèle · '+data.value+' %';return}
  if(data.type==='error'){stop();return}
  request?.resolve(data.value);request=undefined;
 };
 $('#stop').hidden=false;
 await sendToWorker({type:'init'});
 return (q,_,__,memory)=>sendToWorker({type:'draft',q,memory,follow});
}


const $=s=>document.querySelector(s),box=$('textarea'),thread=$('#thread'),settings=$('#settings'),catalog=$('#catalog'),mode=$('#mode span'),loading=$('#loading');
let memory=[],follow='',local=false,generate,core='',busy=false,items=[];
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const btn=(txt,f)=>{const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=f;return b};
function msg(text,cls){
 let el=document.createElement('article');el.className=cls;el.textContent=text;thread.append(el);el.scrollIntoView({block:'nearest'});return el
}
function render(el,r){
 const b=document.createElement('b');b.textContent=r.engine;
 el.replaceChildren(b,document.createTextNode(r.answer));
 if(r.source){
  const a=document.createElement('a');a.href='https://github.com/av974/keo-udvi-ebp/blob/main/keo-udvi-ebp.md#L'+r.source.line;a.className='ref';a.target='_blank';a.rel='noopener noreferrer';a.textContent=r.source.id+' · '+r.source.title+' · ligne '+r.source.line;el.append(a)
 }
 const others=document.createElement('div');others.className='others';
 for(const i of r.related||[]){const a=btn(i.title,()=>ask('/'+i.id));a.className='pill';others.append(a)}
 if(others.children.length)el.append(others);
 el.scrollIntoView({block:'start'})
}
async function ask(q){
 if(!q||busy)return;
 busy=true;$('#send').disabled=true;$('#new').disabled=true;box.value='';document.body.classList.add('chat');msg(q,'you');
 const safety=crisisReply(q,follow,local);
 const useLocal=!safety&&local&&activationStatus().active&&!/^(\/|KEO:)/i.test(q),el=msg(useLocal?'Génération en cours sur cet appareil…':'Consultation du maître…','bot');
 try{
  let r;
  if(safety){
    r={...safety,engine:'KEO · sur cet appareil'};
  }else if(useLocal){
    const t=clean(q);
    if(/medicament|dose|posologie|diagnosti|depress|prescri/.test(t)){
     r={engine:'Limites de santé',answer:"Je ne peux pas établir de diagnostic ni prescrire de traitement. Adresse-toi à un médecin, ou à un pharmacien pour une question sur un médicament. En cas de danger immédiat, contacte les secours locaux."}
    }else{
     const answer=await generate(q,core,'',memory);
     if(!answer)throw Error('Le modèle local n’a pas produit de texte.');
     r={answer,engine:'Qwen2.5 · sur cet appareil'}
    }
  }else{
    if(/^keo\s*:\s*activer$/i.test(q)){
     const proof=await verifyRelease();
     if(!proof.active&&local)stop();
     renderState();
    }
    r=respond(q,follow);
    if(/^keo:(statut|activer)$/i.test(q))r.answer+='\nMode sélectionné — '+mode.textContent;
  }
  follow=r.follow||'';if(safety||r.activation){memory=[]}else{memory.push({role:'user',content:q},{role:'assistant',content:r.answer});memory=memory.slice(-4)}render(el,r)
 }catch(e){el.textContent=useLocal?'Génération indisponible. Choisis Agent KEO pour continuer en mode guidé.':'La demande n’a pas abouti. Réessaie en mode guidé.';box.value=q}
 finally{busy=false;$('#send').disabled=false;$('#new').disabled=false}
}
$('#composer').onsubmit=e=>{e.preventDefault();ask(box.value.trim())};
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();ask(box.value.trim())}};
document.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{select(false);ask(x.dataset.q)});
$('#new').onclick=()=>{memory=[];follow='';thread.replaceChildren();box.value='';document.body.classList.remove('chat');box.focus()};
$('#free').onclick=$('#mode').onclick=$('#about').onclick=()=>settings.showModal();
document.querySelectorAll('.close').forEach(x=>x.onclick=()=>x.closest('dialog').close());
function select(use){document.querySelectorAll('.shortcuts button[data-q]').forEach(b=>b.hidden=use);local=use;mode.textContent=use?'Rédaction locale':'Agent KEO';settings.close()}
$('#online').onclick=()=>select(false);
$('#stop').onclick=stop;
$('#start').onclick=async()=>{
 if(!activationStatus().active)return renderState();
 if(generate)return select(true);
 $('#start').disabled=true;loading.textContent='Préparation du modèle…';
 try{
 generate=await setup();
 loading.textContent='Modèle prêt. Tu peux revenir au mode en ligne à tout moment.';$('#start').textContent='Utiliser le modèle chargé';
 if(settings.open)select(true)
 }catch(e){loading.textContent='Chargement impossible. Vérifie la mémoire disponible et l’accès à Hugging Face. Le mode guidé reste utilisable.'}
 finally{$('#start').disabled=false}
};
function filter(){
 let list=$('#list');list.replaceChildren();
 for(let x of items.filter(i=>clean(i.id+' '+i.title).includes(clean($('#search').value).replace('/','')))){
  let b=btn(x.title,()=>{catalog.close();ask('/'+x.id)});let id=document.createElement('b');id.textContent=x.id;b.prepend(id);list.append(b)
 }
 if(!list.children.length)list.textContent='Aucune fiche pour cette recherche.'
}
$('#library').onclick=async()=>{catalog.showModal();$('#search').value='';$('#search').focus();try{if(!items.length)items=book;filter()}catch{$('#list').textContent='Bibliothèque indisponible. Réessaie dans un instant.'}};
$('#search').oninput=filter;

function renderState(){
 const check=activationStatus();
 const badge=$('#integrity');
 badge.textContent=check.active?'Maître vérifié · V15.9.0-FINALE':'Vérification indisponible';
 badge.title=check.active?'Voir le contrôle du maître':check.error;
 $('#start').disabled=!check.active;
 $('#library').disabled=!check.active;
}
$('#integrity').onclick=()=>ask('KEO:STATUT');
$('#verify').onclick=()=>{settings.close();ask('KEO:ACTIVER')};
renderState();
