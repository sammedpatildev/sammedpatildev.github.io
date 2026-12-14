import { useState } from 'react'
import {
  FaServer,
  FaDatabase,
  FaBolt,
  FaShieldAlt,
  FaNetworkWired,
  FaCheckCircle,
} from 'react-icons/fa'
import { TbBrandOpenai } from 'react-icons/tb'
import { RevealSection } from './MotionPrimitives'

interface ArchitectureSystem {
  id: string
  name: string
  category: string
  badge: string
  problem: string
  solution: string
  metrics: { label: string; value: string; change: string }[]
  nodes: {
    id: string
    title: string
    tech: string
    role: string
    icon: React.ReactNode
    color: string
  }[]
  flow: string[]
}

const SYSTEMS: ArchitectureSystem[] = [
  {
    id: 'roninfc',
    name: 'RoninFC Combat Platform',
    category: 'Backend APIs, Payments & OAuth2/JWT',
    badge: 'Primary Backend Owner',
    problem:
      'Needed a secure, scalable backend to handle athlete onboarding, coach management, event registrations, tournament scheduling, and subscription payments.',
    solution:
      'Built RESTful APIs with Django & DRF, secured endpoints with OAuth2/JWT token-based access control, integrated Razorpay payment processing with webhook handlers, and managed media via AWS S3.',
    metrics: [
      { label: 'Authentication', value: 'OAuth2 / JWT', change: 'Token-Based Access Control' },
      { label: 'Payments', value: 'Razorpay', change: 'Subscriptions & Webhooks' },
      { label: 'Media Storage', value: 'AWS S3', change: 'Cloud Object Management' },
      { label: 'Core Stack', value: 'Django / DRF', change: 'PostgreSQL + Redis' },
    ],
    nodes: [
      {
        id: 'gateway',
        title: 'Nginx & Gunicorn',
        tech: 'Nginx / SSL',
        role: 'Reverse proxy, SSL termination, WSGI request routing',
        icon: <FaShieldAlt />,
        color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      },
      {
        id: 'core',
        title: 'Django REST API',
        tech: 'Python / DRF',
        role: 'Athlete onboarding, coach & tournament scheduling APIs',
        icon: <FaServer />,
        color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      },
      {
        id: 'payments',
        title: 'Razorpay & OAuth2/JWT',
        tech: 'Webhooks / JWT',
        role: 'Subscription webhook handlers & role-based API security',
        icon: <FaBolt />,
        color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      },
      {
        id: 'db',
        title: 'PostgreSQL & AWS S3',
        tech: 'Postgres / S3',
        role: 'Relational data models and athlete media storage',
        icon: <FaDatabase />,
        color: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
      },
    ],
    flow: ['API Request', 'Nginx + Gunicorn', 'OAuth2/JWT Auth', 'Django REST Core', 'PostgreSQL & AWS S3'],
  },
  {
    id: 'mhealth',
    name: 'MHealth Healthcare Platform',
    category: 'Healthcare APIs, Async Queues & AI Workflows',
    badge: 'AimedAt Solutions',
    problem:
      'Healthcare workflows required reliable doctor-patient scheduling, lab report processing, personalized diet logic, and timely automated reminders without blocking API requests.',
    solution:
      'Designed REST APIs for scheduling, healthcare metrics, and lab reports; implemented personalized diet recommendation logic; offloaded reminders to Celery & Redis; and contributed to healthcare AI integration workflows.',
    metrics: [
      { label: 'Task Queues', value: 'Celery + Redis', change: 'Async Reminders & Jobs' },
      { label: 'Recommendations', value: 'Diet Logic', change: 'Personalized Workflows' },
      { label: 'AI Integration', value: 'GenAI / LLM', change: 'Healthcare AI Workflows' },
      { label: 'Database', value: 'PostgreSQL', change: 'Optimized ORM Models' },
    ],
    nodes: [
      {
        id: 'api',
        title: 'Django / FastAPI',
        tech: 'Python / DRF',
        role: 'Doctor-patient scheduling, metrics & lab report APIs',
        icon: <FaServer />,
        color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      },
      {
        id: 'ai',
        title: 'AI & Diet Engine',
        tech: 'Python / LLM APIs',
        role: 'Personalized diet logic & healthcare AI integration',
        icon: <TbBrandOpenai />,
        color: 'text-pink-400 border-pink-500/30 bg-pink-500/10',
      },
      {
        id: 'queue',
        title: 'Celery Worker Pool',
        tech: 'Celery + Redis',
        role: 'Scheduled reminders and asynchronous background jobs',
        icon: <FaBolt />,
        color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      },
      {
        id: 'db',
        title: 'PostgreSQL',
        tech: 'Django ORM',
        role: 'Indexed relational records for patients & lab reports',
        icon: <FaDatabase />,
        color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      },
    ],
    flow: ['Scheduling / Lab API', 'Django REST Core', 'Diet & AI Workflow', 'Celery + Redis Queue', 'PostgreSQL DB'],
  },
  {
    id: 'genai-rag',
    name: 'GenAI & RAG Backend Workflow',
    category: 'LLM APIs, Embeddings & Semantic Search',
    badge: 'GenAI & LLM',
    problem:
      'Document-based AI features need structured prompt engineering, reliable LLM API integration, and semantic retrieval over domain data rather than raw ungrounded completions.',
    solution:
      'Integrated OpenAI and Google Gemini APIs into Python backends using prompt engineering, text embeddings, vector databases, and Retrieval-Augmented Generation (RAG) concepts.',
    metrics: [
      { label: 'LLM Providers', value: 'OpenAI / Gemini', change: 'API Integration' },
      { label: 'Retrieval', value: 'RAG Pipeline', change: 'Context-Grounded' },
      { label: 'Search', value: 'Vector DBs', change: 'Embeddings & Semantic' },
      { label: 'Agents', value: 'LangGraph', change: 'Stateful Workflows' },
    ],
    nodes: [
      {
        id: 'query',
        title: 'Backend API Endpoint',
        tech: 'FastAPI / DRF',
        role: 'Accepts user prompts and document ingestion requests',
        icon: <FaNetworkWired />,
        color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      },
      {
        id: 'retriever',
        title: 'Embeddings & Vector DB',
        tech: 'Semantic Search',
        role: 'Generates embeddings and retrieves relevant context chunks',
        icon: <FaDatabase />,
        color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      },
      {
        id: 'llm',
        title: 'OpenAI / Gemini API',
        tech: 'Prompt Engineering',
        role: 'Synthesizes grounded responses from retrieved context',
        icon: <TbBrandOpenai />,
        color: 'text-pink-400 border-pink-500/30 bg-pink-500/10',
      },
      {
        id: 'orchestrator',
        title: 'LangGraph / Tasks',
        tech: 'Python / Celery',
        role: 'Handles multi-step AI agent flows & async processing',
        icon: <FaBolt />,
        color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      },
    ],
    flow: ['User Prompt', 'Embedding Generation', 'Vector DB Search', 'OpenAI / Gemini LLM', 'Grounded API Response'],
  },
  {
    id: 'cmdc',
    name: 'CMDC Cloud & Indina Commerce',
    category: 'Provisioning Queues, Validation & Retries',
    badge: 'AimedAt Solutions',
    problem:
      'Domain provisioning requests and external e-commerce service calls risked malformed payloads, transient failures, and slow synchronous APIs.',
    solution:
      'Implemented strict Django serializer validation, refactored ORM relationships, offloaded domain provisioning to Celery workers, and added retries for external service calls.',
    metrics: [
      { label: 'Validation', value: 'DRF Serializers', change: 'Schema Constraints' },
      { label: 'Reliability', value: 'Auto Retries', change: 'Lower Transient Failures' },
      { label: 'Provisioning', value: 'Celery Jobs', change: 'Automated Background' },
      { label: 'Auth', value: 'JWT / OTP / RBAC', change: 'Role-Based Access' },
    ],
    nodes: [
      {
        id: 'api',
        title: 'Django REST API',
        tech: 'Python / DRF',
        role: 'Strict serializer validation & JWT/OTP/RBAC auth',
        icon: <FaServer />,
        color: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
      },
      {
        id: 'retries',
        title: 'Resilient Integrations',
        tech: 'Retry Policies',
        role: 'External service retries for reliable catalog & orders',
        icon: <FaShieldAlt />,
        color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
      },
      {
        id: 'workers',
        title: 'Celery Provisioner',
        tech: 'Celery / Redis',
        role: 'Automated domain provisioning background jobs',
        icon: <FaBolt />,
        color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
      },
      {
        id: 'db',
        title: 'PostgreSQL & Redis',
        tech: 'Postgres / ORM',
        role: 'Refactored ORM relationships & indexed queries',
        icon: <FaDatabase />,
        color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
      },
    ],
    flow: ['API Request', 'Serializer Validation', 'JWT / RBAC Check', 'Celery & Retry Queue', 'PostgreSQL DB'],
  },
]

export default function ProfessionalArchitectureVisualizer() {
  const [activeSystemId, setActiveSystemId] = useState(SYSTEMS[0].id)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)

  const activeSystem = SYSTEMS.find((s) => s.id === activeSystemId) || SYSTEMS[0]

  return (
    <section id="architecture" className="py-16 md:py-24 border-b border-white/[0.06] relative">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
            02. Systems Architecture
          </span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Production Microservice Architectures
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Interactive breakdown of backend architectures and GenAI/RAG workflows engineered by Sammed Patil. Inspect request flows, async Celery/Redis queues, and service integrations.
          </p>
        </div>

        {/* System Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {SYSTEMS.map((sys) => {
            const isSelected = sys.id === activeSystemId
            return (
              <button
                key={sys.id}
                onClick={() => {
                  setActiveSystemId(sys.id)
                  setSelectedNode(null)
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-purple-500/50 bg-purple-500/10 shadow-[0_4px_20px_rgba(168,85,247,0.15)] text-white'
                    : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] text-zinc-400 hover:text-white'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-purple-400 mb-1">
                  {sys.badge}
                </div>
                <div className="text-sm font-bold truncate">{sys.name}</div>
                <div className="text-[11px] text-zinc-500 truncate mt-0.5">{sys.category}</div>
              </button>
            )
          })}
        </div>

        {/* Active System Architecture Workbench Card */}
        <div className="linear-card rounded-3xl p-6 sm:p-8 space-y-6">
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div>
              <div className="text-xs font-mono text-purple-400 uppercase tracking-wider mb-1">
                {activeSystem.category}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{activeSystem.name}</h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit">
              <FaCheckCircle />
              <span>Production Deployed & Verified</span>
            </div>
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-bold block">
                [Engineering Bottleneck]
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{activeSystem.problem}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                [Architectural Solution]
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{activeSystem.solution}</p>
            </div>
          </div>

          {/* Pipeline Execution Stepper */}
          <div>
            <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
              Data & Execution Pipeline
            </div>
            <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-2xl bg-black/40 border border-white/5">
              {activeSystem.flow.map((step, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-xs font-semibold">
                    <span className="text-zinc-500 mr-1.5">{idx + 1}.</span>
                    {step}
                  </span>
                  {idx < activeSystem.flow.length - 1 && (
                    <span className="text-zinc-600 font-bold select-none">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Microservice Topology Nodes */}
          <div>
            <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Microservice Topology</span>
              <span className="text-[11px] text-zinc-500">Click node to inspect</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {activeSystem.nodes.map((node) => {
                const isSelected = selectedNode === node.id
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(isSelected ? null : node.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-purple-400/80 bg-purple-500/15 shadow-[0_0_20px_rgba(168,85,247,0.25)]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl border text-base ${node.color}`}>
                        {node.icon}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full">
                        {node.tech}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white">{node.title}</div>
                    <div className="text-xs text-zinc-400 mt-1 leading-snug">{node.role}</div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Production Benchmarks Strip */}
          <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activeSystem.metrics.map((metric, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="text-xl sm:text-2xl font-black font-mono text-white">{metric.value}</div>
                <div className="text-xs font-bold text-zinc-300 font-mono mt-0.5">{metric.label}</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-0.5">{metric.change}</div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
