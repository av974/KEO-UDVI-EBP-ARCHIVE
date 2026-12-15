import {crisisReply} from './crisis.js';
// Moteur optionnel. Les messages sont traités en mémoire sur cet appareil.
export async function loadModel(lib,report,source='onnx-community/Qwen2.5-0.5B-Instruct',local=false){
  if(!local) {
    lib.env.allowLocalModels=false;
    lib.env.backends.onnx.wasm.numThreads=1;
    lib.env.backends.onnx.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/dist/';
  }
  let pipe=await lib.pipeline('text-generation',source,{dtype:'q4',device:local?'cpu':'wasm',session_options:local?{intraOpNumThreads:2,interOpNumThreads:1}:{},progress_callback:e=>{
    if(e.status==='progress'&&e.file?.endsWith('.onnx'))report(Math.floor(e.progress));
  }});
  return async function generate(q,core,context='',memory=[],follow=''){
    // Also screen callers that bypass the chat UI. Never send these inputs to Qwen.
    const safety=crisisReply(q,follow,true);
    if(safety)return safety.answer;
    let messages=[{role:'system',content:core+'\nTu es un assistant de rédaction en français. Conserve les faits fournis sans les changer. Réponds en trois phrases courtes au maximum. N’ajoute ni jour, ni heure, ni autre activité. Quand une information manque, écris [à préciser]. '+(context?'Extrait utile du maître KEO : '+context.slice(0,900):'')},...memory.slice(-4).map(x=>({role:x.role,content:x.content.slice(0,450)})),{role:'user',content:q}];
    const result=await pipe(messages,{do_sample:false,max_new_tokens:120,return_full_text:false,repetition_penalty:1.04});
    const out=result[0].generated_text;
    const draft=(typeof out==='string'?out:out.at(-1).content).trim();
    if(!draft)throw Error('Aucun résultat');
    const figures=t=>t.replace(/(\d)\s*h\s*(?=\d)/gi,'$1:').match(/\d+(?:[:.,]\d+)?/g)||[];
    const known=new Set(figures(q));
    const other=figures(draft).filter(n=>!known.has(n));
    const days=/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi;
    const unexpected=(draft.match(days)||[]).some(day=>!q.toLowerCase().includes(day.toLowerCase()));
    if(other.length||unexpected)return 'Le brouillon proposait un nombre ou un jour absent de ta demande. Je l’ai écarté. Précise les faits à reprendre ou utilise le mode Agent KEO pour un modèle de courrier.';
    if(!/[.!?…»]$/.test(draft)&&draft.match(/[.!?]\s/))return draft.slice(0,Math.max(...[...draft.matchAll(/[.!?]\s/g)].map(m=>m.index))+1);
    return draft;
  }
}
