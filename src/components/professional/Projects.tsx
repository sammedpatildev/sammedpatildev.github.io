import { FaGithub, FaExternalLinkAlt, FaCheck } from 'react-icons/fa'
import { RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives'

interface ProjectItem {
  title: string
  category: string
  company: string
  highlights: string[]
  stack: string[]
  githubUrl: string
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    title: 'GenAI & RAG Integration Workflows',
    category: 'Applied GenAI, LLM APIs & Semantic Search',
    company: 'GenAI & LLM Foundations',
    highlights: [
      'Integrated OpenAI and Google Gemini APIs into Python backend services to power AI-assisted application features.',
      'Applied prompt engineering, text embeddings, and Retrieval-Augmented Generation (RAG) for document-based Q&A workflows.',
      'Explored vector databases, semantic search, and stateful LangGraph agent concepts for multi-step AI tasks.',
    ],
    stack: ['Python', 'OpenAI API', 'Google Gemini API', 'RAG', 'Embeddings', 'Vector Databases', 'LangGraph', 'FastAPI / DRF'],
    githubUrl: 'https://github.com/sammedpatildev',
  },
  {
    title: 'RoninFC Combat Sports Platform',
    category: 'Backend Architecture, Payments & OAuth2/JWT',
    company: 'AimedAt Solutions PVT LTD',
    highlights: [
      'Took primary backend ownership for athlete onboarding, coach management, event registration, and tournament scheduling REST APIs.',
      'Integrated Razorpay payment processing and webhook handlers for subscription workflows, plus AWS S3-based media management.',
      'Implemented OAuth2/JWT authentication securing REST APIs with token-based access control.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'OAuth2 / JWT', 'AWS S3', 'Razorpay'],
    githubUrl: 'https://github.com/sammedpatildev',
  },
  {
    title: 'MHealth Healthcare Management Platform',
    category: 'Healthcare Backend APIs & AI Integration',
    company: 'AimedAt Solutions PVT LTD',
    highlights: [
      'Developed backend APIs for doctor-patient scheduling, healthcare metrics, and laboratory report workflows.',
      'Implemented business logic for personalized diet recommendation workflows and healthcare-related AI integration workflows.',
      'Used Celery and Redis for automated reminders and asynchronous background processing.',
    ],
    stack: ['Python', 'Django', 'DRF', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'AI Workflows'],
    githubUrl: 'https://github.com/sammedpatildev',
  },
  {
    title: 'Indina E-Commerce Platform',
    category: 'Backend Commerce APIs & Resilient Integrations',
    company: 'AimedAt Solutions PVT LTD',
    highlights: [
      'Developed backend functionality for product catalogs, carts, orders, and checkout workflows using PostgreSQL, Redis, and Django ORM.',
      'Implemented authentication and authorization using JWT, OTP, and role-based permissions.',
      'Implemented retries for external service calls, lowering transient failure rates and enabling reliable catalog and order integrations.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'JWT / OTP / RBAC', 'Retries'],
    githubUrl: 'https://github.com/sammedpatildev',
  },
  {
    title: 'CMDC Cloud Hosting & Domain Reseller Platform',
    category: 'Cloud Provisioning, Celery & Serializer Validation',
    company: 'AimedAt Solutions PVT LTD',
    highlights: [
      'Developed and maintained backend services for domain and cloud-hosting management, refactoring Django serializers and optimizing ORM relationships.',
      'Implemented Celery background jobs for automated domain provisioning.',
      'Built robust schema validation in Django serializers to prevent malformed provisioning requests and reduce provisioning errors.',
    ],
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Celery', 'Redis', 'Docker', 'Nginx'],
    githubUrl: 'https://github.com/sammedpatildev',
  },
]

export default function ProfessionalProjects() {
  return (
    <section id="projects" className="py-16 md:py-24 border-b border-white/[0.06]">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
            04. Systems & Engineering Projects
          </span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_DATA.map((proj, index) => (
            <StaggerItem
              key={proj.title}
              className={`p-6 sm:p-7 rounded-2xl linear-card flex flex-col justify-between ${
                index === 0 ? 'md:col-span-2 border-t-2 border-t-purple-400/60' : 'border-t border-t-white/10'
              }`}
            >
              <div>
                {/* Header Meta */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-800/70">
                  <div className="text-xs font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">{proj.company}</span>
                  </div>

                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors p-1"
                    title="View GitHub Repository"
                  >
                    <FaGithub className="text-base" />
                  </a>
                </div>

                {/* Title & Category */}
                <h3 className="text-xl font-bold text-white tracking-tight">{proj.title}</h3>
                <p className="text-xs font-mono text-purple-400 mt-0.5 mb-4">{proj.category}</p>

                {/* Bullets */}
                <div className="space-y-2 mb-5">
                  {proj.highlights.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      <span className="text-emerald-400 mt-1 flex-shrink-0 text-xs">
                        <FaCheck />
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills & Link */}
              <div className="pt-4 border-t border-zinc-800/70">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {proj.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    <span>Source</span>
                    <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </RevealSection>
    </section>
  )
}
