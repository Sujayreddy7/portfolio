import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award } from 'lucide-react'

const Education = () => {
  return (
    <section id="education" className="section-padding px-6" aria-label="Education section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="card p-8 max-w-3xl"
        >
          <div className="flex items-start gap-5">
            {/* Icon */}
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-indigo-400" aria-hidden="true" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Bachelor of Technology
                  </h3>
                  <p className="text-slate-400 mt-0.5">
                    Computer Science & Engineering
                  </p>
                </div>

                {/* CGPA Badge */}
                <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <Award className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">CGPA</p>
                    <p className="text-lg font-black text-indigo-300 leading-none font-mono">
                      8.88
                      <span className="text-xs text-slate-500 font-normal">/10</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-slate-800 my-4" aria-hidden="true" />

              {/* Details */}
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Calendar className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <span>2022 – 2026 (Final Year)</span>
                </div>
              </div>

              {/* Key coursework */}
              <div className="mt-5">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-2.5 font-semibold">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Data Structures & Algorithms',
                    'Database Management',
                    'Object-Oriented Programming',
                    'Operating Systems',
                    'Computer Networks',
                    'Software Engineering',
                  ].map((course) => (
                    <span key={course} className="tag">{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
