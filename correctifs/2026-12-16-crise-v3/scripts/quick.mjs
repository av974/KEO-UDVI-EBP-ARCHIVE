import fs from 'node:fs';
const [,,dir,...qs]=process.argv;
const {crisisReply}=await import(new URL('crisis.js','file://'+dir+'/').href);
for(const q of qs){const r=crisisReply(q,'');console.log(JSON.stringify(q).slice(0,90),'=>',r?(r.urgent?'ALERTE':(r.doubt?'DOUTE':'autre')):'null','|',r?r.answer.slice(0,70).replace(/\n/g,' '):'');}
