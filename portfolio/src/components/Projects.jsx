import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Application',
    type: 'Full Stack · Python / Django',
    image: '/assets/projects/ecommerce.png',
    description: 'A production-ready e-commerce platform with secure authentication, product management, shopping cart, and transaction-safe checkout with automatic stock updates.',
    tech: ['Python', 'Django', 'DRF', 'React', 'MySQL', 'JWT'],
    features: [
      'JWT authentication and session management',
      'Product catalog with category filters and search',
      'Cart with real-time stock validation',
      'Atomic checkout with inventory rollback on failure',
      'Admin panel for orders and product management',
    ],
    challenges: 'Solved concurrent stock depletion by implementing atomic database transactions with select_for_update locks, preventing overselling without sacrificing response time.',
    github: 'https://github.com/Sujayreddy7/ecommerce',
    live: null,
  },
  {
    id: 2,
    title: 'Media Notes Platform',
    type: 'Full Stack · Python / Django',
    image: '/assets/projects/ims.png',
    description: 'A secure notes application where users can create and manage rich notes with text, images, and video. Built with Django REST Framework and a React frontend.',
    tech: ['Python', 'Django', 'DRF', 'React', 'MySQL', 'JWT'],
    features: [
      'JWT-based user authentication',
      'Rich media notes: text, images, video uploads',
      'REST API following HTTP semantics',
      'Role-based access control',
    ],
    challenges: 'Designed a single unified API response schema that cleanly handles multiple media types without special-casing each type on the frontend.',
    github: 'https://github.com/Sujayreddy7/Media-Notes-Platform',
    live: null,
  },
  {
    id: 3,
    title: 'Coffee Ordering App',
    type: 'Mobile · Flutter / Dart',
    image: null,
    description: 'A cross-platform coffee ordering app built with Flutter. Features a clean menu browsing experience, order customization, and a smooth checkout flow on both Android and iOS.',
    tech: ['Flutter', 'Dart', 'Cross-Platform'],
    features: [
      'Single codebase for Android and iOS',
      'Menu browsing with category filtering',
      'Order customization: size, extras, quantity',
      'Smooth page transitions and responsive layout',
    ],
    challenges: 'Achieved a consistent UI across different screen densities and OS-level widget behaviours while keeping the state management predictable and easy to follow.',
    github: 'https://github.com/Sujayreddy7/coffee',
    live: null,
  },
  {
    id: 4,
    title: 'React UI Dashboard',
    type: 'Frontend · React',
    image: '/assets/projects/portfolio.png',
    description: 'A frontend project focused on reusable component design, hooks-based state management, and responsive layouts using modern React patterns.',
    tech: ['React', 'JavaScript', 'CSS', 'Hooks'],
    features: [
      'Composable, reusable component library',
      'State management with useState, useEffect, useRef',
      'Responsive grid layouts',
      'Clean prop interfaces for each component',
    ],
    challenges: 'Designed every component to be fully self-contained and independently testable, which improved reuse and made iterating on layouts much faster.',
    github: 'https://github.com/Sujayreddy7',
    live: null,
  },
]

const ProjectCard = ({ project, index }) => {
  const [open, setOpen] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      aria-label={`Project: ${project.title}`}
      style={{
        border: '1px solid #1f1f1f',
        borderRadius: 10,
        overflow: 'hidden',
        background: '#141414',
        transition: 'border-color 0.2s',
      }}
      whileHover={{ borderColor: '#2f2f2f' }}
    >
      {/* Image */}
      {project.image ? (
        <div style={{ height: 180, overflow: 'hidden', background: '#0d0d0d' }}>
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75 }}
          />
        </div>
      ) : (
        <div style={{ height: 180, background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: '#3a3a3a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Flutter · Mobile
          </span>
        </div>
      )}

      {/* Body */}
      <div style={{ padding: '1.25rem 1.5rem' }}>
        <p style={{ fontSize: '0.72rem', color: '#4a4a4a', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
          {project.type}
        </p>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f5f5f5', margin: '0 0 0.65rem', letterSpacing: '-0.02em' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.875rem', color: '#6b6b6b', lineHeight: 1.65, margin: '0 0 1rem' }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
          {project.tech.map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        {/* Toggle details */}
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
            fontSize: '0.78rem', fontWeight: 500, color: '#4a4a4a',
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            marginBottom: '0.75rem', transition: 'color 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#8a8a8a'}
          onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
        >
          {open ? <><ChevronUp size={13} /> Less</> : <><ChevronDown size={13} /> Details</>}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              style={{ overflow: 'hidden', marginBottom: '0.75rem' }}
            >
              <ul style={{ margin: '0 0 0.85rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {project.features.map((f, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.855rem', color: '#6b6b6b', lineHeight: 1.55 }}>
                    <span style={{ color: '#6366f1', marginTop: '0.45rem', flexShrink: 0, fontSize: '0.5rem' }}>●</span>
                    {f}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: '0.835rem', color: '#4a4a4a', lineHeight: 1.6, margin: 0, borderLeft: '2px solid #1f1f1f', paddingLeft: '0.75rem' }}>
                <strong style={{ color: '#6b6b6b', display: 'block', marginBottom: '0.2rem', fontSize: '0.72rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Challenge</strong>
                {project.challenges}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1.25rem', borderTop: '1px solid #1a1a1a', paddingTop: '0.85rem' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 500, color: '#4a4a4a', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#d4d4d4'}
            onMouseLeave={e => e.currentTarget.style.color = '#4a4a4a'}
          >
            <Github size={14} /> GitHub
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', fontWeight: 500, color: '#6366f1', transition: 'opacity 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

const Projects = () => (
  <section id="projects" className="section" aria-label="Projects">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label">Projects</span>
        <h2 className="section-heading">Things I've built</h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1rem' }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </div>
  </section>
)

export default Projects
