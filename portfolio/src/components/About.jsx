import React from 'react'
import { motion } from 'framer-motion'

const About = () => (
  <section id="about" className="section" aria-label="About">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">About</span>
        <h2 className="section-heading">A bit about me</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#8a8a8a', fontSize: '0.96rem', lineHeight: 1.75, maxWidth: 600 }}>
          <p style={{ margin: 0 }}>
            I'm a final-year B.Tech Computer Science student (CGPA: <strong style={{ color: '#d4d4d4' }}>8.88 / 10</strong>) who enjoys
            building things that work well. I care about writing clean, maintainable code and thinking
            through problems properly before jumping to a solution.
          </p>
          <p style={{ margin: 0 }}>
            My primary language is <strong style={{ color: '#d4d4d4' }}>Java</strong>. For full-stack web development I use{' '}
            <strong style={{ color: '#d4d4d4' }}>Python and Django</strong> on the backend with{' '}
            <strong style={{ color: '#d4d4d4' }}>React</strong> on the frontend. I also build
            cross-platform mobile apps with <strong style={{ color: '#d4d4d4' }}>Flutter</strong>.
          </p>
          <p style={{ margin: 0 }}>
            Outside of coursework, I practice data structures and algorithms on LeetCode and
            focus on understanding systems at a deeper level — not just making things work,
            but understanding <em>why</em> they work.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
)

export default About
