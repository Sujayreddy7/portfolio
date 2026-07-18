import React from 'react'
import { motion } from 'framer-motion'

const skillGroups = [
  {
    category: 'Languages',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'Dart', level: 75 },
      { name: 'SQL', level: 82 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 82 },
      { name: 'HTML & CSS', level: 88 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Django', level: 85 },
      { name: 'Django REST Framework', level: 84 },
      { name: 'Spring Boot', level: 78 },
      { name: 'REST APIs', level: 88 },
      { name: 'JWT Auth', level: 78 },
    ],
  },
  {
    category: 'Mobile',
    skills: [
      { name: 'Flutter', level: 78 },
      { name: 'Cross-Platform', level: 75 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 68 },
    ],
  },
  {
    category: 'Tools & Others',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'DSA', level: 72 },
    ],
  },
]

const SkillBar = ({ name, level, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className="group"
  >
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
        {name}
      </span>
      <span className="text-xs font-mono text-indigo-400/70">{level}%</span>
    </div>
    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full"
      />
    </div>
  </motion.div>
)

const Skills = () => {
  return (
    <section id="skills" className="section-padding px-6" aria-label="Skills section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Technical Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What I Work With
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            Skills honed through real projects, coursework, and continuous practice.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="card p-6"
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-indigo-500/40" aria-hidden="true" />
                {group.category}
              </h3>
              <div className="flex flex-col gap-4">
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 0.1 + si * 0.06}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
