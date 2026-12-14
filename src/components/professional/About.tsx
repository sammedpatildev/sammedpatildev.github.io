import { FaCheckCircle, FaServer } from 'react-icons/fa'
import { RevealSection } from './MotionPrimitives'

export default function ProfessionalAbout() {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-white/[0.06] relative">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">01. Profile & Principles</span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Narrative Bento Card (Span 7) */}
          <div className="lg:col-span-7 linear-card p-6 sm:p-8 rounded-3xl space-y-5 text-zinc-300 text-sm sm:text-base leading-relaxed flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>Backend Architecture & GenAI / LLM Systems</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 font-sans">
                Building scalable Python backends, distributed task pipelines, and Generative AI / LLM workflows.
              </h2>

              <p className="mb-3">
                I am a <strong className="text-white">Python Backend Engineer</strong> with <strong className="text-white">4.5+ years of professional experience</strong> building, maintaining, and optimizing backend systems using <strong className="text-white font-mono">Python, Django, DRF, FastAPI, PostgreSQL, and Redis</strong>.
              </p>

              <p className="mb-3 text-zinc-400">
                At <strong className="text-zinc-200">AimedAt Solutions PVT LTD</strong>, I have owned backend architecture, database modeling, ORM query optimization, Celery/Redis async queues, Razorpay payment webhooks, and AWS EC2/S3 deployments across production platforms including <strong className="text-white">RoninFC</strong>, <strong className="text-white">MHealth</strong>, <strong className="text-white">Indina</strong>, and <strong className="text-white">CMDC</strong>.
              </p>

              <p className="text-zinc-400">
                On the AI engineering side, I integrate <strong className="text-purple-300">OpenAI and Google Gemini APIs</strong> into backend services, applying prompt engineering, <strong className="text-cyan-400 font-mono">Retrieval-Augmented Generation (RAG)</strong>, embeddings, vector databases, semantic search, and <strong className="text-white font-mono">LangGraph / MCP</strong> agent workflows.
              </p>
            </div>

            {/* Core Competency Highlights Grid */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-300 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                <span>REST APIs (Django, DRF, FastAPI)</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                <span>GenAI, LLM APIs, RAG & Vector DBs</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                <span>Async Processing (Celery & Redis)</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                <span>AWS (EC2, S3) & Docker CI/CD</span>
              </div>
            </div>
          </div>

          {/* At-A-Glance Interactive Python & GenAI Profile Terminal (Span 5) */}
          <div className="lg:col-span-5 linear-card rounded-3xl overflow-hidden flex flex-col justify-between border-t-2 border-t-cyan-400/50">
            {/* Terminal Title Bar */}
            <div className="px-5 py-3.5 bg-black/40 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] font-mono text-zinc-400">
                  sammed_profile.py
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Python 3.12 • GenAI
              </span>
            </div>

            <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
              {/* Pythonic JSON / Dict Profile */}
              <div className="p-4 rounded-2xl bg-black/50 border border-white/[0.06] font-mono text-xs leading-relaxed overflow-x-auto">
                <div>
                  <span className="text-purple-400">engineer</span>{' '}
                  <span className="text-zinc-500">=</span>{' '}
                  <span className="text-zinc-400">{'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"role"</span>:{' '}
                  <span className="text-emerald-300">"Python Backend Engineer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"experience"</span>:{' '}
                  <span className="text-amber-300">"4.5+ years (03/2022–Present)"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"location"</span>:{' '}
                  <span className="text-emerald-300">"Bangalore, India"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"certifications"</span>:{' '}
                  <span className="text-zinc-400">[</span>
                  <span className="text-emerald-300">"AWS SAA-C03"</span>,{' '}
                  <span className="text-emerald-300">"LangGraph"</span>
                  <span className="text-zinc-400">]</span>,
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"education"</span>:{' '}
                  <span className="text-emerald-300">"MCA (2021) • BCA (2019)"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-cyan-300">"languages"</span>:{' '}
                  <span className="text-emerald-300">"EN, KN, HI, MR"</span>,
                </div>
                <div>
                  <span className="text-zinc-400">{'}'}</span>
                </div>
              </div>

              {/* Core Tech Stack Summary */}
              <div className="pt-2 border-t border-white/[0.08]">
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <FaServer className="text-purple-400" />
                  <span>Core Backend &amp; GenAI Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {['Python', 'Django', 'DRF', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'OpenAI API', 'Gemini API', 'RAG', 'Vector DBs', 'AWS (EC2, S3)', 'Docker'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-purple-500/15 text-zinc-200 border border-white/[0.08] hover:border-purple-400/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
