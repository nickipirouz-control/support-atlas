import {readFile,readdir,writeFile,mkdir,rename} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {problem} from '../src/report-service.mjs';

export async function customerSeeds(root) {
  const folder=path.join(root,'vault/customer-knowledge');
  let names;try {names=await readdir(folder);} catch(error) {if(error.code==='ENOENT') return [];throw error;}
  return Promise.all(names.filter(name=>name.endsWith('.md')).sort().map(async name=>{
    const raw=await readFile(path.join(folder,name),'utf8'),match=raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);if(!match) throw new Error('Artikel-Metadaten fehlen.');
    const meta={};for(const line of match[1].split(/\r?\n/).filter(Boolean)){const separator=line.indexOf(':');meta[line.slice(0,separator)]=JSON.parse(line.slice(separator+1).trim());}
    return {...meta,state:meta.status,version:String(meta.revision)+'.0',content:match[2],revision_id:meta.id+'@'+meta.revision+'.0',updated_at:'2026-12-01T09:00:00Z',reviewed_at:'2026-12-01',owner:'ReportDesk Knowledge Team',file:'vault/customer-knowledge/'+name};
  }));
}
export const customerArticle=article=>({id:article.id,title:article.title,version:article.version,content:article.content,scope:article.scope,updated_at:article.updated_at,owner:article.owner,search_description:article.search_description,state:article.state,audience:article.audience});
export class CustomerKnowledge {
  constructor(seed,{directory=null}={}) {this.seed=structuredClone(seed);this.directory=directory;this.queue=Promise.resolve();this.data={articles:structuredClone(seed),gaps:[],usage:{},audit:[]};this.ready=this.load();}
  async load() {if(!this.directory) return;await mkdir(this.directory,{recursive:true});try{const data=JSON.parse(await readFile(path.join(this.directory,'knowledge.json'),'utf8'));if(!Array.isArray(data.articles)||!Array.isArray(data.gaps)||!data.usage||!Array.isArray(data.audit)) throw new Error('Wissensablage ungültig.');this.data=data;}catch(error){if(error.code!=='ENOENT') throw error;}}
  approved() {return structuredClone(this.data.articles.filter(article=>article.state==='approved'&&article.audience==='customer'));}
  overview() {return structuredClone(this.data);}
  mutate(fn) {const operation=this.queue.then(async()=>{await this.ready;const next=structuredClone(this.data);const result=fn(next);if(this.directory){const target=path.join(this.directory,'knowledge.json');await writeFile(target+'.tmp',JSON.stringify(next,null,2)+'\n');await rename(target+'.tmp',target);}this.data=next;return structuredClone(result);});this.queue=operation.catch(()=>{});return operation;}
  gap(question) {return this.mutate(data=>{const safe=String(question).replace(/INV-\d+/gi,'[Rechnung]').replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,'[E-Mail]').slice(0,1000).trim(),key=createHash('sha256').update(safe.toLowerCase()).digest('hex');let gap=data.gaps.find(item=>item.key===key&&item.state==='open');if(gap){gap.count++;gap.last_seen=new Date().toISOString();}else{gap={id:'GAP-'+(1001+data.gaps.length),key,question:safe,count:1,state:'open',created_at:new Date().toISOString(),last_seen:new Date().toISOString()};data.gaps.push(gap);}return gap;});}
  feedback(sources,helpful) {return this.mutate(data=>{for(const source of sources){const key=source.id+'@'+source.version;data.usage[key]??={retrievals:0,helpful:0,unhelpful:0};data.usage[key][helpful===null?'retrievals':helpful?'helpful':'unhelpful']++;}return true;});}
  draft(input,actor) {return this.mutate(data=>{
    if(typeof input.title!=='string'||input.title.trim().length<5||input.title.length>180||typeof input.content!=='string'||input.content.length<30||input.content.length>20000) throw problem('Bitte geben Sie einen Titel und einen vollständigen Artikelinhalt ein.');
    if(input.gapId&&!data.gaps.some(gap=>gap.id===input.gapId)) throw problem('Wissenslücke nicht gefunden.',404);
    let id,version,base=null;
    if(input.baseId){const revisions=data.articles.filter(article=>article.id===input.baseId);if(!revisions.length) throw problem('Ausgangsartikel nicht gefunden.',404);if(revisions.some(article=>['draft','in_review'].includes(article.state))) throw problem('Es gibt bereits einen offenen Entwurf für diesen Artikel.',409);base=revisions.at(-1);id=base.id;version=(Math.max(...revisions.map(article=>Number(article.version)))+.1).toFixed(1);}
    else {id='RD-KB-'+String(Math.max(208,...data.articles.map(article=>Number(article.id.split('-').at(-1))||0))+1);version='1.0';}
    const at=new Date().toISOString(),draft={id,version,revision_id:id+'@'+version,title:input.title.trim(),content:input.content,search_description:String(input.search_description??base?.search_description??'').slice(0,1000),scope:base?.scope??'general-help',owner:'ReportDesk Knowledge Team',audience:'customer',state:'draft',source_gap_id:input.gapId??null,created_by:actor,updated_at:at};
    data.articles.push(draft);data.audit.push({at,actor,action:'draft-created',revision_id:draft.revision_id});return draft;
  });}
  edit(revisionId,input,actor) {return this.mutate(data=>{const article=data.articles.find(item=>item.revision_id===revisionId);if(!article) throw problem('Artikel nicht gefunden.',404);if(article.state!=='draft') throw problem('Nur Entwürfe können bearbeitet werden.',409);if(input.expectedUpdatedAt!==article.updated_at) throw problem('Der Entwurf wurde inzwischen geändert. Bitte neu laden.',409);if(typeof input.title!=='string'||input.title.trim().length<5||input.title.length>180||typeof input.content!=='string'||input.content.length<30||input.content.length>20000) throw problem('Titel oder Inhalt ungültig.');Object.assign(article,{title:input.title.trim(),content:input.content,search_description:String(input.search_description??article.search_description).slice(0,1000),updated_at:new Date(Math.max(Date.now(),Date.parse(article.updated_at)+1)).toISOString()});data.audit.push({at:article.updated_at,actor,action:'edited',revision_id:revisionId});return article;});}
  transition(id,action,reviewNote,actor) {return this.mutate(data=>{
    const article=data.articles.find(item=>item.revision_id===id);if(!article) throw problem('Artikel nicht gefunden.',404);
    const expected={review:'draft',approve:'in_review',revise:'in_review',archive:'approved'}[action];if(!expected||article.state!==expected) throw problem('Dieser Statuswechsel ist nicht möglich.',409);
    if(['review','approve'].includes(action)&&(!['Problem','Gültigkeitsbereich','Bearbeitungsweg','Ausnahmen'].every(heading=>new RegExp('^## '+heading,'m').test(article.content))||article.content.length<200)) throw problem('Für die Prüfung werden Problem, Gültigkeitsbereich, Bearbeitungsweg und Ausnahmen benötigt.');
    if(action==='approve'&&(typeof reviewNote!=='string'||reviewNote.trim().length<10)) throw problem('Bitte dokumentieren Sie die fachliche Prüfung mit mindestens 10 Zeichen.');
    const at=new Date().toISOString();
    if(action==='approve'){for(const old of data.articles.filter(item=>item.id===article.id&&item.state==='approved')) old.state='superseded';article.state='approved';article.reviewed_at=at;article.reviewed_by=actor;article.review_note=reviewNote.trim();const gap=data.gaps.find(item=>item.id===article.source_gap_id);if(gap){gap.state='resolved';gap.resolved_by=id;}}
    else article.state={review:'in_review',revise:'draft',archive:'archived'}[action];
    article.updated_at=at;data.audit.push({at,actor,action,revision_id:id});return article;
  });}
  reset() {return this.mutate(data=>{data.articles=structuredClone(this.seed);data.gaps=[];data.usage={};data.audit=[];return true;});}
}
export async function customerNotes(root) {
  const store=new CustomerKnowledge(await customerSeeds(root),{directory:path.join(root,'runtime/reportdesk')});await store.ready;
  return store.approved().map(article=>({id:article.id,title:article.title,status:'approved',audience:'customer',revision:article.version,body:article.content,scope:article.scope}));
}
