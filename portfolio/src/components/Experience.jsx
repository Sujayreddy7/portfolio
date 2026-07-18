import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Code2, Smartphone, TrendingUp } from 'lucide-react'

const milestones = [
  {
    icon: BookOpen,
    title: 'Started Engineering Journey',
    period: '2022',
    description:
      'Began B.Tech in Computer Science. Built strong foundations in Java, OOP, data structures, and algorithms.',
    tags: ['Java', 'C++', 'DSA', 'OOP'],
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    period: '2023 – 2024',
    description:
      'Transitioned from coursework to real-world development. Built the Media Notes Platform and E-Commerce application with Python, Django, Django REST Framework, and React.',
    tags: ['Python', 'Django', 'DRF', 'REST APIs', 'React', 'MySQL'],
  },
  {
    icon: Smartphone,
    title: 'Flutter & Mobile Development',
    period: '2024',
    description:
      'Expanded into cross-platform mobile development with Flutter and Dart. Built the Coffee Ordering App, gaining hands-on experience in Dart, stateful widgets, and mobile UI design.',
    tags: ['Flutter', 'Dart', 'Mobile UI', 'Cross-Platform'],
  },
  {
    icon: TrendingUp,
    title: 'Interview Preparation & Growth',
    period: '2025 – Present',
    description:
      'Actively solving problems on LeetCode (200+ problems). Deepening knowledge of system design, backend architecture, and preparing for software engineering roles.',
    tags: ['LeetCode', 'System Design', 'Algorithms', 'Java'],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="section-padding px-6" aria-label="Experience and journey section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Development Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Experience & Growth
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            A timeline of my technical development — from foundations to production-ready projects.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/30 via-indigo-500/15 to-transparent hidden sm:block"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className="hidden sm:flex absolute left-0 w-14 h-14 rounded-2xl bg-surface border border-indigo-500/20 items-center justify-center"
                  aria-hidden="true"
                >
                  <m.icon className="w-5 h-5 text-indigo-400" />
                </div>

                {/* Card */}
                <div className="card p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    {/* Mobile icon */}
                    <div className="sm:hidden w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <m.icon className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                    </div>

                    <h3 className="text-base font-bold text-white">{m.title}</h3>
                    <span className="ml-auto text-xs font-mono text-indigo-400/80 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/15">
                      {m.period}
                    </span>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{m.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {m.tags.map((tag) => (
                      <span key={tag} className="tag text-xs">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
