import React from 'react'
import { Github, Linkedin, Code2 } from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/60 px-6 py-8" aria-label="Footer">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Branding */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">
            Sujay<span className="text-indigo-400">.</span>
          </span>
          <span className="text-slate-700 text-xs">·</span>
          <span className="text-xs text-slate-600">Java Full Stack & Flutter Developer</span>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Sujayreddy7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-600 hover:text-slate-300 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/venkat-sujay-paturu-74b553319"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-600 hover:text-slate-300 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://leetcode.com/u/sujay45/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="text-slate-600 hover:text-amber-400 transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-700">
          © {year} Sujay Reddy. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
