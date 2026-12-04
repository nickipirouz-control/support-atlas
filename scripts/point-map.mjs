// The shared hierarchy for the fixed point map and the native Obsidian graph.
const escapeXml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const palette = {product:'#86b8d5',code:'#b69ad4',support:'#e0b178',knowledge:'#84c8b3',ticket:'#d59cb2',optimizer:'#75c7cf'};

export function pointMapLayout(notes,names) {
  const known = new Map(notes.map(note=>[note.id,note]));
  const nodes=[], edges=[];
  const add=(id,x,y,kind,r=8)=>{
    if(known.has(id)) nodes.push({id,label:names.get(id),x,y,kind,r});
  };
  const connect=(from,to)=>{
    if(!known.has(from)||!known.has(to)) return;
    const links=[...known.get(from).body.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)].map(match=>match[1]);
    if(!links.includes(to)) throw new Error(`Die Punktkarte würde eine unbelegte Verbindung anzeigen: ${from} → ${to}`);
    edges.push({from,to});
  };
  if(!known.has('HUB-PRODUCT')) return {nodes,edges};
  add('HUB-PRODUCT',650,700,'knowledge',25);
  const ring=notes.filter(note=>note.id.startsWith('DOC-')||note.id.startsWith('COMP-')||['HUB-DOCS','HUB-CODE'].includes(note.id));
  ring.forEach((note,index)=>{
    const angle=Math.PI/ring.length+index*2*Math.PI/ring.length;
    add(note.id,650+490*Math.cos(angle),700+490*Math.sin(angle),note.id.startsWith('COMP-')||note.id==='HUB-CODE'?'code':'product');
    connect('HUB-PRODUCT',note.id);
  });
  add('HUB-OPTIMIZER',1420,190,'optimizer',12); connect('HUB-DOCS','HUB-OPTIMIZER');
  add('CFG-ANSWER',2000,110,'optimizer'); connect('HUB-OPTIMIZER','CFG-ANSWER');
  add('HUB-SUPPORT',1320,700,'support',16); connect('HUB-PRODUCT','HUB-SUPPORT');
  for(const [id,y] of [['HUB-ARTICLES',285],['HUB-TICKETS',1150],['HUB-LEARNING',1600]]) {
    add(id,1720,y,'support',12); connect('HUB-SUPPORT',id);
  }
  const articles=notes.filter(note=>note.status==='approved'&&note.audience!=='customer');
  articles.forEach((note,index)=>{
    add(note.id,2100,285+(index-(articles.length-1)/2)*95,'knowledge'); connect('HUB-ARTICLES',note.id);
  });
  add('HUB-CUSTOMER',2150,660,'knowledge',12);connect('HUB-ARTICLES','HUB-CUSTOMER');
  const customerArticles=notes.filter(note=>note.audience==='customer');
  customerArticles.forEach((note,index)=>{
    add(note.id,2700,200+index*110,'knowledge');connect('HUB-CUSTOMER',note.id);
  });
  const tickets=notes.filter(note=>note.id.startsWith('TKT-'));
  tickets.forEach((note,index)=>{
    add(note.id,2100,1150+(index-(tickets.length-1)/2)*82,'ticket'); connect('HUB-TICKETS',note.id);
  });
  add('FLOW-SUPPORT',2100,1600,'support'); connect('HUB-LEARNING','FLOW-SUPPORT');
  return {nodes,edges};
}

function labelLines(label,maxLength=23) {
  const lines=[''];
  for(const word of label.split(' ')) {
    const last=lines.length-1;
    if(lines[last] && lines[last].length+word.length+1>maxLength) lines.push(word);
    else lines[last]+=(lines[last]?' ':'')+word;
  }
  return lines;
}

export function renderPointMap(notes,names,vaultPath) {
  const {nodes,edges}=pointMapLayout(notes,names);
  if(!nodes.length) return '';
  const byId=new Map(nodes.map(node=>[node.id,node]));
  const lines=edges.map(edge=>{
    const from=byId.get(edge.from), to=byId.get(edge.to);
    return `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="${palette[to.kind]}" stroke-opacity="${edge.from==='HUB-PRODUCT'?'.25':'.38'}" stroke-width="${edge.to==='HUB-SUPPORT'?2.5:1.2}"/>`;
  }).join('\n');
  const circles=nodes.map(node=>{
    const target=vaultPath.replace(/\\/g,'/')+'/'+node.label+'.md';
    const font=node.id==='HUB-PRODUCT'?27:node.r>8?22:17;
    const labels=labelLines(node.label).map((line,index)=>`<tspan x="${node.x}" dy="${index?22:0}">${escapeXml(line)}</tspan>`).join('');
    return `<a href="${escapeXml('obsidian://open?path='+encodeURIComponent(target))}"><g data-note-id="${node.id}"><title>${escapeXml(node.label)}</title><circle cx="${node.x}" cy="${node.y}" r="${node.r}" fill="${palette[node.kind]}"/><text x="${node.x}" y="${node.y+node.r+29}" font-size="${font}" font-weight="${node.r>8?600:400}" text-anchor="middle" fill="${node.r>8?'#f0f3f5':'#b9c3cf'}">${labels}</text></g></a>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="3100" height="1900" viewBox="0 0 3100 1900" role="img" aria-labelledby="map-title map-description">
<title id="map-title">ReportDesk – verknüpftes Produktwissen und Support</title>
<desc id="map-description">Ein Produktkern mit siebzehn Wissens- und Codeknoten im Kreis. Produktwissen ist mit dem KI Optimizer und den Antwortregeln verbunden. Ein Supportzweig führt zu Lösungswissen, sechs Fällen und Wissenspflege. Alle Linien entsprechen vorhandenen Notizlinks.</desc>
<rect width="3100" height="1900" fill="#191d23"/>
<g font-family="Segoe UI,Arial,sans-serif">
<text x="100" y="78" font-size="16" letter-spacing="3" fill="#8293a5">SUPPORT ATLAS / FIKTIVE DEMO</text>
<text x="100" y="135" font-size="36" font-weight="600" fill="#edf2f7">Produktwissen verstehen. Supportwissen weiterentwickeln.</text>
${lines}
${circles}
<g font-size="17" fill="#91a0b0"><text x="100" y="1790">● Produktgrundlagen</text><text x="390" y="1790" fill="${palette.code}">● Produktcode</text><text x="650" y="1790" fill="${palette.support}">● Support und Wissenspflege</text><text x="1040" y="1790" fill="${palette.knowledge}">● Freigegebenes Lösungswissen</text><text x="1480" y="1790" fill="${palette.ticket}">● Fiktive Supportfälle</text><text x="1840" y="1790" fill="${palette.optimizer}">● KI Optimizer</text></g>
<text x="100" y="1850" font-size="16" fill="#768597">Gemeinsame Übersichtsstruktur für Punktkarte und Graph. Kundenhilfe gelangt erst nach fachlicher Freigabe in das Portal.</text>
</g></svg>\n`;
}
