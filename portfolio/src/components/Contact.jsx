import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Download, ArrowRight } from 'lucide-react'

const contactLinks = [
  {
    label: 'Email',
    value: 'sujay511@gmail.com',
    href: 'mailto:sujay511@gmail.com',
    icon: Mail,
    id: 'contact-email',
  },
  {
    label: 'GitHub',
    value: 'Sujayreddy7',
    href: 'https://github.com/Sujayreddy7',
    icon: Github,
    id: 'contact-github',
  },
  {
    label: 'LinkedIn',
    value: 'Venkat Sujay Paturu',
    href: 'https://www.linkedin.com/in/venkat-sujay-paturu-74b553319',
    icon: Linkedin,
    id: 'contact-linkedin',
  },
]

const Contact = () => {
  return (
    <section id="contact" className="section-padding px-6" aria-label="Contact section">
      <div className="max-w-6xl mx-auto">
        {/* Top CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="card p-10 sm:p-14 text-center mb-10 relative overflow-hidden"
        >
          {/* Subtle background gradient */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-transparent to-violet-600/5 pointer-events-none"
            aria-hidden="true"
          />

          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Get in Touch
          </p>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Let's Build Something{' '}
            <span className="gradient-text">Great</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
            I'm open to internships, entry-level software engineering roles, and interesting collaborations.
            Feel free to reach out!
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:sujay511@gmail.com"
              id="contact-email-cta"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              Send an Email
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/resume.pdf"
              download
              id="contact-resume-download"
              aria-label="Download resume"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-slate-600 hover:border-indigo-500/50 text-slate-300 hover:text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Contact links row */}
        <div className="grid sm:grid-cols-3 gap-4">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              id={link.id}
              aria-label={`${link.label}: ${link.value}`}
              className="card p-5 flex items-center gap-4 hover:border-indigo-500/30 group transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/15 transition-colors">
                <link.icon className="w-4.5 h-4.5 text-indigo-400" aria-hidden="true" />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest">{link.label}</p>
                <p className="text-sm text-slate-300 font-medium truncate group-hover:text-white transition-colors">
                  {link.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
