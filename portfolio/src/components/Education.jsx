import React from 'react'
import { motion } from 'framer-motion'

const courses = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Software Engineering',
]

const Education = () => (
  <section id="education" className="section" aria-label="Education">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Education</span>
        <h2 className="section-heading">Academic background</h2>

        <div className="card" style={{ maxWidth: 560 }}>
          {/* Degree row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f5f5f5', margin: '0 0 0.2rem', letterSpacing: '-0.015em' }}>
                Bachelor of Technology
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#6b6b6b', margin: 0 }}>
                Computer Science &amp; Engineering
              </p>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#6366f1', letterSpacing: '-0.02em', fontFamily: 'monospace' }}>
                8.88
              </span>
              <span style={{ fontSize: '0.78rem', color: '#4a4a4a' }}> / 10</span>
              <p style={{ fontSize: '0.7rem', color: '#4a4a4a', margin: '0.1rem 0 0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>CGPA</p>
            </div>
          </div>

          <p style={{ fontSize: '0.8rem', color: '#4a4a4a', margin: '0 0 1.25rem' }}>
            2022 – 2026 &nbsp;·&nbsp; Final Year
          </p>

          <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '1rem' }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 600, color: '#4a4a4a', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 0.6rem' }}>
              Relevant Coursework
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {courses.map(c => (
                <span key={c} className="tag">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default Education
