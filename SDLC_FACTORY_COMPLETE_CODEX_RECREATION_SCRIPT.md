# SDLC Factory — Complete Codex Recreation Script

> **Purpose**: This document is a comprehensive, step-by-step build script that an AI code generation agent (OpenAI Codex, ChatGPT, or similar) can follow to recreate the SDLC Factory application from scratch.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [Database Schema](#3-database-schema)
4. [Design System](#4-design-system)
5. [App Shell & Navigation](#5-app-shell--navigation)
6. [Pages & Components](#6-pages--components)
7. [Custom Hooks (Data Layer)](#7-custom-hooks-data-layer)
8. [Edge Functions (Backend)](#8-edge-functions-backend)
9. [MCP Server (ChatGPT Integration)](#9-mcp-server-chatgpt-integration)
10. [Environment Variables & Secrets](#10-environment-variables--secrets)
11. [Deployment & Infrastructure](#11-deployment--infrastructure)
12. [Component Architecture](#12-component-architecture)

---

## 1. Project Overview

**SDLC Factory** is a full-stack AI-powered Software Development Lifecycle management platform. It automates the entire build pipeline: project intake → AI governance assessment → requirement generation → AI code generation (via OpenAI Codex) → GitHub PR creation → Vercel deployment → AI code review → E2E testing → citizen feedback → iterative sprints.

### Core Capabilities
- Project Intake Portal
- AI Governance
- Agentic Sprint Pipeline (Governance → Design → Build → Deploy → Test → Run → Complete)
- AI Code Generation (OpenAI Codex API + Lovable AI Gateway)
- GitHub Integration
- Vercel Auto-Deploy
- AI Reviews (Security, Responsible AI, Functional, Performance)
- E2E Testing
- Citizen Feedback
- Finance & Billing
- KPI Dashboard
- MCP Server for ChatGPT
- Multi-Agent System
- Agent Library & Builder
- Slack-like project chat channels
- Workflow Builder (React Flow)
- Bulk Upload (Excel/CSV)
- Communications (Twilio SMS/voice)
- Webhook Integrations
- Deployment Health Check
- Guided Walkthrough

---

## 2. Tech Stack & Dependencies

### Frontend
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Zustand (minimal client state)
- React Query for server state
- React Router v6
- Recharts
- React Flow + @dnd-kit
- react-hook-form + zod
- Sonner
- react-markdown
- xlsx

### Backend (Supabase Edge Functions)
- Deno runtime
- PostgreSQL (Supabase)
- Supabase Auth (not currently enforced)
- Supabase Realtime (`postgres_changes`)
- Lovable AI Gateway
- OpenAI Responses API
- MCP via `mcp-lite` + Hono
- Twilio integrations

### NPM Dependencies (exact)
```json
{
  "@hookform/resolvers": "^3.10.0",
  "@supabase/supabase-js": "^2.98.0",
  "@tanstack/react-query": "^5.90.21",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "cmdk": "^1.1.1",
  "date-fns": "^3.6.0",
  "embla-carousel-react": "^8.6.0",
  "input-otp": "^1.4.2",
  "lucide-react": "^0.462.0",
  "next-themes": "^0.3.0",
  "react": "^18.3.1",
  "react-day-picker": "^8.10.1",
  "react-dom": "^18.3.1",
  "react-hook-form": "^7.61.1",
  "react-markdown": "9.0.3",
  "react-resizable-panels": "^2.1.9",
  "react-router-dom": "^6.30.1",
  "reactflow": "^11.11.4",
  "recharts": "^2.15.4",
  "sonner": "^1.7.4",
  "tailwind-merge": "^2.6.0",
  "tailwindcss-animate": "^1.0.7",
  "vaul": "^0.9.9",
  "xlsx": "^0.18.5",
  "zod": "^3.25.76",
  "zustand": "^5.0.11"
}
```

---

## 3. Database Schema

Create 31 core tables in Supabase/PostgreSQL with RLS disabled for current no-auth mode.

### Core tables
- `projects`
- `messages`
- `sprint_iterations`
- `requirements`
- `codex_tasks`
- `reviews`
- `deployments`
- `ai_agents`
- `agent_version_snapshots`
- `ai_provider_config`
- `project_settings`
- `governance_profiles`
- `project_governance`
- `workflow_templates`
- `sdlc_process_template`
- `action_logs`
- `monthly_usage_snapshots`
- `project_finance`
- `invoices`
- `email_templates`
- `citizen_requests`
- `e2e_test_runs`
- `e2e_test_steps`
- `project_specifications`
- `workflows`
- `architect_questions`
- `bulk_uploads`
- `bulk_upload_items`
- `communication_channels`
- `conversation_messages`
- `webhook_integrations`

Enable realtime on key tables:
- `sprint_iterations`
- `reviews`
- `deployments`
- `codex_tasks`
- `conversation_messages`

### Seed data
- Default governance profile
- Default AI provider config
- Default SDLC process template (7 steps)
- Default AI agents (Requirements Agent, Build Agent, Security Reviewer, Architect Agent)
- SAP agent templates with robust flow definitions

---

## 4. Design System

### Color Palette
- OpenAI-inspired semantic token palette (light + dark)
- Primary: `#10a37f`
- Dark sidebar base around `#202123`

### Design Principles
- Clean white surfaces with restrained green accents
- Enterprise polish and generous spacing
- shadcn/ui component patterns across all screens
- Lucide iconography
- Söhne/system fallback typography
- Governance profile branding overrides supported

---

## 5. App Shell & Navigation

### Routes
- `/` → redirect `/projects`
- `/projects`, `/projects/new`, `/projects/:projectId/room`
- `/process`, `/governance`, `/workflow-builder`, `/kpi`, `/finance`
- `/agents`, `/multi-agent`, `/openai-integration`, `/settings`
- `/tasks-pending`, `/bulk-upload`, `/integrations`, `/communications`

### App Shell
- Left collapsible dark sidebar + top bar + content outlet
- Sidebar items (14): Projects, Process, AI Governance, Bulk Upload, Tasks Pending, Workflow Builder, Agents, Multi-Agent Builder, KPI Dashboard, Finance, Integrations, Communications, OpenAI Integration, Settings

---

## 6. Pages & Components

Pages to build:
- Projects
- New Project
- Chat Room
- Process (core pipeline page)
- Governance
- Agents
- Multi-Agent Builder
- KPI Dashboard
- Finance
- Settings
- Workflow Builder
- Bulk Upload
- Communications
- Integrations
- Tasks Pending
- OpenAI Integration
- Sprint Pipeline

Use consistent container/layout conventions, semantic tokens, shadcn form controls, and clear loading/empty states.

---

## 7. Custom Hooks (Data Layer)

Key hooks include:
- Projects: `useProjects`, `useProject`, `useCreateProject`
- Sprint pipeline: `useSprintIterations`, `useCreateSprint`, `useUpdateSprintStatus`, `useSprintRealtime`
- Requirements/Reviews/Deployments/Codex tasks hooks
- Agents/Governance/Workflow hooks
- Finance/billing/action log hooks
- Settings/provider hooks
- Messages/citizen request hooks
- KPI and bulk-upload hooks

All hooks use Supabase + React Query.

---

## 8. Edge Functions (Backend)

Implement Supabase edge functions:
- `trigger-codex`
- `process-codex`
- `generate-project`
- `generate-requirements`
- `ai-review`
- `assess-governance`
- `github-integration`
- `e2e-test-agent`
- `e2e-fix-rerun`
- `architect-agent`
- `advance-agent`
- `deployment-health-check`
- `process-bulk-upload`
- `tts`
- `test-ai-connection`
- `twilio-send`
- `twilio-webhook`
- `mcp-server`

Patterns:
- Dispatcher/worker for Codex builds
- Dual AI-provider execution path
- GitHub branch/PR automation
- Requirement batching
- Stale task auto-fail logic

---

## 9. MCP Server (ChatGPT Integration)

Endpoint:
`POST https://{SUPABASE_PROJECT_ID}.supabase.co/functions/v1/mcp-server`

Tools grouped as:
- Project tools (`list_projects`, `get_project_details`, `update_project`)
- Codex tools (`trigger_build`, `list_builds`, `get_build_status`)
- Architect tools (`architect_chat`, `create_project_full`, `advance_phase`, etc.)

Structure:
```text
supabase/functions/mcp-server/
├── index.ts
├── deno.json
├── utils.ts
└── tools/
    ├── project-tools.ts
    ├── codex-tools.ts
    └── architect-tools.ts
```

---

## 10. Environment Variables & Secrets

### Supabase function secrets
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_ANON_KEY`
- `GITHUB_TOKEN`
- `LOVABLE_API_KEY`
- `OPENAI_API_KEY`
- `VERCEL_TOKEN`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`

### Frontend `.env`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID`

---

## 11. Deployment & Infrastructure

- Production custom domain example: `https://sdlc.serviceflow.ai`
- MCP URL under Supabase functions endpoint
- `verify_jwt = false` on all relevant functions in `supabase/config.toml`
- Connect ChatGPT using Streamable HTTP transport

---

## 12. Component Architecture

```text
src/
├── App.tsx
├── components/
│   ├── AppShell.tsx
│   ├── AppSidebar.tsx
│   ├── TopBar.tsx
│   ├── CitizenFeedbackWidget.tsx
│   ├── GuidedWalkthrough.tsx
│   ├── ArchitectVoiceAgent.tsx
│   ├── VoiceRecordButton.tsx
│   ├── agents/
│   └── sprint/
├── hooks/
├── pages/
├── store/
├── types/
└── lib/
```

---

## Summary Build Order

1. Create Supabase project + run migrations
2. Seed baseline system data
3. Set required secrets
4. Initialize Vite + React stack and deps
5. Implement design system and shadcn components
6. Build app shell + routes
7. Implement data hooks
8. Implement pages/components
9. Deploy edge functions + MCP server
10. Connect ChatGPT MCP
11. Validate E2E flow from project creation to deployment

---

*Generated from SDLC Factory codebase — March 2026.*
