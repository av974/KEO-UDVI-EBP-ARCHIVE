const [,,file]=process.argv;
const m=await import('file://'+file);
const st=m.activationStatus?m.activationStatus():null;
console.log('exports:',Object.keys(m).sort().join(','));
console.log('activation:',JSON.stringify(st).slice(0,160));
for(const q of ['bonjour','Aide-moi à préparer un entretien d’embauche','xyzzy','How do I write a cover letter?']){
  const r=m.respond(q,''); console.log(JSON.stringify(q),'=>',(r.answer||'').slice(-140).replace(/\n/g,' / '));
}
const bad=[]; for(const q of ['qsdfgh','blorp']){const r=m.respond(q,''); if(/Essaie un thème/.test(r.answer))bad.push(q);} console.log('Essaie un thème:',bad.length);
