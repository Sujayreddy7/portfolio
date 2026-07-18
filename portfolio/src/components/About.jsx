import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Code2, Smartphone, Database, Lightbulb, BookOpen, Server } from 'lucide-react'

const highlights = [
  { icon: GraduationCap, text: 'Final-year B.Tech Engineering student with CGPA 8.88/10' },
  { icon: Code2, text: 'Java as primary language — strong OOP, data structures, and problem-solving fundamentals' },
  { icon: Server, text: 'Python Full Stack backend development with Django, Django REST Framework & REST APIs' },
  { icon: Smartphone, text: 'Building cross-platform mobile applications with Flutter & Dart' },
  { icon: Database, text: 'Strong database design skills — MySQL and MongoDB' },
  { icon: Lightbulb, text: 'Problem solver focused on clean architecture and maintainable code' },
  { icon: BookOpen, text: 'Continuous learner exploring Data Structures, Algorithms, and System Design' },
]

const About = () => {
  return (
    <section id="about" className="section-padding px-6" aria-label="About section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section label */}
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            About Me
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
            Who I Am
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed max-w-3xl mb-12">
            I'm a final-year engineering student who enjoys turning complex problems into clean,
            elegant solutions. With{' '}
            <span className="text-slate-200 font-medium">Java</span> as my primary language,
            I build production-ready backend systems using{' '}
            <span className="text-slate-200 font-medium">Python, Django & Django REST Framework</span>,
            responsive frontends in{' '}
            <span className="text-slate-200 font-medium">React</span>,
            and cross-platform mobile apps with{' '}
            <span className="text-slate-200 font-medium">Flutter</span>.
          </p>
        </motion.div>

        {/* Highlights grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card p-5 flex items-start gap-4 group"
            >
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/15 transition-colors">
                <item.icon className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
