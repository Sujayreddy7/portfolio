import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowRight } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

const Hero = () => {
  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 1.5rem', paddingTop: '5rem' }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto', width: '100%' }}>

        {/* Status */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.05 }}
          style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontSize: '0.78rem', color: '#6b6b6b', fontWeight: 500 }}>
            Open to internships &amp; entry-level roles
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.12 }}
          style={{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', fontWeight: 800, color: '#f5f5f5', margin: '0 0 0.75rem', letterSpacing: '-0.035em' }}
        >
          Sujay Reddy
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontSize: '1.05rem', fontWeight: 500, color: '#8a8a8a', margin: '0 0 1.25rem' }}
        >
          Java Developer · Python Full Stack · Flutter
        </motion.p>

        {/* Bio */}
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.28 }}
          style={{ fontSize: '1rem', color: '#8a8a8a', lineHeight: 1.7, maxWidth: 560, margin: '0 0 2.5rem' }}
        >
          Final-year B.Tech student building scalable web applications and
          cross-platform mobile apps. I work primarily with{' '}
          <span style={{ color: '#d4d4d4' }}>Java</span>,{' '}
          <span style={{ color: '#d4d4d4' }}>Python / Django</span>, and{' '}
          <span style={{ color: '#d4d4d4' }}>Flutter</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.36 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}
        >
          <button
            id="hero-view-projects"
            onClick={() => goTo('projects')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: '#6366f1', color: '#fff',
              border: 'none', borderRadius: 7,
              padding: '0.6rem 1.2rem',
              fontSize: '0.875rem', fontWeight: 600,
              cursor: 'pointer', transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#5254cc'}
            onMouseLeave={e => e.currentTarget.style.background = '#6366f1'}
          >
            View Projects <ArrowRight size={15} />
          </button>

          <button
            id="hero-contact"
            onClick={() => goTo('contact')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              background: 'transparent', color: '#8a8a8a',
              border: '1px solid #2a2a2a', borderRadius: 7,
              padding: '0.6rem 1.2rem',
              fontSize: '0.875rem', fontWeight: 600,
              cursor: 'pointer', transition: 'border-color 0.15s, color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#3a3a3a'; e.currentTarget.style.color = '#d4d4d4' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.color = '#8a8a8a' }}
          >
            Contact Me
          </button>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.44 }}
          style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
        >
          <a
            href="https://github.com/Sujayreddy7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{ color: '#4a4a4a', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#d4d4d4'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
          >
            <Github size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/venkat-sujay-paturu-74b553319"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{ color: '#4a4a4a', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#d4d4d4'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
          >
            <Linkedin size={19} />
          </a>
          <span style={{ width: 1, height: 16, background: '#2a2a2a', display: 'inline-block' }} />
          <a
            href="https://leetcode.com/u/sujay45/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '0.78rem', color: '#4a4a4a', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#8a8a8a'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
          >
            LeetCode / sujay45
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
