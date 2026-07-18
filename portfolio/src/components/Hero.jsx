import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, ChevronRight, Download } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center relative px-6 pt-24 pb-16 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Status badge */}
        <motion.div {...fadeUp(0.1)} className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-6"
        >
          Sujay{' '}
          <span className="gradient-text">Reddy</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-xl sm:text-2xl font-semibold text-slate-300 mb-4"
        >
          Java Developer
          <span className="text-indigo-400 mx-3">|</span>
          Python Full Stack Developer
          <span className="text-indigo-400 mx-3">|</span>
          Flutter Developer
        </motion.p>

        {/* Intro */}
        <motion.p
          {...fadeUp(0.4)}
          className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-10"
        >
          I build scalable full-stack web applications and cross-platform mobile apps
          using{' '}
          <strong className="text-slate-200 font-semibold">Java, Python, Django, Spring Boot, React, Flutter, MySQL</strong>
          {' '}and modern development practices.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex flex-wrap gap-4 mb-16"
        >
          <button
            onClick={scrollToProjects}
            id="hero-view-projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
          >
            View Projects
            <ChevronRight className="w-4 h-4" />
          </button>

          <a
            href="/resume.pdf"
            download
            id="hero-download-resume"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-600 hover:border-indigo-500/50 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>

          <button
            onClick={scrollToContact}
            id="hero-contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-slate-400 hover:text-indigo-400 font-semibold transition-colors duration-200"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div {...fadeUp(0.6)} className="flex items-center gap-6">
          <a
            href="https://github.com/Sujayreddy7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-slate-500 hover:text-white transition-colors duration-200"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/venkat-sujay-paturu-74b553319"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-slate-500 hover:text-white transition-colors duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <div className="w-px h-5 bg-slate-700" aria-hidden="true" />
          <span className="text-xs text-slate-600 font-mono">sujay45 · LeetCode</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
