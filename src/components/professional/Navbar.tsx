import { useState, useEffect } from 'react'
import { FaFileDownload, FaBars, FaTimes, FaCalendarCheck } from 'react-icons/fa'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function ProfessionalNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      if (window.scrollY < 100) {
        setActiveSection('')
        return
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact')
        return
      }

      const sections = NAV_LINKS.map((link) => link.href.substring(1))
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`max-w-5xl mx-auto px-3.5 sm:px-5 h-14 flex items-center justify-between gap-4 rounded-2xl pointer-events-auto transition-all duration-300 ${
          scrolled
            ? 'glass-pill shadow-[0_16px_40px_rgba(2,4,16,0.75)]'
            : 'bg-[#0b0e1f]/70 backdrop-blur-xl border border-violet-400/15 shadow-[0_8px_28px_rgba(2,4,16,0.5)]'
        }`}
      >
        {/* Brand Avatar & Name */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-xl overflow-hidden border border-violet-400/30 bg-zinc-900 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
            <img
              src="/profile.jpg"
              alt="Sammed Patil"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const fb = e.currentTarget.nextElementSibling as HTMLElement
                if (fb) fb.style.display = 'flex'
              }}
            />
            <div
              style={{ display: 'none' }}
              className="w-full h-full bg-zinc-200 text-zinc-950 font-bold font-mono text-xs items-center justify-center"
            >
              SP
            </div>
          </div>
          <span className="font-semibold text-sm tracking-tight text-white whitespace-nowrap">
            Sammed Patil
          </span>
        </a>

        {/* Clean 5-Link Navigation */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs shrink-0">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-violet-500/20 border border-violet-400/30 font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Compact Action Buttons */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <a
            href="https://cal.com/sammed-patil-q8wwwl/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-zinc-950 text-xs font-bold font-mono whitespace-nowrap shrink-0 transition-all shadow-[0_4px_16px_rgba(16,185,129,0.25)]"
          >
            <FaCalendarCheck className="text-xs shrink-0" />
            <span>Book a Call</span>
          </a>

          <a
            href="/Sammed_Patil_Resume.pdf"
            download="Sammed_Patil_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white text-xs font-semibold font-mono whitespace-nowrap shrink-0 transition-all"
          >
            <FaFileDownload className="text-cyan-300 text-xs shrink-0" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 rounded-2xl glass-pill p-4 space-y-1 pointer-events-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-mono text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-white/10 flex items-center gap-2">
            <a
              href="https://cal.com/sammed-patil-q8wwwl/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-zinc-950 text-xs font-mono font-bold"
            >
              <FaCalendarCheck className="text-xs" />
              <span>Book a Call</span>
            </a>
            <a
              href="/Sammed_Patil_Resume.pdf"
              download="Sammed_Patil_Resume.pdf"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-mono font-semibold"
            >
              <FaFileDownload className="text-xs text-cyan-300" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
