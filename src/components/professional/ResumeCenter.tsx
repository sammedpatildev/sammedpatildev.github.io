import { FaFilePdf, FaDownload, FaExternalLinkAlt, FaAward, FaBriefcase, FaGraduationCap, FaCalendarCheck } from 'react-icons/fa'
import { RevealSection } from './MotionPrimitives'

export default function ProfessionalResumeCenter() {
  return (
    <section id="resume" className="py-16 md:py-24 border-b border-white/[0.06]">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
            07. Official Resume
          </span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        <div className="linear-card rounded-3xl p-6 sm:p-10 relative overflow-hidden border-t-2 border-t-purple-400/50">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content (Span 7) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Verified Official Resume (PDF)</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Sammed Patil — Python Backend Engineer
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed">
                Download the latest 2-page ATS-ready resume covering 4.5+ years of Python, Django, DRF, FastAPI, PostgreSQL, Celery/Redis, AWS deployments, and Generative AI / LLM (OpenAI, Google Gemini, RAG, vector databases) experience.
              </p>

              {/* Verified Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs font-mono text-zinc-300">
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <FaBriefcase className="text-purple-400 flex-shrink-0" />
                  <span>AimedAt Solutions (03/2022–Present)</span>
                </div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <FaBriefcase className="text-cyan-400 flex-shrink-0" />
                  <span>4.5+ Years Backend & GenAI/LLM</span>
                </div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <FaAward className="text-amber-400 flex-shrink-0" />
                  <span>AWS SAA-C03, CLF-C02 & LangGraph</span>
                </div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <FaGraduationCap className="text-emerald-400 flex-shrink-0" />
                  <span>MCA (10/2021) • BCA (05/2019)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="/Sammed_Patil_Resume.pdf"
                  download="Sammed_Patil_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-mono text-xs font-bold whitespace-nowrap transition-all shadow-md"
                >
                  <FaDownload className="text-xs text-zinc-700" />
                  <span>Download PDF</span>
                </a>

                <a
                  href="/Sammed_Patil_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white font-mono text-xs whitespace-nowrap transition-colors border border-zinc-700"
                >
                  <span>View in Browser</span>
                  <FaExternalLinkAlt className="text-[11px]" />
                </a>

                <a
                  href="https://cal.com/sammed-patil-q8wwwl/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 font-mono text-xs font-semibold whitespace-nowrap transition-colors border border-emerald-500/30"
                >
                  <FaCalendarCheck className="text-xs text-emerald-400" />
                  <span>Book a Call (30m)</span>
                </a>
              </div>
            </div>

            {/* Right Card: Document Snapshot Preview (Span 5) */}
            <div className="lg:col-span-5 bg-zinc-950/80 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
                  <FaFilePdf className="text-red-400 text-base" />
                  <span>Sammed_Patil_Resume.pdf</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">2-Page Document</span>
              </div>

              <div className="space-y-2 text-xs font-mono text-zinc-400">
                <div className="flex justify-between">
                  <span>Author:</span>
                  <span className="text-white">Sammed Patil</span>
                </div>
                <div className="flex justify-between">
                  <span>Phone:</span>
                  <span className="text-zinc-200">+91 8296257820</span>
                </div>
                <div className="flex justify-between">
                  <span>Email:</span>
                  <span className="text-zinc-200">patilsammed022@gmail.com</span>
                </div>
                <div className="flex justify-between">
                  <span>Location:</span>
                  <span className="text-zinc-200">Bangalore, Karnataka, India</span>
                </div>
                <div className="flex justify-between">
                  <span>Format:</span>
                  <span className="text-emerald-400">Standard ATS PDF</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800 text-[11px] text-zinc-400 leading-snug">
                Verified candidate document matching current production deliverables, client recommendations, and AWS certifications.
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
