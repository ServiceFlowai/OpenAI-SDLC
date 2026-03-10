import { Bot, Boxes, Building2, Cable, ChartColumn, ClipboardCheck, GitBranch, HandCoins, ListChecks, Phone, Settings, Shield, Workflow } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const items = [
  ['Projects', '/projects', Building2],
  ['Process', '/process', GitBranch],
  ['AI Governance', '/governance', Shield],
  ['Bulk Upload', '/bulk-upload', Boxes],
  ['Tasks Pending', '/tasks-pending', ClipboardCheck],
  ['Workflow Builder', '/workflow-builder', Workflow],
  ['Agents', '/agents', Bot],
  ['Multi-Agent Builder', '/multi-agent', ListChecks],
  ['KPI Dashboard', '/kpi', ChartColumn],
  ['Finance', '/finance', HandCoins],
  ['Integrations', '/integrations', Cable],
  ['Communications', '/communications', Phone],
  ['OpenAI Integration', '/openai-integration', Bot],
  ['Settings', '/settings', Settings],
] as const

export function AppShell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2>OpenAI SDLC Development</h2>
        <p className="nav-label">NAVIGATION</p>
        {items.map(([label, path, Icon]) => (
          <NavLink key={path} to={path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </aside>
      <div className="content-wrap">
        <header className="topbar"><span>SDLC Factory</span><div className="avatar">U</div></header>
        <main className="main"><Outlet /></main>
      </div>
    </div>
  )
}
