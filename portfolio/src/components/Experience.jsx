import React from 'react'
import { motion } from 'framer-motion'

const timeline = [
  {
    period: '2023',
    title: 'Started B.Tech — Computer Science',
    body: 'Built foundations in Java, OOP, data structures, and algorithms.',
    tags: ['Java', 'C++', 'DSA', 'OOP'],
  },
  {
    period: '2024 – 2025',
    title: 'Full Stack Development',
    body: 'Built the Media Notes Platform and E-Commerce application end-to-end using Python, Django, DRF, and React. Focused on authentication, REST API design, and database modeling.',
    tags: ['Python', 'Django', 'DRF', 'React', 'MySQL', 'JWT'],
  },
  {
    period: '2025',
    title: 'Flutter & Mobile Development',
    body: 'Expanded into cross-platform mobile development. Built the Coffee Ordering App, learning Dart, stateful widgets, and adaptive UI design.',
    tags: ['Flutter', 'Dart', 'Mobile UI'],
  },
  {
    period: '2026 – Present',
    title: 'Interview Prep & Deepening Knowledge',
    body: 'Actively solving LeetCode problems (200+) and studying system design, backend architecture, and distributed systems concepts.',
    tags: ['LeetCode', 'System Design', 'Algorithms'],
  },
]

const Experience = () => (
  <section id="experience" className="section" aria-label="Experience and journey">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '2.5rem' }}
      >
        <span className="section-label">Journey</span>
        <h2 className="section-heading">How I got here</h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {timeline.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 1.5rem', paddingBottom: '2rem', position: 'relative' }}
          >
            {/* Period */}
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#3a3a3a', paddingTop: '0.15rem', letterSpacing: '0.02em' }}>
              {item.period}
            </span>

            {/* Content */}
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#d4d4d4', margin: '0 0 0.4rem', letterSpacing: '-0.015em' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#5a5a5a', lineHeight: 1.65, margin: '0 0 0.65rem' }}>
                {item.body}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {item.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              {/* Line separator, not on last */}
              {i < timeline.length - 1 && (
                <div style={{ height: 1, background: '#161616', margin: '1.75rem 0 0' }} />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Experience
