import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Coding',     href: '#leetcode' },
  { label: 'Education',  href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false)
  const [active, setActive]       = useState('')
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = navLinks.map(l => l.href.slice(1))
      let cur = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 140) cur = id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setMenuOpen(false)
    const el = document.getElementById(href.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: 'background 0.25s, border-color 0.25s',
        background: scrolled ? 'rgba(13,13,13,0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid #1a1a1a' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 1.5rem', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f5f5f5', letterSpacing: '-0.02em', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          Sujay Reddy
        </button>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map(link => {
            const id = link.href.slice(1)
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => go(link.href)}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: isActive ? '#f5f5f5' : '#6b6b6b',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'color 0.15s',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#c4c4c4' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#6b6b6b' }}
              >
                {link.label}
              </button>
            )
          })}
        </nav>

        {/* Resume */}
        <a
          href="/resume.pdf"
          download
          className="hidden md:inline-flex"
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#6366f1',
            border: '1px solid #6366f1',
            borderRadius: 6,
            padding: '0.35rem 0.9rem',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          Resume
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8a8a8a', padding: 4 }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a' }}
          >
            <nav style={{ maxWidth: 720, margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => go(link.href)}
                  style={{ textAlign: 'left', fontSize: '0.9rem', fontWeight: 500, color: '#c4c4c4', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem 0' }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                style={{ marginTop: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#6366f1' }}
              >
                Download Resume →
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
