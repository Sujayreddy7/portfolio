import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const topics = [
  'Arrays & Strings', 'Linked Lists', 'Binary Search',
  'Trees & Graphs', 'Dynamic Programming', 'Recursion & Backtracking',
  'Hash Maps', 'Two Pointers', 'Stack & Queue', 'Sorting',
]

const LeetCode = () => (
  <section id="leetcode" className="section" aria-label="Problem solving">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Problem Solving</span>
        <h2 className="section-heading">Competitive Coding</h2>

        <p style={{ fontSize: '0.96rem', color: '#6b6b6b', lineHeight: 1.7, maxWidth: 560, margin: '0 0 1.75rem' }}>
          I practice data structures and algorithms regularly on LeetCode to build strong
          problem-solving fundamentals. Solved <strong style={{ color: '#d4d4d4' }}>200+</strong> problems
          across key topics.
        </p>

        {/* Topics */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.75rem' }}>
          {topics.map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        {/* Link */}
        <a
          href="https://leetcode.com/u/sujay45/"
          target="_blank"
          rel="noopener noreferrer"
          id="leetcode-profile-link"
          aria-label="LeetCode profile"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            fontSize: '0.875rem', fontWeight: 600,
            color: '#6366f1',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          View LeetCode Profile <ExternalLink size={14} />
        </a>
      </motion.div>
    </div>
  </section>
)

export default LeetCode
