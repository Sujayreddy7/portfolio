import React from 'react'
import { motion } from 'framer-motion'
import { Code2, BarChart2, ExternalLink, Trophy, Hash } from 'lucide-react'

const stats = [
  { label: 'Problems Solved', value: '200+', icon: Trophy },
  { label: 'Topics Covered', value: 'DSA', icon: Hash },
  { label: 'Skill Focus', value: 'Algorithms', icon: BarChart2 },
]

const topics = [
  'Arrays & Strings',
  'Linked Lists',
  'Trees & Graphs',
  'Dynamic Programming',
  'Binary Search',
  'Sorting Algorithms',
  'Recursion & Backtracking',
  'Hash Maps',
  'Two Pointers',
  'Stack & Queue',
]

const LeetCode = () => {
  return (
    <section id="leetcode" className="section-padding px-6" aria-label="Competitive programming section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Problem Solving
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Competitive Coding
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            Regularly practicing Data Structures & Algorithms to sharpen problem-solving fundamentals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: LeetCode profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 card p-8 flex flex-col justify-between"
          >
            {/* Profile header */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                  {/* LeetCode-style icon */}
                  <Code2 className="w-7 h-7 text-amber-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">LeetCode</h3>
                  <p className="text-sm text-slate-500 font-mono">@sujay45</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-col gap-4 mb-8">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0"
                  >
                    <div className="flex items-center gap-2.5">
                      <stat.icon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      <span className="text-sm text-slate-400">{stat.label}</span>
                    </div>
                    <span className="text-sm font-bold text-white font-mono">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://leetcode.com/u/sujay45/"
              target="_blank"
              rel="noopener noreferrer"
              id="leetcode-profile-link"
              aria-label="Visit LeetCode profile of sujay45"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 font-semibold text-sm hover:bg-amber-500/20 hover:border-amber-500/40 transition-all duration-200"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Visit LeetCode Profile
            </a>
          </motion.div>

          {/* Right: Topics covered */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-3 card p-8"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-indigo-500/40" aria-hidden="true" />
              Topics Practiced
            </h3>

            <div className="flex flex-wrap gap-3">
              {topics.map((topic, i) => (
                <motion.span
                  key={topic}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }}
                  className="tag"
                >
                  {topic}
                </motion.span>
              ))}
            </div>

            {/* Divider */}
            <div className="mt-8 pt-8 border-t border-slate-800">
              <div className="flex items-start gap-3">
                <BarChart2 className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <p className="text-sm text-slate-400 leading-relaxed">
                  Consistent practice on LeetCode focusing on{' '}
                  <strong className="text-slate-200">Data Structures & Algorithms</strong>{' '}
                  — arrays, trees, graphs, dynamic programming, and more — to build strong problem-solving fundamentals for technical interviews.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default LeetCode
