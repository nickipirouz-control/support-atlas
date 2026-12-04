import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {ROOT,triage,propose,approve,knowledge,check,parseNote} from '../scripts/atlas.mjs';
import {assertExportAccess} from '../software/reportdesk/src/permissions.mjs';
import {sumRevenue} from '../software/reportdesk/src/revenue.mjs';
import {exportCsv} from '../software/reportdesk/src/csv.mjs';

async function fixture(t) {
  const temp=await fs.mkdtemp(path.join(os.tmpdir(),'support-atlas-test-'));
  for (const dir of ['software','vault','fixtures','config']) await fs.cp(path.join(ROOT,dir),path.join(temp,dir),{recursive:true});
  t.after(async()=>{
    const parent=path.resolve(os.tmpdir());
    const target=path.resolve(temp);
    assert.ok(path.dirname(target)===parent && path.basename(target).startsWith('support-atlas-test-'));
    await fs.rm(target,{recursive:true,force:true});
  });
  return temp;
}
const example=async()=>JSON.parse(await fs.readFile(path.join(ROOT,'examples/resolution.example.json'),'utf8'));

test('Exportberechtigung bleibt auf Rolle und Arbeitsbereich begrenzt',()=>{
  assert.throws(()=>assertExportAccess({role:'viewer',workspaceId:'a'},'a'));
  assert.throws(()=>assertExportAccess({role:'analyst',workspaceId:'a'},'b'));
  assert.doesNotThrow(()=>assertExportAccess({role:'analyst',workspaceId:'a'},'a'));
});
test('Umsatz zählt nur gebuchte Rechnungen im gewählten Monat und in der gewählten Währung',()=>{
  const invoice={status:'posted',postedMonth:'2026-12',currency:'EUR',netAmountCents:10000};
  assert.equal(sumRevenue([invoice],{month:'2026-12'}),10000);
  assert.equal(sumRevenue([{...invoice,status:'created'}],{month:'2026-12'}),0);
  assert.equal(sumRevenue([{...invoice,currency:'USD'}],{month:'2026-12'}),0);
  assert.equal(sumRevenue([invoice],{month:'2026-11'}),0);
});
test('CSV unterstützt Umlaute, Anführungszeichen und lokales Trennzeichen',()=>{
  assert.equal(exportCsv([['Köln','a"b']]),'\uFEFF"Köln";"a""b"');
  assert.equal(exportCsv([['x','y']],'en-US'),'\uFEFF"x","y"');
});
test('Fallvorbereitung liefert passende Quelle mit echten Codezeilen und ruft kein Modell auf',async t=>{
  const root=await fixture(t);
  const bundle=await triage('TKT-1001',root);
  assert.equal(bundle.articles[0].id,'KB-101');
  assert.ok(bundle.code.some(c=>c.file.endsWith('permissions.mjs') && c.lines.includes('1:')));
  assert.equal(bundle.modelCalled,false);
  await assert.rejects(triage('../../outside',root),/Ungültige ID/);
});
test('Ein bloßer Wissensvorschlag erscheint nicht in der freigegebenen Suche',async t=>{
  const root=await fixture(t);
  await propose(await example(),root);
  assert.ok(!(await triage('TKT-1005',root)).articles.some(n=>n.id==='LESSON-104'));
});
test('Eine fachlich nicht abgedeckte Frage bekommt keinen Artikel durch einzelne allgemeine Worttreffer',async t=>{
  const root=await fixture(t);
  assert.deepEqual((await triage('TKT-1005',root)).articles,[]);
  assert.deepEqual((await triage('TKT-1006',root)).articles,[]);
});
test('Freigabe erfordert eine ausdrückliche Prüfbestätigung und einen Reviewernamen',async t=>{
  const root=await fixture(t);
  await propose(await example(),root);
  await assert.rejects(approve('LESSON-104',{reviewer:'Demo'},root),/Prüfung/);
  await assert.rejects(approve('LESSON-104',{confirmReviewed:true},root),/Prüfung/);
});
test('Eine geprüfte Ergänzung wird bei einem späteren ähnlichen Ticket wiedergefunden',async t=>{
  const root=await fixture(t);
  assert.ok(!(await triage('TKT-1005',root)).articles.some(n=>n.id==='LESSON-104'));
  await propose(await example(),root);
  await approve('LESSON-104',{reviewer:'Automatischer Test, keine echte menschliche Prüfung',confirmReviewed:true},root);
  assert.equal((await triage('TKT-1005',root)).articles[0].id,'LESSON-104');
  await assert.rejects(approve('LESSON-104',{reviewer:'Test',confirmReviewed:true},root),/bereits freigegeben/);
});
test('Geänderter Code verhindert die Freigabe und entfernt veraltete Ergänzungen aus der Suche',async t=>{
  const root=await fixture(t);
  await propose(await example(),root);
  const file=path.join(root,'software/reportdesk/src/revenue.mjs');
  await fs.appendFile(file,'\n// Changed version\n');
  await assert.rejects(approve('LESSON-104',{reviewer:'Test',confirmReviewed:true},root),/veraltet/);
});
test('Bereits freigegebenes Wissen wird bei Codeänderung erneut als veraltet markiert',async t=>{
  const root=await fixture(t);
  await propose(await example(),root);
  await approve('LESSON-104',{reviewer:'Test',confirmReviewed:true},root);
  await fs.appendFile(path.join(root,'software/reportdesk/src/revenue.mjs'),'\n// New version\n');
  const result=await knowledge(root);
  assert.ok(!result.approved.some(n=>n.id==='LESSON-104'));
  assert.ok(result.stale.some(n=>n.id==='LESSON-104'));
});
test('Ein fremder Pfad oder erfundenes Codezitat wird nicht als Beleg akzeptiert',async t=>{
  const root=await fixture(t);
  const input=await example();
  await assert.rejects(propose({...input,evidence:[{file:'../outside.mjs',quote:input.evidence[0].quote}]},root),/außerhalb/);
  await assert.rejects(propose({...input,evidence:[{file:input.evidence[0].file,quote:'madeUpRuleThatDoesNotExist'}]},root),/nicht gefunden/);
  await assert.rejects(propose({...input,ticketId:'TKT-1001'},root),/gelöster/);
});
test('Obsidian-Vault enthält auflösbare Verbindungen zwischen Wissen, Komponenten und Fällen',async t=>{
  const root=await fixture(t);
  const result=await check(root);
  assert.equal(result.noteCount,43);
  assert.deepEqual(result.brokenLinks,[]);
  assert.ok((await fs.readFile(path.join(result.vaultPath,'START.md'),'utf8')).includes('[[ReportDesk]]'));
  assert.ok((await fs.readFile(path.join(result.vaultPath,'Quellcode.md'),'utf8')).includes('[Umsatzberechnung](obsidian://open?path='));
});
test('Obsidian startet mit Befehlspalette und behält später angepasste Plugin-Einstellungen',async t=>{
  const root=await fixture(t);
  const result=await check(root);
  const file=path.join(result.vaultPath,'.obsidian/core-plugins.json');
  assert.ok(JSON.parse(await fs.readFile(file,'utf8')).includes('command-palette'));
  await fs.writeFile(file,JSON.stringify(['graph','bookmarks']));
  await check(root);
  assert.deepEqual(JSON.parse(await fs.readFile(file,'utf8')),['graph','bookmarks']);
});
test('Canvas hat einen Produktkern, zwölf Grundlagen im Kreis und einen Supportzweig',async t=>{
  const root=await fixture(t);
  const result=await check(root);
  const canvas=JSON.parse(await fs.readFile(path.join(result.vaultPath,'Wissenslandkarte.canvas'),'utf8'));
  const ids=new Set(canvas.nodes.map(n=>n.id));
  assert.equal(ids.size,43);
  assert.equal(canvas.nodes.filter(n=>n.id.startsWith('DOC-')).length,12);
  assert.ok(canvas.edges.some(e=>e.fromNode==='HUB-PRODUCT'&&e.toNode==='HUB-SUPPORT'));
  assert.ok(canvas.edges.every(e=>ids.has(e.fromNode)&&ids.has(e.toNode)));
  for (const node of canvas.nodes) await fs.access(path.join(result.vaultPath,node.file));
  const docs=canvas.nodes.filter(n=>n.id.startsWith('DOC-'));
  for(const node of docs) {
    const x=(node.x+node.width/2)/880, y=(node.y+node.height/2)/880;
    assert.ok(Math.abs(x*x+y*y-1)<0.004);
  }
});
test('Vault-Neuaufbau behält eigene Notizen und benennt die erzeugten Dateien ohne tote Links um',async t=>{
  const root=await fixture(t);
  const result=await check(root);
  const own=path.join(result.vaultPath,'Meine Notiz.md');
  await fs.writeFile(own,'Eigener Inhalt');
  await check(root);
  assert.equal(await fs.readFile(own,'utf8'),'Eigener Inhalt');
  assert.equal((await fs.readdir(result.vaultPath)).filter(n=>n==='KB-101.md').length,0);
});
test('Feste Punktkarte führt alle Dokumente zusammen und verlinkt nur vorhandene lokale Notizen',async t=>{
  const root=await fixture(t);
  const result=await check(root);
  const svg=await fs.readFile(path.join(result.vaultPath,'Wissensgehirn.svg'),'utf8');
  const ids=[...svg.matchAll(/data-note-id="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(ids).size,43);
  assert.equal((svg.match(/<line /g)||[]).length,42);
  assert.equal((svg.match(/<script|<foreignObject|<image\b/g)||[]).length,0);
  const links=[...svg.matchAll(/href="obsidian:\/\/open\?path=([^"]+)"/g)];
  assert.equal(links.length,43);
  for(const [,encoded] of links) {
    const target=decodeURIComponent(encoded);
    assert.equal(path.resolve(path.dirname(target)),path.resolve(result.vaultPath));
    await fs.access(target);
  }
  const hub=await fs.readFile(path.join(result.vaultPath,'ReportDesk.md'),'utf8');
  assert.ok(hub.includes('[Berechtigungen](obsidian://open?path=')&&hub.includes('[Umsatzberechnung](obsidian://open?path=')&&hub.includes('[CSV-Export](obsidian://open?path='));
});
test('Nativer Graph ist ein einziger Stern mit Supportzweig ohne fachliche Querlinien',async t=>{
  const root=await fixture(t);
  const {vaultPath}=await check(root);
  const files=JSON.parse(await fs.readFile(path.join(vaultPath,'.atlas-generated.json'),'utf8'));
  const notes=await Promise.all(files.map(async file=>({file,note:parseNote(await fs.readFile(path.join(vaultPath,file),'utf8'))})));
  const byName=new Map(notes.map(({file,note})=>[file.slice(0,-3),note.id]));
  const adjacency=new Map(notes.map(({note})=>[note.id,new Set()]));
  const edges=new Set();
  for(const {note} of notes) {
    for(const [,name] of note.body.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
      const target=byName.get(name);
      assert.ok(target,`Unbekannter Graph-Knoten: ${name}`);
      adjacency.get(note.id).add(target);
      adjacency.get(target).add(note.id);
      edges.add([note.id,target].sort().join('|'));
    }
    for(const [,encoded] of note.body.matchAll(/\]\(obsidian:\/\/open\?path=([^\)]+)\)/g)) {
      const target=decodeURIComponent(encoded);
      assert.equal(path.resolve(path.dirname(target)),path.resolve(vaultPath));
      await fs.access(target);
    }
  }
  assert.equal(edges.size,42);
  assert.equal(adjacency.get('HUB-PRODUCT').size,18);
  assert.equal(adjacency.get('HUB-SUPPORT').size,4);
  assert.deepEqual([...adjacency.get('CFG-ANSWER')],['HUB-OPTIMIZER']);
  assert.deepEqual([...adjacency.get('HUB-OPTIMIZER')].sort(),['CFG-ANSWER','HUB-DOCS']);
  for(const {note} of notes.filter(({note})=>/^(DOC-|COMP-)/.test(note.id))) assert.deepEqual([...adjacency.get(note.id)],['HUB-PRODUCT']);
  for(const id of ['KB-101','KB-102','KB-103']) assert.deepEqual([...adjacency.get(id)],['HUB-ARTICLES']);
  for(const {note} of notes.filter(({note})=>note.id.startsWith('TKT-'))) assert.deepEqual([...adjacency.get(note.id)],['HUB-TICKETS']);
  const seen=new Set(), pending=['HUB-PRODUCT'];
  while(pending.length) {
    const id=pending.pop();
    if(seen.has(id)) continue;
    seen.add(id); pending.push(...adjacency.get(id));
  }
  assert.equal(seen.size,43);
  const codeNote=notes.find(({note})=>note.id==='COMP-REVENUE').note;
  assert.ok(codeNote.related_ids.includes('KB-103'));
  assert.ok((await fs.readFile(path.join(root,'vault/components/COMP-REVENUE.md'),'utf8')).includes('[[KB-103]]'));
});
test('Antwortkonfiguration gelangt in das Ticketpaket, zählt aber nicht als freigegebene Produktlösung',async t=>{
  const root=await fixture(t);
  const bundle=await triage('TKT-1001',root);
  assert.equal(bundle.answerPolicy.product,'ReportDesk');
  assert.deepEqual(bundle.answerPolicy.scope,{companyEnvironmentFirst:true,allowExplicitGeneralQuestions:true});
  assert.equal(bundle.answerPolicy.response.targetWords,100);
  assert.equal(bundle.answerPolicy.note,'vault/configuration/CFG-ANSWER.md');
  assert.ok(!bundle.articles.some(note=>note.id==='CFG-ANSWER'));
  assert.ok(!(await knowledge(root)).approved.some(note=>note.id==='CFG-ANSWER'));
  assert.equal(bundle.modelCalled,false);
});
test('Quellenlimits begrenzen das Paket und weisen weitere relevante Quellen zum gezielten Nachladen aus',async t=>{
  const root=await fixture(t);
  const policyFile=path.join(root,'config/answer-policy.json');
  const policy=JSON.parse(await fs.readFile(policyFile,'utf8'));
  policy.retrieval={maxArticles:1,maxCodeFiles:1,maxSourceCharacters:12000};
  await fs.writeFile(policyFile,JSON.stringify(policy));
  const ticketFile=path.join(root,'fixtures/tickets.json');
  const fixtures=JSON.parse(await fs.readFile(ticketFile,'utf8'));
  fixtures.push({id:'TKT-1999',subject:'CSV Export Excel Währungen Rollen Berichte',message:'CSV Export Excel Umlaute Währungen EUR USD Umsatz Rolle Arbeitsbereich Berechtigungen',status:'open',links:[]});
  await fs.writeFile(ticketFile,JSON.stringify(fixtures));
  const bundle=await triage('TKT-1999',root);
  assert.equal(bundle.articles.length,1);
  assert.equal(bundle.code.length,1);
  assert.ok(bundle.deferredSources.some(source=>source.reason==='article-limit'));
  assert.ok(bundle.deferredSources.some(source=>source.reason==='code-file-limit'));
  for(const source of bundle.deferredSources) await fs.access(path.join(root,source.file));
  const md=await fs.readFile(bundle.bundlePath,'utf8');
  assert.ok(md.includes('Zurückgestellte Quellen')&&md.includes('keine Wissenslücke'));
});
test('Zeichenbudget schneidet keine Belege ab und verwechselt ausgelassene Artikel nicht mit fehlendem Wissen',async t=>{
  const root=await fixture(t);
  const policyFile=path.join(root,'config/answer-policy.json');
  const policy=JSON.parse(await fs.readFile(policyFile,'utf8'));
  policy.retrieval.maxSourceCharacters=256;
  await fs.writeFile(policyFile,JSON.stringify(policy));
  const bundle=await triage('TKT-1001',root);
  assert.equal(bundle.articles.length,0);
  assert.ok(bundle.deferredSources.some(source=>source.kind==='article'&&source.reason==='source-character-budget'));
  const actual=bundle.articles.reduce((sum,note)=>sum+note.body.length,0)+bundle.code.reduce((sum,code)=>sum+code.lines.length,0);
  assert.ok(actual<=256);
  assert.equal(bundle.sourceSelection.sourceCharacters,actual);
  assert.ok((await fs.readFile(bundle.bundlePath,'utf8')).includes('Zurückgestellte Artikel prüfen'));
});
test('Ungültige Quellenbudgets werden zurückgewiesen, bevor ein Paket geschrieben wird',async t=>{
  const root=await fixture(t);
  const policyFile=path.join(root,'config/answer-policy.json');
  const policy=JSON.parse(await fs.readFile(policyFile,'utf8'));
  policy.retrieval.maxSourceCharacters=-1;
  await fs.writeFile(policyFile,JSON.stringify(policy));
  await assert.rejects(triage('TKT-1001',root),/Ungültige Antwortkonfiguration/);
  await assert.rejects(fs.access(path.join(root,'runtime/bundles/TKT-1001.md')));
});

