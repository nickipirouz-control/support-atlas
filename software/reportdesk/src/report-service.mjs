import {randomUUID} from 'node:crypto';
import {canExport,assertExportAccess} from './permissions.mjs';
import {sumRevenue} from './revenue.mjs';
import {exportCsv} from './csv.mjs';

export const problem=(message,status=400)=>Object.assign(new Error(message),{status});
export function reportFilters(input={}) {
  const month=input.month??'2026-11',currency=input.currency??'EUR';
  if(!/^2026-(0[1-9]|1[0-2])$/.test(month)||!['EUR','USD'].includes(currency)) throw problem('Bitte wählen Sie einen Monat aus 2026 und EUR oder USD.');
  return {month,currency};
}
export function previousMonth(month) {
  const date=new Date(month+'-01T12:00:00Z');date.setUTCMonth(date.getUTCMonth()-1);return date.toISOString().slice(0,7);
}
export class ReportService {
  constructor(seed,{savedReports=[],onSave=async()=>{}}={}) { this.seed=seed;this.savedReports=structuredClone(savedReports);this.onSave=onSave;this.queue=Promise.resolve(); }
  workspace(user) {
    const workspace=this.seed.workspaces.find(w=>w.id===user?.workspaceId);
    if(!workspace||user.role==='knowledge-manager') throw problem('Für dieses Profil ist kein Kundenarbeitsbereich freigegeben.',403);
    return workspace;
  }
  invoices(user) { const workspace=this.workspace(user);return this.seed.invoices.filter(invoice=>invoice.workspaceId===workspace.id).map(invoice=>({...invoice})); }
  invoice(user,id) { return this.invoices(user).find(invoice=>invoice.id===id)??null; }
  dashboard(user,input={}) {
    const filters=reportFilters(input),all=this.invoices(user),previous=previousMonth(filters.month);
    const selected=all.filter(invoice=>invoice.postedMonth===filters.month&&invoice.currency===filters.currency);
    const booked=selected.filter(invoice=>invoice.status==='posted');
    const revenueCents=sumRevenue(all,filters),previousCents=sumRevenue(all,{month:previous,currency:filters.currency});
    const trend=Array.from({length:11},(_,index)=>{const month='2026-'+String(index+1).padStart(2,'0');return {month,revenueCents:sumRevenue(all,{month,currency:filters.currency})};});
    return {filters,workspace:this.workspace(user),updatedAt:this.seed.updatedAt,revenueCents,previousCents,changePercent:previousCents===0?null:(revenueCents-previousCents)/previousCents*100,
      postedCount:booked.length,customerCount:new Set(booked.map(invoice=>invoice.customer)).size,draftCents:selected.filter(invoice=>invoice.status==='created').reduce((total,invoice)=>total+invoice.netAmountCents,0),
      invoices:selected.sort((a,b)=>b.issuedAt.localeCompare(a.issuedAt)),trend,canExport:canExport(user.role)};
  }
  reports(user) { const workspace=this.workspace(user);return structuredClone(this.savedReports.filter(report=>report.workspaceId===workspace.id)); }
  save(user,input) {
    this.workspace(user);
    if(!canExport(user.role)) throw problem('Gespeicherte Berichte benötigen eine Analysten- oder Administratorrolle.',403);
    if(typeof input.name!=='string'||input.name.trim().length<3||input.name.trim().length>80) throw problem('Bitte vergeben Sie einen Berichtsnamen mit 3 bis 80 Zeichen.');
    const filters=reportFilters(input);
    const operation=this.queue.then(async()=>{
      const report={id:'REP-'+randomUUID().slice(0,8),workspaceId:user.workspaceId,name:input.name.trim(),...filters,createdBy:user.name,createdAt:new Date().toISOString()};
      const next=[...this.savedReports,report];await this.onSave(next);this.savedReports=next;return structuredClone(report);
    });this.queue=operation.catch(()=>{});return operation;
  }
  removeReport(user,id) {
    this.workspace(user);
    if(!canExport(user.role)) throw problem('Für diese Aktion benötigen Sie eine Analysten- oder Administratorrolle.',403);
    const operation=this.queue.then(async()=>{
      const report=this.savedReports.find(item=>item.id===id&&item.workspaceId===user.workspaceId);if(!report) throw problem('Bericht nicht zugänglich.',404);
      const next=this.savedReports.filter(item=>item.id!==id);await this.onSave(next);this.savedReports=next;return {removed:true};
    });this.queue=operation.catch(()=>{});return operation;
  }
  csv(user,input={}) {
    const workspace=this.workspace(user);assertExportAccess(user,workspace.id);
    const {filters,invoices}=this.dashboard(user,input);
    const rows=[['Rechnung','Kunde','Rechnungsdatum','Buchungsmonat','Status','Währung','Nettobetrag'],...invoices.map(invoice=>[invoice.id,invoice.customer,invoice.issuedAt,invoice.postedMonth,invoice.status==='posted'?'Gebucht':'Entwurf',invoice.currency,(invoice.netAmountCents/100).toFixed(2).replace('.',',')])];
    return {filename:'ReportDesk-'+filters.month+'-'+filters.currency+'.csv',content:exportCsv(rows,'de-DE')};
  }
}
