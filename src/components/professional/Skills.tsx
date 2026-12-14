import {
  FaServer,
  FaBolt,
  FaDatabase,
  FaCloud,
  FaCogs,
  FaUserShield,
} from 'react-icons/fa'
import { TbBrandOpenai } from 'react-icons/tb'
import { RevealSection, StaggerGrid, StaggerItem } from './MotionPrimitives'

interface SkillCategory {
  title: string
  icon: React.ReactNode
  items: string[]
}

const RESUME_SKILLS: SkillCategory[] = [
  {
    title: 'Programming & Databases',
    icon: <FaDatabase className="text-blue-400" />,
    items: [
      'Python',
      'JavaScript',
      'SQL',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Django ORM',
      'Database Indexing',
      'Query Optimization',
    ],
  },
  {
    title: 'Backend Development',
    icon: <FaServer className="text-emerald-400" />,
    items: [
      'Django',
      'Django REST Framework (DRF)',
      'FastAPI',
      'REST API Design',
      'Microservices',
      'API Integration',
      'Backend Architecture',
    ],
  },
  {
    title: 'Asynchronous Processing',
    icon: <FaBolt className="text-amber-400" />,
    items: [
      'Celery',
      'Redis',
      'Background Jobs',
      'Task Queues',
      'Webhooks',
    ],
  },
  {
    title: 'AI, LLM & Prompting',
    icon: <TbBrandOpenai className="text-pink-400" />,
    items: [
      'Generative AI',
      'OpenAI API',
      'Google Gemini API',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Vector Databases',
      'Semantic Search',
      'Prompt Engineering',
      'LangGraph (Certified)',
      'AI-Assisted Workflows',
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: <FaCloud className="text-cyan-400" />,
    items: [
      'AWS EC2',
      'AWS S3',
      'AWS IAM',
      'AWS Lambda (Basics)',
      'Docker',
      'Docker Compose',
      'Linux',
      'Nginx',
      'Gunicorn',
      'CI/CD',
      'GitHub Actions',
      'DigitalOcean',
    ],
  },
  {
    title: 'Security & Integrations',
    icon: <FaUserShield className="text-rose-400" />,
    items: [
      'JWT',
      'OAuth2 / JWT Authentication',
      'RBAC',
      'OTP Authentication',
      'API Permissions',
      'API Security',
      'Razorpay',
      'Payment Gateway Integration',
    ],
  },
  {
    title: 'Developer Tools',
    icon: <FaCogs className="text-purple-400" />,
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Swagger / OpenAPI',
      'VS Code',
      'Jira',
    ],
  },
]

export default function ProfessionalSkills() {
  return (
    <section id="skills" className="py-16 md:py-24 border-b border-white/[0.06]">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
            05. Skills & Technical Stack
          </span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESUME_SKILLS.map((cat) => (
            <StaggerItem
              key={cat.title}
              className="p-5 sm:p-6 rounded-2xl linear-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-zinc-800/70">
                  <span className="text-lg">{cat.icon}</span>
                  <h3 className="text-sm font-bold text-white font-mono">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/90 text-zinc-300 border border-zinc-800/80 text-xs font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </RevealSection>
    </section>
  )
}
