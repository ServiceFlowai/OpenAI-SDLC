import { ArrowUpRight, CheckCircle2, Hash, Plus, Search, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const projects = [
  {
    id: 'supplier-forecast',
    title: 'Supplier Forecast-to-Commit Agent for Inventory Reservation and Automated PR/PO Commit',
    owner: 'Izak Erasmus',
    priority: 'High',
    phase: 'Run',
    status: 'Complete',
    problem: 'Procurement spends significant time chasing top-tier suppliers for finished goods due to stockouts and manual communication.',
  },
  {
    id: 'onboarding',
    title: 'OpenAI User Onboarding, Enablement & Adoption Scorecard',
    owner: 'Izak Erasmus',
    priority: 'High',
    phase: 'Design',
    status: 'Not Started',
    problem: 'Customers and internal users lack a consistent, measurable onboarding and enablement path for OpenAI products.',
  },
  {
    id: 'procure-to-pay',
    title: 'Procure to Pay AI Agent',
    owner: 'Finance Department',
    priority: 'High',
    phase: 'Completed',
    status: 'Error',
    problem: 'The current procure to pay process is manual and prone to errors, leading to delays and inefficiencies.',
  },
]

export function ProjectsPage() {
  return (
    <section>
      <div className="row">
        <h1>Projects</h1>
        <button className="btn"><Plus size={16}/> New Project</button>
      </div>
      <div className="row">
        <div className="input"><Search size={16}/>Search projects...</div>
        <div className="select">All</div>
      </div>
      <div className="grid3">
        {projects.map((p) => (
          <article className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p className="muted-sm">{p.problem}</p>
            <div className="badge-row">
              <span className="badge red">{p.priority}</span>
              <span className={`badge ${p.status === 'Complete' ? 'green' : p.status === 'Error' ? 'red' : 'gray'}`}>{p.status}</span>
              <span className="muted-sm">Phase: {p.phase}</span>
            </div>
            <div className="row between">
              <span className="muted-sm">{p.owner}</span>
              <Link to={`/projects/${p.id}/room`} className="link-btn">Open <ArrowUpRight size={14}/></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ChatRoomPage() {
  const channels = ['intake', 'requirements', 'architecture', 'dev', 'qa', 'release']
  const messages = [
    '**New Project Created:** Procure to Pay AI Agent',
    '**Business Owner:** Finance Department  **Data Sensitivity:** Internal  **Priority:** High',
    '**Problem Statement:** The current procure to pay process is manual and prone to errors...',
    '**Target KPI:** Reduce processing time by 30%',
  ]
  return (
    <section className="chat-shell">
      <aside className="chat-left card">
        <h3>Procure to Pay AI Agent</h3>
        <Link to="/process" className="process-btn">SDLC Process</Link>
        <div className="list-stack">
          {channels.map((c, i) => <button key={c} className={`channel ${i===0?'active':''}`}><Hash size={16}/>{c}</button>)}
        </div>
      </aside>
      <div className="chat-main card">
        <h3>#intake</h3>
        <div className="list-stack">
          {messages.map((m, i) => (
            <div key={i} className="msg-row">
              <div className="avatar-sm">SY</div>
              <div>
                <b>System</b>
                <p>{m}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="composer"><input placeholder="Message #intake..."/><button className="btn"><Send size={16}/></button></div>
      </div>
    </section>
  )
}

export function ProcessPage() {
  const steps = ['AI Governance', 'Design', 'Build', 'Deploy', 'Test', 'Run', 'Complete']
  return (
    <section>
      <h1>SDLC Process</h1>
      <p className="muted">End-to-end workflow view of each project's sprint lifecycle</p>
      <div className="card">
        <h3>Procure to Pay AI Agent</h3>
        <p className="muted-sm">The current procure to pay process is manual and prone to errors, leading to delays and inefficiencies in processing orders and payments.</p>
        <div className="process">
          {steps.map((s, i) => (
            <div key={s} className="step">
              <div className={`dot ${i === 4 ? 'amber' : 'gray'}`}>{i + 1}</div>
              <b>{s}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="row between"><h2>Test & Validate</h2><button className="btn">Complete Sprint</button></div>
        <div className="tabs"><button className="tab active">E2E Walkthrough</button><button className="tab">Deploy Health</button><button className="tab">AI Technical Review</button><button className="tab">Business Validation</button></div>
        <div className="row between"><div><h3>AI E2E Walkthrough <span className="badge green">passed</span></h3></div><div className="row"><button className="ghost">Playback</button><button className="btn">Run E2E Test</button></div></div>
      </div>
    </section>
  )
}

export function GovernancePage(){
  return <section><h1>AI Governance</h1><p className='muted'>Manage governance profiles · guardrails, branding, ROI rules & workflow tiers</p><div className='split-layout'><div className='card'><h3>Profiles</h3><div className='list-stack'><div className='list-item selected'>HCLTech - OpenAI Codex <span className='subtle'>Default</span></div><div className='list-item'>Default Enterprise</div><div className='list-item'>Regulated Industry</div></div></div><div className='card'><div className='row between'><h3>HCLTech - OpenAI Codex</h3><button className='btn'>Save</button></div><div className='tabs'><button className='tab active'>Guardrails</button><button className='tab'>Branding</button><button className='tab'>ROI Rules</button><button className='tab'>Workflow Tiers</button></div><div className='grid2'><div className='box-lite'>Data Classification Required</div><div className='box-lite'>Security Review Required</div><div className='box-lite'>Penetration Testing</div><div className='box-lite'>Architecture Review</div></div></div></div></section>
}
export function BulkUploadPage(){return <Simple title='Bulk Upload' subtitle='Upload multiple use cases from a file or add them inline.'/>}
export function TasksPendingPage(){return <Simple title='Tasks Pending' subtitle='Human-in-the-loop tasks awaiting action.'/>}

export function WorkflowBuilderPage() {
  const steps = ['AI Governance', 'Design', 'Build', 'Deploy', 'Test', 'Run', 'Complete']
  return (
    <section>
      <h1>Workflow Builder</h1>
      <p className="muted">Process Template + Workflow Templates with visual flow preview</p>
      <div className="split-layout">
        <div className="card"><h3>Default Process Template</h3><div className="list-stack">{steps.map((s, i) => <div key={s} className="list-item"><span className="pill">{i+1}</span>{s}<span className="subtle">{i < 5 ? 'automated':'human'}</span></div>)}</div></div>
        <div className="card"><h3>Process Flow Preview</h3><div className="mini-flow"><div className="node">Governance</div><div className="flow-line"/><div className="node active">Design</div><div className="flow-line"/><div className="node">Build</div><div className="flow-line"/><div className="node">Deploy</div></div></div>
      </div>
    </section>
  )
}

export function AgentsPage(){
  return <section><h1>Agents</h1><p className='muted'>Agent library with edit, test, deploy, and marketplace actions</p><div className='split-layout'><div className='card'><div className='row between'><h3>Agent Library</h3><span className='badge gray'>13</span></div><div className='input'>Search agents...</div><div className='tabs'><button className='tab active'>All Categories</button><button className='tab'>All Types</button></div><div className='list-stack'><div className='list-item selected'>Solution Architect <span className='subtle'>draft</span></div><div className='list-item'>Governance Classifier</div><div className='list-item'>Requirements Analyst</div><div className='list-item'>Code Generator</div></div></div><div className='card'><div className='row between'><h3>Edit Agent</h3><div className='row'><button className='ghost'>Cancel</button><button className='btn'>Update</button></div></div><div className='tabs'><button className='tab active'>Configuration</button><button className='tab'>System Prompt</button><button className='tab'>Tools</button><button className='tab'>Agent Flow</button></div><div className='grid2'><div className='box-lite'>Agent Name: Solution Architect</div><div className='box-lite'>Role: Architect</div><div className='box-lite'>Category: General</div><div className='box-lite'>Model: openai/gpt-5.2</div></div></div></div></section>
}

export function MultiAgentPage() {
  return (
    <section>
      <h1>Multi-Agent Builder</h1>
      <p className="muted">Node palette + orchestration canvas + node properties</p>
      <div className="split-layout">
        <div className="card">
          <h3>New Multi-Agent Workflow</h3>
          <div className="badge-row"><span className="badge gray">0 agents</span><span className="badge gray">2 connections</span></div>
          <div className="tabs"><button className="tab">Nodes</button><button className="tab">Agents</button><button className="tab active">Patterns</button></div>
          <div className="list-stack">
            <div className="list-item">Sequential</div>
            <div className="list-item">Parallel</div>
            <div className="list-item selected">Swarm</div>
            <div className="list-item">Hierarchical</div>
          </div>
          <button className="ghost wide">Auto-Layout swarm</button>
        </div>
        <div className="card">
          <div className="row between"><h3>New Multi-Agent Workflow <span className="badge gray">Swarm</span></h3><div className="row"><button className="ghost">Save</button><button className="btn">Run</button></div></div>
          <div className="canvas">
            <div className="canvas-node">User Request</div>
            <div className="canvas-node active">Swarm Controller</div>
            <div className="canvas-node output">Final Response</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function IntegrationsPage(){return <Simple title='Application Integrations' subtitle='Manage webhooks and connected systems.'/>}
export function CommunicationsPage(){return <Simple title='Communications' subtitle='Manage Twilio channels and message history.'/>}
export function OpenAIIntegrationPage(){return <Simple title='OpenAI ChatGPT Integration' subtitle='Connect via MCP server URL and tools.'/>}
export function SettingsPage(){return <Simple title='Settings' subtitle='Configure AI provider and step automation.'/>}

export function KpiPage(){
  const activity=[{d:'Feb 6',p:2,c:3},{d:'Mar 2',p:18,c:98},{d:'Mar 6',p:5,c:15}]
  const status=[{name:'Completed',value:53},{name:'Failed',value:36},{name:'Pending',value:22}]
  return <section><h1>KPI Dashboard</h1><div className='grid4'><Metric t='Total Projects' v='20'/><Metric t='Avg Cycle Time' v='5.2d'/><Metric t='Codex Tasks' v='113'/><Metric t='PRs Generated' v='53'/></div><div className='grid4'><Metric t='Monthly Actions' v='34'/><Metric t='Monthly Tokens' v='146k'/><Metric t='Avg Process Time' v='74.9h'/><Metric t='E2E Pass Rate' v='95%'/></div><div className='grid2'><div className='card'><h3>Activity Trend</h3><div style={{height:280}}><ResponsiveContainer><BarChart data={activity}><CartesianGrid strokeDasharray='3 3'/><XAxis dataKey='d'/><YAxis/><Tooltip/><Legend/><Bar dataKey='p' fill='#10a37f'/><Bar dataKey='c' fill='#2f62ff'/></BarChart></ResponsiveContainer></div></div><div className='card'><h3>Codex Task Status</h3><div style={{height:280}}><ResponsiveContainer><PieChart><Pie data={status} dataKey='value' nameKey='name' cx='50%' cy='50%' outerRadius={90} fill='#10a37f' label/></PieChart></ResponsiveContainer></div></div></div></section>
}

export function FinancePage(){return <section><h1>Finance & Billing</h1><div className='grid4'><Metric t='Total Actions' v='34'/><Metric t='Monthly Cost' v='$43.80'/><Metric t='Tokens Used' v='146k'/><Metric t='Avg Cost/Action' v='$1.29'/></div><div className='card'><h3>Action Breakdown</h3><ul><li>AI Reviews: 6</li><li>Builds: 28</li><li>Deploys: 0</li></ul></div></section>}

function Simple({title, subtitle}:{title:string, subtitle:string}){return <section><h1>{title}</h1><p className='muted'>{subtitle}</p><div className='card'><p>This page is scaffolded per the SDLC recreation script and ready for data hooks and edge function integration.</p><div className='badge-row'><span className='badge green'><CheckCircle2 size={14}/> UI Ready</span><span className='badge blue'><ArrowUpRight size={14}/> Integration Pending</span></div></div></section>}
function Metric({t,v}:{t:string,v:string}){return <div className='card'><p className='muted'>{t}</p><h2>{v}</h2></div>}
