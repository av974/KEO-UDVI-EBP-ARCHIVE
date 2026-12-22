import fs from 'node:fs';
const [,, keoUrl, crisisUrl, casesPath, outPath] = process.argv;
const keo = await import(keoUrl);
const crisis = crisisUrl === '-' ? null : await import(crisisUrl);
const cases = JSON.parse(fs.readFileSync(casesPath, 'utf8'));
const out = cases.map(conv => { let follow = ''; return conv.map(q => {
  let r;
  if (crisis) { const s = crisis.crisisReply(q, follow, false); r = s ? { ...s } : keo.respond(q, follow); }
  else r = keo.respond(q, follow);
  follow = r.follow || '';
  const gate = !!(crisis ? crisis.crisisReply(q, '', true) : keo.crisisReply(q, '', true));
  return { q, a: r.answer || '', urgent: !!r.urgent, doubt: !!r.doubt, follow, gate };
}); });
fs.writeFileSync(outPath, JSON.stringify(out));
