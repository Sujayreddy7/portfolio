import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, ChevronUp, Smartphone, Globe, Database, Layers } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Application',
    category: 'Full Stack · Production System',
    icon: Globe,
    image: '/assets/projects/ecommerce.png',
    description:
      'A production-ready e-commerce platform featuring secure authentication, product and category management, cart operations, and transaction-safe checkout with automatic stock updates.',
    tech: ['Python', 'Django', 'DRF', 'React', 'MySQL', 'JWT', 'REST API'],
    features: [
      'JWT-based authentication and role management',
      'Product catalog with category filtering and search',
      'Shopping cart with real-time stock validation',
      'Transaction-safe checkout with atomic stock updates',
      'Admin panel for product and order management',
    ],
    challenges: 'Implemented optimistic locking on inventory to prevent overselling under concurrent requests, ensuring data consistency without sacrificing performance.',
    github: 'https://github.com/Sujayreddy7/ecommerce',
    live: null,
    featured: true,
  },
  {
    id: 2,
    title: 'Media Notes Platform',
    category: 'Full Stack · SaaS Application',
    icon: Layers,
    image: '/assets/projects/ims.png',
    description:
      'A secure media notes application allowing users to create, manage, and access rich notes containing text, images, and videos. Built with Django REST Framework APIs and JWT authentication.',
    tech: ['Python', 'Django', 'DRF', 'React', 'MySQL', 'JWT'],
    features: [
      'Secure user authentication with JWT tokens',
      'Rich media support: text, images, and video notes',
      'RESTful API with proper HTTP semantics',
      'Responsive React frontend with clean UI',
      'Role-based access control for note management',
    ],
    challenges: 'Designed a flexible media storage architecture that supports multiple file types while keeping the API response structure clean and consistent.',
    github: 'https://github.com/Sujayreddy7/Media-Notes-Platform',
    live: null,
    featured: false,
  },
  {
    id: 3,
    title: 'Coffee Ordering App',
    category: 'Mobile · Flutter Application',
    icon: Smartphone,
    image: null,
    description:
      'A cross-platform mobile coffee ordering application built with Flutter and Dart. Features a clean, intuitive UI for browsing the menu, customizing orders, and a seamless checkout experience.',
    tech: ['Flutter', 'Dart', 'Cross-Platform', 'Mobile UI'],
    features: [
      'Cross-platform support for Android and iOS from a single codebase',
      'Clean and intuitive menu browsing with category filters',
      'Order customization (size, extras, quantity)',
      'Smooth navigation and page transitions',
      'Modern mobile UI with consistent design system',
    ],
    challenges: 'Built a highly responsive UI that adapts elegantly across different screen sizes and orientations, demonstrating Flutter\'s cross-platform strengths.',
    github: 'https://github.com/Sujayreddy7/coffee',
    live: null,
    featured: false,
  },
  {
    id: 4,
    title: 'React UI Dashboard',
    category: 'Frontend · Component Design',
    icon: Layers,
    image: '/assets/projects/portfolio.png',
    description:
      'A frontend-focused React project showcasing reusable components, state management with hooks, responsive layouts, and clean UI patterns following modern React best practices.',
    tech: ['React', 'JavaScript', 'Hooks', 'CSS', 'Responsive UI'],
    features: [
      'Reusable, composable component architecture',
      'State management using React Hooks (useState, useEffect, useRef)',
      'Fully responsive layout for all screen sizes',
      'Clean component separation with clear prop interfaces',
    ],
    challenges: 'Focused on creating a scalable component architecture where each component is fully self-contained, reusable, and independently testable.',
    github: 'https://github.com/Sujayreddy7',
    live: null,
    featured: false,
  },
]

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false)
  const Icon = project.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`card overflow-hidden ${project.featured ? 'ring-1 ring-indigo-500/20' : ''}`}
      aria-label={`Project: ${project.title}`}
    >
      {/* Project image */}
      <div className="relative h-48 bg-[#131d35] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Icon className="w-8 h-8 text-indigo-400" aria-hidden="true" />
            </div>
            <span className="text-xs text-slate-600 font-mono">Flutter Mobile App</span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="tag text-xs">
            {project.category.split('·')[0].trim()}
          </span>
        </div>

        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-1 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="p-6">
        {/* Sub-category */}
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-2">
          {project.category}
        </p>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{project.title}</h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        {/* Expand/collapse */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-400 transition-colors mb-4"
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" /> Hide Details
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" /> View Details
            </>
          )}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              {/* Key features */}
              <div className="mb-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  Key Features
                </h4>
                <ul className="flex flex-col gap-1.5">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/60 flex-shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenge solved */}
              <div className="mb-4 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-lg">
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-1.5">
                  Challenge Solved
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">{project.challenges}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="section-padding px-6" aria-label="Projects section">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Projects
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            Real-world applications demonstrating full-stack, mobile, and frontend engineering capabilities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
