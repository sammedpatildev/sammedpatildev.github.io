import { useState } from 'react'
import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaCopy,
  FaCheck,
  FaCalendarCheck,
  FaExternalLinkAlt,
  FaDownload,
  FaClock,
  FaVideo,
} from 'react-icons/fa'
import { RevealSection } from './MotionPrimitives'

export default function ProfessionalContact() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text)
    if (type === 'email') {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } else {
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 border-b border-white/[0.06]">
      <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">08. Direct Contact</span>
          <div className="h-[1px] flex-1 bg-white/[0.08]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Coordinates (Span 5) */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-linear-heading tracking-tight">
                Let&apos;s Connect
              </h2>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Open to <strong className="text-zinc-200">Python Backend</strong> and <strong className="text-purple-300">GenAI / LLM</strong> opportunities. Reach out directly or book a 30-minute call.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="p-4 rounded-2xl linear-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300">
                    <FaEnvelope />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Email Address</div>
                    <a
                      href="mailto:patilsammed022@gmail.com"
                      className="text-sm font-bold text-white hover:text-purple-300 transition-colors select-all"
                    >
                      patilsammed022@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('patilsammed022@gmail.com', 'email')}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedEmail ? <FaCheck className="text-emerald-400 text-xs" /> : <FaCopy className="text-xs" />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-2xl linear-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Phone / WhatsApp</div>
                    <a
                      href="tel:+918296257820"
                      className="text-sm font-bold text-white hover:text-emerald-300 transition-colors select-all"
                    >
                      +91 8296257820
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('+918296257820', 'phone')}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedPhone ? <FaCheck className="text-emerald-400 text-xs" /> : <FaCopy className="text-xs" />}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 rounded-2xl linear-card flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Location</div>
                  <div className="text-sm font-bold text-white">Bangalore, Karnataka, India</div>
                  <div className="text-xs text-zinc-400">Open to On-site, Hybrid &amp; Remote</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com/in/sammed-patil-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3.5 rounded-2xl linear-card flex items-center justify-center gap-2 text-xs font-mono font-semibold text-zinc-200 hover:text-blue-300"
              >
                <FaLinkedin className="text-blue-400 text-base" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/sammedpatildev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-3.5 rounded-2xl linear-card flex items-center justify-center gap-2 text-xs font-mono font-semibold text-zinc-200 hover:text-white"
              >
                <FaGithub className="text-purple-300 text-base" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Attractive Cal.com Scheduling Spotlight (Span 7) */}
          <div className="lg:col-span-7 linear-card rounded-3xl p-6 sm:p-9 relative overflow-hidden border-t-2 border-t-emerald-400/60 flex flex-col justify-between">
            {/* Vibrant Ambient Glow */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-emerald-500/20 via-cyan-500/15 to-purple-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Instant Calendar Booking</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Book a 30-Min Intro or Technical Call
                </h3>
                <p className="text-sm text-zinc-300 mt-2.5 leading-relaxed max-w-xl">
                  Skip the back-and-forth emails. Pick a convenient slot on my Cal.com calendar to discuss <strong className="text-white">Python Backend Engineering</strong>, <strong className="text-purple-300">GenAI / RAG architectures</strong>, or upcoming team roles.
                </p>
              </div>

              {/* Meeting Details Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/[0.08] flex items-center gap-3">
                  <FaClock className="text-cyan-400 text-base shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Duration</div>
                    <div className="text-xs font-bold text-white">30 Minutes</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/[0.08] flex items-center gap-3">
                  <FaVideo className="text-emerald-400 text-base shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Platform</div>
                    <div className="text-xs font-bold text-white">Google Meet</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/[0.08] flex items-center gap-3">
                  <FaMapMarkerAlt className="text-purple-400 text-base shrink-0" />
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400 uppercase">Timezone</div>
                    <div className="text-xs font-bold text-white">IST (Asia/Kolkata)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="relative z-10 pt-7 mt-7 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
              <a
                href="https://cal.com/sammed-patil-q8wwwl/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:brightness-110 text-zinc-950 font-bold font-mono text-xs sm:text-sm transition-all shadow-[0_6px_24px_rgba(16,185,129,0.3)]"
              >
                <FaCalendarCheck className="text-sm" />
                <span>Schedule Call on Cal.com</span>
                <FaExternalLinkAlt className="text-[11px]" />
              </a>

              <a
                href="mailto:patilsammed022@gmail.com?subject=Python%20Backend%20%2F%20GenAI%20Role%20Inquiry"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-mono text-xs sm:text-sm transition-all"
              >
                <FaEnvelope className="text-purple-300 text-xs" />
                <span>Email Directly</span>
              </a>

              <a
                href="/Sammed_Patil_Resume.pdf"
                download="Sammed_Patil_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-zinc-200 hover:text-white font-mono text-xs sm:text-sm transition-all"
              >
                <FaDownload className="text-cyan-300 text-xs" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
