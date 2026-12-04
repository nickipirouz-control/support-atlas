const SHORT = {
  'RD-KB-201':'Umsatzbericht erstellen','RD-KB-202':'Fehlende Rechnung im Umsatz',
  'RD-KB-203':'Rollen für den CSV-Export','RD-KB-204':'CSV in Excel öffnen',
  'RD-KB-205':'EUR und USD auswerten','RD-KB-206':'Bericht ohne Umsatz',
  'RD-KB-207':'Arbeitsbereiche und Rechnungen','RD-KB-208':'Gespeicherte Berichte',
  'KB-101':'Exportrechte', 'KB-102':'CSV in Excel', 'KB-103':'Währungsfilter',
  'COMP-ACCESS':'Berechtigungen', 'COMP-CSV':'CSV-Export', 'COMP-REVENUE':'Umsatzberechnung',
  'FLOW-SUPPORT':'Vom Ticket zum Wissen',
  'TKT-1001':'Fall 1001 – Export gesperrt', 'TKT-1002':'Fall 1002 – CSV in Excel',
  'TKT-1003':'Fall 1003 – Währungsmix', 'TKT-1004':'Fall 1004 – Rechnung fehlt',
  'TKT-1005':'Fall 1005 – Umsatz fehlt', 'TKT-1006':'Fall 1006 – Sonderregel',
};
export function displayNames(notes) {
  const names=new Map();
  const used=new Set(['start','wissensgehirn']);
  for (const note of notes) {
    let label=note.graphLabel ?? SHORT[note.id] ?? (note.id.startsWith('TKT-')?`Fall ${note.id.slice(4)} – ${note.title}`:note.title);
    label=String(label).replace(/[<>:"/\\|?*\x00-\x1f]/g,' ').replace(/\s+/g,' ').replace(/[. ]+$/g,'').trim().slice(0,120);
    if (!label || ['.','..'].includes(label)) throw new Error('Ungültiger Anzeigename.');
    if (used.has(label.toLowerCase())) label+=` (${note.id})`;
    used.add(label.toLowerCase());
    names.set(note.id,label);
  }
  return names;
}
export function renderLinks(body,names) {
  return body.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(full,id,alias)=>names.has(id)?`[[${names.get(id)}${alias?'|'+alias:''}]]`:full);
}
export function renderDocumentLinks(body,names,vaultPath) {
  // URI links remain navigable without adding cross-edges to Obsidian's graph.
  return body.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(full,id,alias)=>{
    if(!names.has(id)) return full;
    const label=(alias??names.get(id)).replace(/[\\\[\]]/g,char=>'\\'+char);
    const target=vaultPath.replace(/\\/g,'/')+'/'+names.get(id)+'.md';
    return `[${label}](obsidian://open?path=${encodeURIComponent(target)})`;
  });
}
export function tagsFor(note) {
  if(note.id==='HUB-OPTIMIZER') return ['atlas/hub','atlas/config'];
  if(note.id.startsWith('CFG-')) return ['atlas/config'];
  if (note.id.startsWith('HUB-')) return ['atlas/hub'];
  if (note.id.startsWith('DOC-')) return ['atlas/product'];
  if (note.id.startsWith('COMP-')) return ['atlas/code'];
  if (note.id.startsWith('TKT-')) return ['atlas/ticket'];
  if (note.status==='approved') return ['atlas/knowledge'];
  return ['atlas/process'];
}
export function createCanvas(notes,names) {
  const ids=new Set(notes.map(n=>n.id));
  const nodes=[],edges=[];
  const colors={product:'#6a9cbb',code:'#ad8bc2',support:'#d6a461',knowledge:'#70ab9a',ticket:'#c28d9b'};
  function node(id,cx,cy,width=300,height=145,color=colors.product) {
    if (!ids.has(id)) return;
    nodes.push({id,type:'file',file:names.get(id)+'.md',x:Math.round(cx-width/2),y:Math.round(cy-height/2),width,height,color});
  }
  function edge(from,to,color=colors.product,label) {
    if (!ids.has(from)||!ids.has(to)) return;
    edges.push({id:`edge-${from}-${to}`,fromNode:from,toNode:to,toEnd:'none',color,...(label?{label}:{})});
  }
  if (!ids.has('HUB-PRODUCT')) return {nodes,edges};
  node('HUB-PRODUCT',0,0,440,230,colors.knowledge);
  const docs=notes.filter(n=>n.id.startsWith('DOC-'));
  docs.forEach((note,i)=>{
    const angle=-Math.PI/2+i*2*Math.PI/docs.length;
    node(note.id,Math.cos(angle)*880,Math.sin(angle)*880);
    edge('HUB-PRODUCT',note.id);
  });
  node('HUB-DOCS',-1600,0,350,170);
  edge('HUB-PRODUCT','HUB-DOCS',colors.product,'Produktwissen');
  node('HUB-OPTIMIZER',-1600,-650,350,180,colors.knowledge);
  edge('HUB-DOCS','HUB-OPTIMIZER',colors.knowledge,'Antwortvorbereitung');
  node('CFG-ANSWER',-1600,-1050,350,180,colors.knowledge);
  edge('HUB-OPTIMIZER','CFG-ANSWER',colors.knowledge);
  node('HUB-CODE',0,1180,350,180,colors.code);
  edge('HUB-PRODUCT','HUB-CODE',colors.code,'Produktcode');
  ['COMP-ACCESS','COMP-REVENUE','COMP-CSV'].forEach((id,i)=>{
    node(id,(i-1)*440,1560,310,170,colors.code); edge('HUB-CODE',id,colors.code);
  });
  node('HUB-SUPPORT',1700,0,380,210,colors.support);
  edge('HUB-PRODUCT','HUB-SUPPORT',colors.support,'Support');
  ['HUB-ARTICLES','HUB-TICKETS','HUB-LEARNING'].forEach((id,i)=>{
    node(id,2290,-500+i*900,350,190,colors.support); edge('HUB-SUPPORT',id,colors.support);
  });
  notes.filter(n=>n.status==='approved'&&n.audience!=='customer').forEach((note,i)=>{
    node(note.id,2830,-720+i*220,320,165,colors.knowledge); edge('HUB-ARTICLES',note.id,colors.knowledge);
  });
  node('HUB-CUSTOMER',3400,-1100,350,190,colors.knowledge);
  edge('HUB-ARTICLES','HUB-CUSTOMER',colors.knowledge);
  notes.filter(n=>n.audience==='customer').forEach((note,i)=>{
    node(note.id,4000,-1800+i*220,380,165,colors.knowledge);edge('HUB-CUSTOMER',note.id,colors.knowledge);
  });
  notes.filter(n=>n.id.startsWith('TKT-')).forEach((note,i)=>{
    node(note.id,3380,-100+i*215,380,160,colors.ticket); edge('HUB-TICKETS',note.id,colors.ticket);
  });
  node('FLOW-SUPPORT',2830,1500,350,190,colors.support);
  edge('HUB-LEARNING','FLOW-SUPPORT',colors.support);
  return {nodes,edges};
}
