import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

const links = [
  { label: 'Email', value: 'sujay511@gmail.com', href: 'mailto:sujay511@gmail.com', icon: Mail },
  { label: 'GitHub', value: 'Sujayreddy7', href: 'https://github.com/Sujayreddy7', icon: Github },
  { label: 'LinkedIn', value: 'venkat-sujay-paturu', href: 'https://www.linkedin.com/in/venkat-sujay-paturu-74b553319', icon: Linkedin },
]

const Contact = () => (
  <section id="contact" className="section" aria-label="Contact">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Contact</span>
        <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 800, color: '#f5f5f5', margin: '0 0 1rem', letterSpacing: '-0.03em' }}>
          Let's talk.
        </h2>

        <p style={{ fontSize: '0.96rem', color: '#6b6b6b', lineHeight: 1.7, maxWidth: 480, margin: '0 0 2rem' }}>
          I'm open to internships, entry-level engineering roles, and interesting projects.
          Feel free to reach out — I'll get back to you promptly.
        </p>

        {/* Primary CTA */}
        <a
          href="mailto:sujay511@gmail.com"
          id="contact-email-cta"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
            background: '#6366f1', color: '#fff',
            borderRadius: 7, padding: '0.65rem 1.4rem',
            fontSize: '0.875rem', fontWeight: 600,
            marginBottom: '2.5rem',
            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#4f46e5'
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = '0 8px 20px -6px rgba(99, 102, 241, 0.4)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = '#6366f1'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <Mail size={15} />
          Send an email
        </a>

        {/* Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {links.map(link => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                id={`contact-${link.label.toLowerCase()}`}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.65rem',
                  fontSize: '0.875rem', color: '#4a4a4a',
                  transition: 'color 0.15s',
                  width: 'fit-content',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#d4d4d4'}
                onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
              >
                <Icon size={15} />
                <span style={{ fontWeight: 500 }}>{link.value}</span>
              </a>
            )
          })}

          {/* Resume */}
          <a
            href="/resume.pdf"
            download
            id="contact-resume-download"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '0.875rem', color: '#4a4a4a',
              transition: 'color 0.15s',
              width: 'fit-content', marginTop: '0.25rem',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#d4d4d4'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
          >
            <span style={{ fontSize: '0.8rem' }}>↓</span>
            <span style={{ fontWeight: 500 }}>Download Resume</span>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
)

export default Contact
