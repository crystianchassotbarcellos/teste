"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  ChartNoAxesCombined, ChevronDown, CircleHelp, ClipboardList, Contact,
  Filter, Home, LayoutDashboard, LifeBuoy, Menu, MessageCircle, Plus,
  Search, Settings, SlidersHorizontal, Sparkles, Target, Users, X,
} from "lucide-react";

type Lead = {
  id: number; name: string; interest: string; source: string; channel: string;
  stage: string; owner: string; initials: string; color: string; date: string;
};

const initialLeads: Lead[] = [
  { id: 1, name: "Mariana Costa", interest: "Apartamento • Centro", source: "Meta Ads", channel: "WhatsApp", stage: "Novo lead", owner: "Lucas", initials: "MC", color: "#7668ed", date: "Hoje, 09:42" },
  { id: 2, name: "Rafael Mendes", interest: "Casa • Zona Sul", source: "Google Ads", channel: "WhatsApp", stage: "Em atendimento", owner: "Ana", initials: "RM", color: "#d58a58", date: "Hoje, 09:18" },
  { id: 3, name: "Fernanda Lima", interest: "Apartamento • Jardim", source: "Instagram orgânico", channel: "Instagram", stage: "Qualificado", owner: "Lucas", initials: "FL", color: "#4f9b86", date: "Hoje, 08:56" },
  { id: 4, name: "Pedro Henrique", interest: "Sala comercial • Centro", source: "Indicação", channel: "Ligação", stage: "Visita agendada", owner: "Camila", initials: "PH", color: "#5684c9", date: "Ontem, 17:30" },
  { id: 5, name: "Juliana Alves", interest: "Casa • Condomínio", source: "Meta Ads", channel: "WhatsApp", stage: "Proposta", owner: "Ana", initials: "JA", color: "#bd7199", date: "Ontem, 16:12" },
];

const stages = ["Novo lead", "Em atendimento", "Qualificado", "Visita agendada", "Proposta", "Fechado"];
const sourceData = [
  { name: "Meta Ads", value: 42, color: "#7969ed" },
  { name: "Google Ads", value: 28, color: "#4f91db" },
  { name: "Instagram / Facebook", value: 16, color: "#c17bd2" },
  { name: "WhatsApp", value: 9, color: "#46b58a" },
  { name: "Indicação", value: 5, color: "#d6a45c" },
];

function Metric({ label, value, change, icon: Icon, tone }: { label: string; value: string; change: string; icon: any; tone: string }) {
  return <div className="metric card"><div className="metric-top"><span>{label}</span><span className="metric-icon" style={{ color: tone, background: tone + "1c" }}><Icon size={18}/></span></div><div className="metric-bottom"><strong>{value}</strong><span className="positive"><ArrowUpRight size={14}/>{change}</span></div><small>em relação ao mês anterior</small></div>;
}

export default function Dashboard() {
  const [leads, setLeads] = useState(initialLeads);
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState("Todos os status");
  const [showModal, setShowModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Visão geral");
  const [newName, setNewName] = useState("");
  const [newInterest, setNewInterest] = useState("");
  const [newSource, setNewSource] = useState("Meta Ads");
  const [newType, setNewType] = useState("Compra");

  const filtered = useMemo(() => leads.filter(l =>
    (l.name.toLowerCase().includes(query.toLowerCase()) || l.interest.toLowerCase().includes(query.toLowerCase())) &&
    (stageFilter === "Todos os status" || l.stage === stageFilter)
  ), [leads, query, stageFilter]);

  function addLead(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const initials = newName.trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
    setLeads([{ id: Date.now(), name: newName, interest: (newType === "Compra" ? "Compra" : "Locação") + " • " + (newInterest || "Interesse não informado"), source: newSource, channel: "Não informado", stage: "Novo lead", owner: "Não atribuído", initials, color: "#7668ed", date: "Agora" }, ...leads]);
    setNewName(""); setNewInterest(""); setShowModal(false);
  }

  return <main className="shell">
    <aside className={"sidebar " + (menuOpen ? "sidebar-open" : "")}>
      <div className="brand"><div className="brand-mark"><span>N</span></div><div><b>nexo</b><small>CRM IMOBILIÁRIO</small></div><button className="mobile-close" onClick={() => setMenuOpen(false)}><X size={18}/></button></div>
      <div className="workspace"><div className="workspace-avatar">IM</div><div><b>Imobiliária Modelo</b><small>Plano profissional</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">MENU PRINCIPAL</div>
      <nav>
        {[["Visão geral", LayoutDashboard], ["Leads", Contact], ["Funil comercial", ChartNoAxesCombined], ["Imóveis", Building2], ["Agenda", CalendarDays], ["Marketing", Target], ["Equipe", Users], ["Relatórios", Activity]].map(([label, Icon]: any) =>
          <button key={label} className={"nav-item " + (activeNav === label ? "active" : "")} onClick={() => { setActiveNav(label); setMenuOpen(false); }}><Icon size={18}/><span>{label}</span>{label === "Leads" && <em>{leads.length}</em>}</button>
        )}
      </nav>
      <div className="sidebar-bottom"><button className="nav-item" onClick={() => setActiveNav("Configurações")}><Settings size={18}/>Configurações</button><button className="nav-item"><LifeBuoy size={18}/>Central de ajuda</button><div className="profile"><div className="profile-avatar">CC</div><div><b>Administrador</b><small>Gestor da conta</small></div><ChevronDown size={15}/></div></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div className="top-left"><button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu/></button><span>Workspace</span><span className="slash">/</span><b>{activeNav}</b></div><div className="top-actions"><div className="status"><i/> Sistema operacional</div><button className="icon-button" aria-label="Ajuda"><CircleHelp size={18}/></button><button className="icon-button notification" aria-label="Notificações"><Bell size={18}/><i/></button><div className="top-avatar">CC</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> PAINEL DE INTELIGÊNCIA COMERCIAL</div><h1>Visão geral</h1><p>Acompanhe o desempenho da sua operação imobiliária.</p></div><div className="welcome-actions"><button className="secondary-button"><CalendarDays size={16}/> Últimos 30 dias <ChevronDown size={14}/></button><button className="primary-button" onClick={() => setShowModal(true)}><Plus size={17}/> Novo lead</button></div></div>

        <div className="metrics-grid"><Metric label="Leads recebidos" value="248" change="+18,6%" icon={Users} tone="#8c7cf6"/><Metric label="Em atendimento" value="86" change="+12,3%" icon={MessageCircle} tone="#54a9e8"/><Metric label="Visitas agendadas" value="32" change="+8,2%" icon={CalendarDays} tone="#d49a55"/><Metric label="Negócios fechados" value="14" change="+16,7%" icon={ChartNoAxesCombined} tone="#50b58d"/></div>

        <div className="section-grid">
          <section className="card chart-card"><div className="card-heading"><div><h2>Visão de aquisição</h2><p>Distribuição de leads por canal de origem</p></div><button className="more-button"><SlidersHorizontal size={16}/></button></div><div className="source-layout"><div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>248</strong><span>LEADS</span></div></div></div><div className="source-list">{sourceData.map(s => <div className="source-row" key={s.name}><span className="source-dot" style={{background:s.color}}/><span>{s.name}</span><b>{s.value}%</b></div>)}</div></div><div className="chart-foot"><span><i/> Dados demonstrativos</span><span>Origem do lead, não canal de atendimento</span></div></section>
          <section className="card funnel-card"><div className="card-heading"><div><h2>Funil comercial</h2><p>Oportunidades por etapa</p></div><button className="more-button"><ChevronDown size={16}/></button></div><div className="funnel-list">{[{n:"Novo lead",v:86,w:100,c:"#7969ed"},{n:"Em atendimento",v:64,w:74,c:"#6e78e7"},{n:"Qualificado",v:42,w:49,c:"#638bdc"},{n:"Visita agendada",v:32,w:37,c:"#559ecb"},{n:"Proposta",v:21,w:24,c:"#52aeaa"},{n:"Fechado",v:14,w:16,c:"#50b58d"}].map(x=><div className="funnel-row" key={x.n}><div className="funnel-label"><span>{x.n}</span><b>{x.v}</b></div><div className="funnel-track"><div style={{width:x.w+"%",background:x.c}}/></div></div>)}</div><div className="funnel-foot"><span>Conversão total</span><b>16,3%</b></div></section>
        </div>

        <section className="card leads-card"><div className="leads-heading"><div><h2>Leads recentes</h2><p>Acompanhe os contatos que chegaram à imobiliária.</p></div><button className="text-button" onClick={() => setActiveNav("Leads")}>Ver todos <ArrowUpRight size={15}/></button></div><div className="table-toolbar"><div className="search-box"><Search size={16}/><input placeholder="Buscar lead ou interesse..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={stageFilter} onChange={e=>setStageFilter(e.target.value)}><option>Todos os status</option>{stages.map(s=><option key={s}>{s}</option>)}</select><button className="filter-button"><Filter size={15}/> Filtros</button></div><div className="table-scroll"><table><thead><tr><th>LEAD</th><th>ORIGEM</th><th>CANAL</th><th>ETAPA</th><th>RESPONSÁVEL</th><th>ENTRADA</th></tr></thead><tbody>{filtered.map(l=><tr key={l.id}><td><div className="lead-person"><div className="lead-avatar" style={{background:l.color}}>{l.initials}</div><div><b>{l.name}</b><small>{l.interest}</small></div></div></td><td><span className="source-tag">{l.source}</span></td><td>{l.channel}</td><td><span className={"stage-pill stage-" + l.stage.toLowerCase().replaceAll(" ","-")}>{l.stage}</span></td><td>{l.owner}</td><td className="muted-cell">{l.date}</td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state">Nenhum lead encontrado com esses filtros.</div>}</div><div className="table-footer"><span>Exibindo {filtered.length} de {leads.length} leads de demonstração</span><button onClick={()=>{setQuery("");setStageFilter("Todos os status")}}>Limpar filtros</button></div></section>
        <div className="disclaimer"><Sparkles size={14}/> Protótipo inicial do Nexo CRM. Os indicadores e registros exibidos são fictícios e servem apenas para demonstrar a interface.</div>
      </div>
    </section>

    {showModal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowModal(false)}}><form className="modal" onSubmit={addLead}><div className="modal-head"><div><span className="eyebrow">CADASTRO COMERCIAL</span><h2>Novo lead</h2><p>Adicione um contato à base da imobiliária.</p></div><button type="button" className="icon-button" onClick={()=>setShowModal(false)}><X size={18}/></button></div><label>Nome do contato<input required autoFocus value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Ex.: João da Silva"/></label><label>Imóvel ou região de interesse<input value={newInterest} onChange={e=>setNewInterest(e.target.value)} placeholder="Ex.: Apartamento no Centro"/></label><div className="form-two"><label>Tipo de negócio<select value={newType} onChange={e=>setNewType(e.target.value)}><option>Compra</option><option>Locação</option></select></label><label>Origem do lead<select value={newSource} onChange={e=>setNewSource(e.target.value)}>{["Meta Ads","Google Ads","WhatsApp","Instagram orgânico","Facebook orgânico","Indicação"].map(s=><option key={s}>{s}</option>)}</select></label></div><div className="modal-note">O canal de atendimento e o corretor responsável poderão ser definidos posteriormente.</div><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setShowModal(false)}>Cancelar</button><button type="submit" className="primary-button"><Plus size={16}/> Cadastrar lead</button></div></form></div>}
  </main>;
}
