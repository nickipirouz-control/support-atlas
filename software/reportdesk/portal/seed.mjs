export function demoSeed() {
  const workspaces=[{id:'ws-nordlicht',name:'Nordlicht Consulting',initials:'NC',plan:'Business Workspace'},{id:'ws-hafenwerk',name:'Hafenwerk Studio',initials:'HS',plan:'Business Workspace'}];
  const users=[
    {id:'mara',name:'Mara Weber',role:'analyst',workspaceId:'ws-nordlicht',initials:'MW'},
    {id:'ben',name:'Ben Fischer',role:'viewer',workspaceId:'ws-nordlicht',initials:'BF'},
    {id:'jonas',name:'Jonas Becker',role:'admin',workspaceId:'ws-nordlicht',initials:'JB'},
    {id:'lena',name:'Lena Sommer',role:'analyst',workspaceId:'ws-hafenwerk',initials:'LS'},
    {id:'robin',name:'Robin Keller',role:'knowledge-manager',workspaceId:null,initials:'RK'}
  ];
  const customers=['Lindenfeld Digital','Sandmark Labs','Westhafen Handel','Bergwald Services'];
  const invoices=[];
  for(let tenant=0;tenant<2;tenant++) for(let month=1;month<=11;month++) for(let customer=0;customer<4;customer++) {
    const period='2026-'+String(month).padStart(2,'0');
    invoices.push({id:'INV-'+(3000+tenant*1000+month*10+customer),workspaceId:workspaces[tenant].id,customer:tenant?'Studio-Kunde '+(customer+1):customers[customer],issuedAt:period+'-'+String(5+customer*6).padStart(2,'0'),postedMonth:period,status:'posted',currency:customer===3?'USD':'EUR',netAmountCents:Math.round((1650+month*185+customer*625+tenant*300)*100)});
  }
  invoices.push({id:'INV-1042',workspaceId:'ws-nordlicht',customer:'Lindenfeld Digital',issuedAt:'2026-11-27',postedMonth:'2026-11',status:'created',currency:'EUR',netAmountCents:480000});
  invoices.push({id:'INV-1043',workspaceId:'ws-nordlicht',customer:'Bergwald Services',issuedAt:'2026-11-28',postedMonth:'2026-11',status:'created',currency:'EUR',netAmountCents:225000});
  return {workspaces,users,invoices,updatedAt:'2026-11-30T16:30:00Z'};
}
