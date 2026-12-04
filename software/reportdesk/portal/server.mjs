import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
import {ReportService,problem} from '../src/report-service.mjs';
import {demoSeed} from './seed.mjs';
import {customerSeeds,CustomerKnowledge,customerArticle} from './knowledge.mjs';
import {ReportIndex} from './retrieval.mjs';
import {answerCustomer,localModels} from './support.mjs';
import {atlasBundle} from './atlas-bridge.mjs';
import {loadAnswerPolicy} from '../../../scripts/answer-policy.mjs';

const DEFAULT_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const asJson=(response,status,value)=>{response.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});response.end(JSON.stringify(value));};
async function requestBody(request) {if(!String(request.headers['content-type']??'').startsWith('application/json')) throw problem('JSON-Anfrage erwartet.',415);let text='';for await(const chunk of request){text+=chunk;if(text.length>100000) throw problem('Anfrage zu groß.',413);}try{return JSON.parse(text||'{}');}catch{throw problem('Ungültige JSON-Anfrage.');}}

export async function createReportDesk({root=DEFAULT_ROOT,directory=path.join(root,'runtime/reportdesk'),fetcher=fetch,embedder=null,rebuild=true}={}) {
  const seed=demoSeed(),sessions=new Map();await fs.mkdir(directory,{recursive:true});
  let savedReports=[];try{const saved=JSON.parse(await fs.readFile(path.join(directory,'app-state.json'),'utf8'));if(!Array.isArray(saved.savedReports)) throw new Error('Gespeicherte Berichte ungültig.');savedReports=saved.savedReports;}catch(error){if(error.code!=='ENOENT') throw error;}
  const persist=async next=>{await fs.writeFile(path.join(directory,'app-state.json.tmp'),JSON.stringify({savedReports:next},null,2)+'\n');await fs.rename(path.join(directory,'app-state.json.tmp'),path.join(directory,'app-state.json'));};
  const reports=new ReportService(seed,{savedReports,onSave:persist});
  const knowledge=new CustomerKnowledge(await customerSeeds(root),{directory});await knowledge.ready;
  const index=new ReportIndex({fetcher,embedder});
  const refresh=()=>index.rebuild(knowledge.approved()).catch(()=>{});
  if(rebuild) void refresh();
  const refreshAtlas=async()=>{const {buildVault}=await import('../../../scripts/atlas.mjs');await buildVault(root);};
  const server=http.createServer(async(request,response)=>{
    try {
      const host=String(request.headers.host??'');if(!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)) return asJson(response,403,{error:'Nur lokale Demo-Zugriffe erlaubt.'});
      const url=new URL(request.url,'http://'+host),route=url.pathname;
      const staticFiles={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/styles.css':['styles.css','text/css; charset=utf-8']};
      if(staticFiles[route]&&request.method==='GET'){const [file,type]=staticFiles[route];response.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'"});return response.end(await fs.readFile(path.join(DEFAULT_ROOT,'software/reportdesk/portal/public',file)));}
      if(!route.startsWith('/api/')) return asJson(response,404,{error:'Nicht gefunden.'});
      if(request.method!=='GET'&&request.headers.origin&&request.headers.origin!=='http://'+host) return asJson(response,403,{error:'Anfrageursprung nicht erlaubt.'});
      const match=String(request.headers.cookie??'').match(/(?:^|;\s*)rd_session=([^;]+)/);let session=match?sessions.get(match[1]):null;
      if(!session){const id=randomUUID();session={id,userId:'mara'};sessions.set(id,session);response.setHeader('Set-Cookie','rd_session='+id+'; HttpOnly; SameSite=Strict; Path=/');}
      const user=seed.users.find(item=>item.id===session.userId),admin=()=>{if(user.role!=='knowledge-manager') throw problem('Die Wissenspflege benötigt das Demo-Redaktionsprofil.',403);};
      if(route==='/api/bootstrap'&&request.method==='GET') return asJson(response,200,{user,profiles:seed.users,workspace:seed.workspaces.find(item=>item.id===user.workspaceId)??null,periods:Array.from({length:12},(_,i)=>'2026-'+String(i+1).padStart(2,'0')),defaultFilters:{month:'2026-11',currency:'EUR'},demo:true});
      if(route==='/api/session'&&request.method==='POST'){const input=await requestBody(request);if(!seed.users.some(item=>item.id===input.userId)) throw problem('Demo-Profil nicht gefunden.',404);session.userId=input.userId;return asJson(response,200,{changed:true});}
      if(route==='/api/dashboard'&&request.method==='GET') return asJson(response,200,reports.dashboard(user,Object.fromEntries(url.searchParams)));
      if(route==='/api/reports'&&request.method==='GET') return asJson(response,200,{reports:reports.reports(user)});
      if(route==='/api/reports'&&request.method==='POST') return asJson(response,201,await reports.save(user,await requestBody(request)));
      if(route.startsWith('/api/reports/')&&request.method==='DELETE') return asJson(response,200,await reports.removeReport(user,decodeURIComponent(route.slice('/api/reports/'.length))));
      if(route.startsWith('/api/invoices/')&&request.method==='GET'){const invoice=reports.invoice(user,decodeURIComponent(route.slice('/api/invoices/'.length)));return asJson(response,invoice?200:404,invoice?{invoice}:{error:'Rechnung nicht zugänglich.'});}
      if(route==='/api/export'&&request.method==='GET'){const result=reports.csv(user,Object.fromEntries(url.searchParams));response.writeHead(200,{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="'+result.filename+'"','Cache-Control':'no-store'});return response.end(result.content);}
      if(route==='/api/articles'&&request.method==='GET') return asJson(response,200,{articles:knowledge.approved().map(customerArticle)});
      if(route.startsWith('/api/articles/')&&request.method==='GET'){const article=knowledge.approved().find(item=>item.id===decodeURIComponent(route.slice('/api/articles/'.length)));return asJson(response,article?200:404,article?{article:customerArticle(article)}:{error:'Artikel nicht freigegeben oder nicht vorhanden.'});}
      if(route==='/api/model'&&request.method==='GET') return asJson(response,200,{...await localModels(fetcher),index:index.status(knowledge.approved())});
      if(route==='/api/chat'&&request.method==='POST'){const input=await requestBody(request);const result=await answerCustomer({message:input.message,user,input,reports,knowledge,index,policy:await loadAnswerPolicy(root),fetcher});return asJson(response,200,result);}
      if(route==='/api/feedback'&&request.method==='POST'){const input=await requestBody(request);if(typeof input.helpful!=='boolean'||!Array.isArray(input.sources)||input.sources.length>2||input.sources.some(source=>!knowledge.approved().some(article=>article.id===source.id&&article.version===source.version))) throw problem('Feedback-Quelle ist nicht aktuell freigegeben.');await knowledge.feedback(input.sources,input.helpful);if(!input.helpful&&typeof input.question==='string') await knowledge.gap(input.question);return asJson(response,200,{saved:true});}
      if(route.startsWith('/api/knowledge/')){
        admin();
        if(route==='/api/knowledge/admin'&&request.method==='GET') return asJson(response,200,{...knowledge.overview(),index:index.status(knowledge.approved())});
        if(['/api/knowledge/drafts','/api/knowledge/import'].includes(route)&&request.method==='POST') return asJson(response,201,{article:await knowledge.draft(await requestBody(request),user.id)});
        if(route==='/api/knowledge/reindex'&&request.method==='POST'){await index.rebuild(knowledge.approved());return asJson(response,200,index.status(knowledge.approved()));}
        const transition=route.match(/^\/api\/knowledge\/revisions\/([^/]+)\/(edit|review|approve|revise|archive)$/);
        if(transition&&request.method==='POST'){const input=await requestBody(request);const article=transition[2]==='edit'?await knowledge.edit(decodeURIComponent(transition[1]),input,user.id):await knowledge.transition(decodeURIComponent(transition[1]),transition[2],input.reviewNote,user.id);if(['approve','archive'].includes(transition[2])){void refresh();await refreshAtlas();}return asJson(response,200,{article,index:index.status(knowledge.approved())});}
        const bundle=route.match(/^\/api\/knowledge\/gaps\/(GAP-\d+)\/bundle$/);
        if(bundle&&request.method==='POST'){const gap=knowledge.overview().gaps.find(item=>item.id===bundle[1]);if(!gap) throw problem('Wissenslücke nicht gefunden.',404);return asJson(response,201,await atlasBundle(root,gap,knowledge.approved()));}
        return asJson(response,404,{error:'Aktion nicht gefunden.'});
      }
      if(route==='/api/demo/reset'&&request.method==='POST'){
        await requestBody(request);await reports.queue;await knowledge.queue;
        const backups=path.join(directory,'backups');await fs.mkdir(backups,{recursive:true});await fs.writeFile(path.join(backups,'reset-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json'),JSON.stringify({knowledge:knowledge.overview(),savedReports:reports.savedReports},null,2));
        await knowledge.reset();await persist([]);reports.savedReports=[];await refreshAtlas();void refresh();return asJson(response,200,{reset:true});
      }
      return asJson(response,404,{error:'Nicht gefunden.'});
    }catch(error){const status=error.status??(error.message==='EXPORT_ACCESS_DENIED'?403:500);asJson(response,status,{error:status===500?'Die Anfrage konnte nicht verarbeitet werden.':error.message==='EXPORT_ACCESS_DENIED'?'Für den Export benötigen Sie eine Analysten- oder Administratorrolle.':error.message});}
  });
  return {server,reports,knowledge,index,sessions};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const application=await createReportDesk();const port=Number(process.env.REPORTDESK_PORT??4185);
  application.server.listen(port,'127.0.0.1',()=>console.log('ReportDesk: http://127.0.0.1:'+port));
  application.server.on('error',error=>{console.error(error.message);process.exitCode=1;});
}
