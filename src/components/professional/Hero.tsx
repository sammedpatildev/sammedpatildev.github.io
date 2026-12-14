import { motion } from 'framer-motion'
import { StaggerGrid, StaggerItem } from './MotionPrimitives'
import {
  FaDownload,
  FaArrowRight,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCheckCircle,
  FaAward,
  FaCalendarCheck,
} from 'react-icons/fa'

export default function ProfessionalHero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-20 border-b border-white/[0.06] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          {/* Left Column: Text & Executive Information (Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-400/35 text-violet-200 text-xs font-mono shadow-[0_0_24px_rgba(139,92,246,0.22)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Python Backend Engineer Roles</span>
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-linear-heading tracking-tight leading-[1.06] mb-3 font-sans">
                Sammed Patil
              </h1>
              <p className="text-xl sm:text-2xl font-mono font-semibold text-linear-accent">
                Python Backend Engineer
              </p>
            </div>

            {/* Profile Summary aligned with Updated Resume */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-sans">
              Python Backend Engineer with <strong className="text-white font-semibold">4.5+ years of experience</strong> building, scaling, and optimizing production backend systems using <strong className="text-white font-mono">Python, Django, DRF, FastAPI, PostgreSQL, and AWS</strong>. Experienced in REST API architecture, asynchronous task queues (<strong className="text-cyan-400 font-mono">Celery & Redis</strong>), ORM query & index optimization, Razorpay payment webhooks, and <strong className="text-zinc-200">JWT/OAuth2/RBAC</strong> security. Hands-on in <strong className="text-purple-300">Generative AI & LLM engineering</strong>—integrating <strong className="text-purple-300">OpenAI & Google Gemini APIs, RAG pipelines, embeddings, vector databases, and AI agent workflows</strong>.
            </p>

            {/* Contact Coordinates Meta */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-mono text-zinc-400 pt-2 pb-4 border-b border-white/[0.08]">
              <span className="flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-zinc-500" />
                Bangalore, Karnataka, India
              </span>
              <span className="flex items-center gap-1.5">
                <FaPhoneAlt className="text-zinc-500" />
                <a href="tel:+918296257820" className="hover:text-white transition-colors">
                  +91 8296257820
                </a>
              </span>
              <span className="flex items-center gap-1.5">
                <FaEnvelope className="text-zinc-500" />
                <a href="mailto:patilsammed022@gmail.com" className="hover:text-white transition-colors">
                  patilsammed022@gmail.com
                </a>
              </span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <FaCheckCircle className="text-emerald-400" />
                AWS Certified Solutions Architect (SAA-C03)
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://cal.com/sammed-patil-q8wwwl/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:brightness-110 text-zinc-950 font-bold font-mono text-xs sm:text-sm transition-all shadow-[0_6px_24px_rgba(16,185,129,0.3)]"
              >
                <FaCalendarCheck className="text-xs" />
                <span>Book a Call (30 min)</span>
              </a>

              <a
                href="/Sammed_Patil_Resume.pdf"
                download="Sammed_Patil_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 font-semibold font-mono text-xs sm:text-sm transition-all shadow-[0_4px_16px_rgba(255,255,255,0.1)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)]"
              >
                <FaDownload className="text-xs text-zinc-700" />
                <span>Download Resume (PDF)</span>
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-white/10 hover:border-white/20 text-zinc-200 hover:text-white font-mono text-xs sm:text-sm transition-all"
              >
                <span>View Experience</span>
                <FaArrowRight className="text-xs text-zinc-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Prominent Portfolio Portrait (Span 5) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Aurora Outer Glow Backlight */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-violet-500/35 via-cyan-400/20 to-emerald-400/35 blur-2xl opacity-85 pointer-events-none" />

              {/* Aurora Gradient Ring + Main Portrait Card */}
              <div className="relative p-[1.5px] rounded-3xl bg-gradient-to-tr from-violet-400/60 via-cyan-400/40 to-emerald-400/60 shadow-2xl group">
                <div className="rounded-[22px] bg-[#0b0e1e] overflow-hidden">
                {/* Large Profile Image */}
                <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-950 relative">
                  <img
                    src="/profile.jpg"
                    alt="Sammed Patil - Senior Python / Backend Engineer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      const target = e.currentTarget
                      if (!target.dataset.triedPng) {
                        target.dataset.triedPng = 'true'
                        target.src = '/profile.png'
                      } else {
                        target.style.display = 'none'
                        const fallback = target.nextElementSibling as HTMLElement
                        if (fallback) fallback.style.display = 'flex'
                      }
                    }}
                  />
                  <div
                    style={{ display: 'none' }}
                    className="w-full h-full bg-gradient-to-tr from-zinc-800 to-zinc-700 text-white font-mono font-bold text-4xl items-center justify-center select-none"
                  >
                    SP
                  </div>

                  {/* Gradient Vignette at bottom for seamless text readability */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                  {/* Floating Bio Card on the Photo */}
                  <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/10 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-white font-sans">Sammed Patil</div>
                        <div className="text-[11px] font-mono text-zinc-300">
                          Python Backend Engineer
                        </div>
                      </div>
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Available
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10 text-[10px] font-mono text-zinc-300">
                      <FaAward className="text-amber-400 text-xs" />
                      <span>AWS Certified Solutions Architect (SAA-C03)</span>
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Engineering Highlights */}
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-8 border-t border-white/[0.08]">
          <StaggerItem className="p-4 sm:p-5 rounded-2xl linear-card border-t-2 border-t-purple-400/60">
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">4.5+ Years</div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">Backend Engineering</div>
            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">Python • Django • DRF • FastAPI</div>
          </StaggerItem>

          <StaggerItem className="p-4 sm:p-5 rounded-2xl linear-card border-t-2 border-t-pink-400/60">
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-300">GenAI & LLM</div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">RAG & AI Workflows</div>
            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">OpenAI • Gemini • Vector DBs</div>
          </StaggerItem>

          <StaggerItem className="p-4 sm:p-5 rounded-2xl linear-card border-t-2 border-t-cyan-400/60">
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-300">Async & Scale</div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">Distributed Task Queues</div>
            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">Celery • Redis • ORM Indexing</div>
          </StaggerItem>

          <StaggerItem className="p-4 sm:p-5 rounded-2xl linear-card border-t-2 border-t-emerald-400/60">
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-300">AWS & Docker</div>
            <div className="text-xs font-semibold text-zinc-200 mt-1">Cloud & CI/CD Delivery</div>
            <div className="text-[11px] text-zinc-400 font-mono mt-0.5">EC2/S3 • Nginx • Gunicorn</div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
