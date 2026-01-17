import React from 'react'
import { motion } from 'framer-motion'
import { Github } from 'lucide-react'

const projects = [
    {
        title: "Media Notes Platform",
        category: "Full Stack Application",
        tags: ["Django", "DRF", "React", "JWT", "MySQL"],
        description:
            "A secure media notes application that allows users to create, manage, and access notes with text, images, and videos. Built using Django REST Framework with JWT authentication and RESTful APIs.",
        github: "https://github.com/Sujayreddy7/Media-Notes-Platform"
    },
    {
        title: "E-Commerce Application",
        category: "Production System",
        tags: ["Django", "DRF", "React", "Axios", "MySQL"],
        description:
            "A production-ready e-commerce platform featuring authentication, product and category management, cart operations, and transaction-safe checkout with automatic stock updates.",
        github: "https://github.com/Sujayreddy7/ecommerce"
    },
    {
        title: "React UI Dashboard",
        category: "Frontend Development",
        tags: ["React", "Hooks", "Component Design", "Responsive UI"],
        description:
            "A frontend-focused React project showcasing reusable components, state management using hooks, responsive layouts, and clean UI patterns. Built to practice component-driven development and modern React best practices.",
        github: "https://github.com/Sujayreddy7"
    }
]

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="px-6 md:px-12 py-10 border-b border-white/10"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
                <span className="text-[11px] font-black tracking-[0.3em] uppercase text-purple-400">
                    {project.category}
                </span>
                <span className="text-lg font-black text-white/20">
                    0{index + 1}
                </span>
            </div>

            {/* Title */}
            <h3 className="text-3xl md:text-4xl font-black text-white mb-3">
                {project.title}
            </h3>

            {/* Description */}
            <p className="text-sm md:text-base text-white/60 max-w-4xl mb-4">
                {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-4">
                {project.tags.map(tag => (
                    <span
                        key={tag}
                        className="text-[10px] font-black text-white/35 uppercase tracking-[0.25em]"
                    >
                        #{tag}
                    </span>
                ))}
            </div>

            {/* GitHub */}
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/50 hover:text-purple-400 transition-colors"
            >
                <Github className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] border-b border-transparent hover:border-purple-400">
                    View Source Code
                </span>
            </a>
        </motion.div>
    )
}

const Projects = () => {
    return (
        <section
            id="projects-section"
            className="w-full bg-[#0a0710] pt-6 md:pt-10 -mt-24 md:-mt-32"
        >
            {/* Section Header */}
            <div className="px-6 md:px-12 mb-6">
                <span className="text-purple-400 text-[11px] font-black tracking-[0.4em] uppercase">
                    Selected Work
                </span>
                <h2 className="text-5xl md:text-6xl font-black text-white mt-2">
                    Projects
                </h2>
            </div>

            {/* Projects */}
            {projects.map((project, index) => (
                <ProjectCard
                    key={index}
                    project={project}
                    index={index}
                />
            ))}
        </section>
    )
}

export default Projects
