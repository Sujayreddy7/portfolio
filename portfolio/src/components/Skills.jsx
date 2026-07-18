import React from 'react'
import { motion } from 'framer-motion'

const groups = [
  {
    label: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'Dart', 'SQL'],
  },
  {
    label: 'Backend',
    items: ['Django', 'Django REST Framework', 'Spring Boot', 'REST APIs', 'JWT Auth'],
  },
  {
    label: 'Frontend',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'Mobile',
    items: ['Flutter', 'Dart', 'Cross-Platform Development'],
  },
  {
    label: 'Databases',
    items: ['MySQL', 'MongoDB'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code'],
  },
]

const Skills = () => (
  <section id="skills" className="section" aria-label="Skills">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Skills</span>
        <h2 className="section-heading">What I work with</h2>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {groups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: gi * 0.07 }}
            style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '0.5rem 1.5rem', alignItems: 'start' }}
          >
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#4a4a4a', letterSpacing: '0.06em', textTransform: 'uppercase', paddingTop: '0.15rem' }}>
              {group.label}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {group.items.map(item => (
                <span key={item} className="tag">{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Skills
