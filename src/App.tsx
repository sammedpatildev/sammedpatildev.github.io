import { MotionConfig } from 'framer-motion'
import { ScrollProgressBar } from './components/professional/MotionPrimitives'
import ProfessionalNavbar from './components/professional/Navbar'
import ProfessionalHero from './components/professional/Hero'
import ProfessionalAbout from './components/professional/About'
import ProfessionalArchitectureVisualizer from './components/professional/ArchitectureVisualizer'
import ProfessionalExperience from './components/professional/Experience'
import ProfessionalProjects from './components/professional/Projects'
import ProfessionalSkills from './components/professional/Skills'
import ProfessionalCertificationsEducation from './components/professional/CertificationsEducation'
import ProfessionalResumeCenter from './components/professional/ResumeCenter'
import ProfessionalContact from './components/professional/Contact'
import ProfessionalFooter from './components/professional/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070812] text-zinc-100 selection:bg-violet-500/30 selection:text-white font-sans antialiased relative">
        <ScrollProgressBar />
      {/* Rich Midnight Aurora ambient mesh + dot matrix */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-linear-grid">
        <div className="absolute -top-[16%] left-[15%] w-[900px] h-[620px] bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.32),rgba(79,70,229,0.12)_50%,transparent_72%)]" />
        <div className="absolute top-[5%] right-[-10%] w-[750px] h-[650px] bg-[radial-gradient(circle,rgba(14,165,233,0.22),transparent_65%)]" />
        <div className="absolute bottom-[5%] left-[-12%] w-[750px] h-[650px] bg-[radial-gradient(circle,rgba(16,185,129,0.16),transparent_65%)]" />
      </div>

      <div className="relative z-10">
        {/* Fixed Clean Navigation */}
        <ProfessionalNavbar />

        <main>
          {/* Hero Section with Large Portfolio Portrait */}
          <ProfessionalHero />

          {/* Profile & Biography */}
          <ProfessionalAbout />

          {/* Systems Architecture Workbench */}
          <ProfessionalArchitectureVisualizer />

          {/* Work Experience (Work History) */}
          <ProfessionalExperience />

          {/* Systems & Case Studies */}
          <ProfessionalProjects />

          {/* Technical Capabilities */}
          <ProfessionalSkills />

          {/* Certifications & Academic Degrees */}
          <ProfessionalCertificationsEducation />

          {/* Verified Resume Center */}
          <ProfessionalResumeCenter />

          {/* Direct Contact */}
          <ProfessionalContact />
        </main>

        {/* Professional Footer */}
        <ProfessionalFooter />
      </div>
    </div>
    </MotionConfig>
  )
}
