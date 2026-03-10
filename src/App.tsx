import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AgentsPage, BulkUploadPage, ChatRoomPage, CommunicationsPage, FinancePage, GovernancePage, IntegrationsPage, KpiPage, MultiAgentPage, OpenAIIntegrationPage, ProcessPage, ProjectsPage, SettingsPage, TasksPendingPage, WorkflowBuilderPage } from './pages/pages'

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Navigate to="/projects" replace />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId/room" element={<ChatRoomPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/governance" element={<GovernancePage />} />
        <Route path="/bulk-upload" element={<BulkUploadPage />} />
        <Route path="/tasks-pending" element={<TasksPendingPage />} />
        <Route path="/workflow-builder" element={<WorkflowBuilderPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/multi-agent" element={<MultiAgentPage />} />
        <Route path="/kpi" element={<KpiPage />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/communications" element={<CommunicationsPage />} />
        <Route path="/openai-integration" element={<OpenAIIntegrationPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
