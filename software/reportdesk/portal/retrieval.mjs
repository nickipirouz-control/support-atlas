import {createHash} from 'node:crypto';

const stop=new Set('aber alle also auch auf aus bei bis das dem den der des die ein eine einer einem einen für haben hat ich ihre ihrem ihren kann keine können mit nach nicht noch nur oder sie sind soll und uns vom von vor was weil wenn werden wie wir wird zum zur über bitte mein meine meinen ist im mir es den diesen diese dieses'.split(' '));
const terms=text=>[...new Set(String(text).toLocaleLowerCase('de').match(/[\p{L}\p{N}]+/gu)??[])].filter(term=>term.length>=3&&!stop.has(term));
export const fingerprint=articles=>createHash('sha256').update(JSON.stringify(articles.filter(a=>a.state==='approved'&&a.audience==='customer').map(a=>[a.id,a.version,a.title,a.content,a.search_description]).sort((a,b)=>a[0].localeCompare(b[0])))).digest('hex');
export function keywordSearch(question,articles) {
  const query=terms(question.replace(/INV-\d+/gi,''));
  return articles.filter(article=>article.state==='approved'&&article.audience==='customer').map(article=>{
    const title=terms(article.title+' '+(article.search_description??'')),body=terms(article.content);
    const match=(term,words)=>words.some(word=>word===term||(term.length>=5&&word.startsWith(term))||(word.length>=5&&term.startsWith(word)));
    const score=query.reduce((total,term)=>total+(match(term,title)?5:0)+(match(term,body)?1:0),0);
    return {...article,score};
  }).filter(article=>article.score>=5).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,2);
}
const cosine=(a,b)=>{if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length||!a.length||[...a,...b].some(value=>!Number.isFinite(value))) throw new Error('Ungültige Embeddings.');let dot=0,aa=0,bb=0;for(let i=0;i<a.length;i++){dot+=a[i]*b[i];aa+=a[i]**2;bb+=b[i]**2;}if(!aa||!bb) throw new Error('Leeres Embedding.');return dot/Math.sqrt(aa*bb);};
export class ReportIndex {
  constructor({fetcher=fetch,embedder=null}={}){this.fetch=fetcher;this.embed=embedder??(async texts=>{
    const response=await this.fetch('http://127.0.0.1:11434/api/embed',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(15000),body:JSON.stringify({model:'qwen3-embedding:0.6b',input:texts,truncate:false,keep_alive:'5m'})});
    if(!response.ok) throw new Error('Lokales Embedding-Modell nicht verfügbar.');const data=await response.json();if(!Array.isArray(data.embeddings)||data.embeddings.length!==texts.length) throw new Error('Embedding-Antwort unvollständig.');data.embeddings.forEach(vector=>cosine(vector,vector));return data.embeddings;
  });this.records=[];this.signature=null;this.builtAt=null;this.error=null;this.building=null;}
  status(articles){return {ready:this.signature===fingerprint(articles)&&Boolean(this.builtAt),building:Boolean(this.building),articles:this.records.length,model:'qwen3-embedding:0.6b',builtAt:this.builtAt,error:this.error};}
  async rebuild(articles){if(this.building) await this.building;const eligible=articles.filter(article=>article.state==='approved'&&article.audience==='customer'),signature=fingerprint(eligible);
    this.building=(async()=>{try{const vectors=eligible.length?await this.embed(eligible.map(article=>article.title+'\n'+(article.search_description??'')+'\n'+article.content)):[];this.records=eligible.map((article,index)=>({id:article.id,version:article.version,vector:vectors[index]}));this.signature=signature;this.builtAt=new Date().toISOString();this.error=null;}catch(error){this.error=error.message;throw error;}})();try{await this.building;return this.status(articles);}finally{this.building=null;}}
  async search(question,articles){if(!this.status(articles).ready) return {method:'keyword-fallback',matches:keywordSearch(question,articles),note:'Aktuelle freigegebene Artikel; Vektorindex nicht bereit.'};
    try {const [vector]=await this.embed(['German support question: '+question.replace(/INV-\d+/gi,'')]);const ranked=this.records.map(record=>({...record,similarity:cosine(vector,record.vector)})).sort((a,b)=>b.similarity-a.similarity);const matches=ranked.filter(record=>record.similarity>=.43).slice(0,2).map(record=>({...articles.find(article=>article.id===record.id&&article.version===record.version),similarity:record.similarity})).filter(article=>article.state==='approved'&&article.audience==='customer');
      if(!matches.length) return {method:'keyword-fallback',matches:keywordSearch(question,articles),note:'Kein ausreichender Vektortreffer; aktuelle Artikel durchsucht.'};return {method:'vector',matches,note:'Semantischer Abruf. Ähnlichkeit ist keine Erfolgswahrscheinlichkeit.'};
    }catch{return {method:'keyword-fallback',matches:keywordSearch(question,articles),note:'Lokale Vektorsuche nicht erreichbar; aktuelle Artikel durchsucht.'};}}
}
