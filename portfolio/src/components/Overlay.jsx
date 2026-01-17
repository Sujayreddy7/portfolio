import React from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import {
  Code2,
  Layers,
  Database,
  Terminal,
  Cpu,
  Palette,
  Zap,
  Wind,
  Binary,
  Linkedin,
} from "lucide-react"

/* ---------------- SKILLS DATA ---------------- */

const SKILLS = [
  { name: "Django", role: "Backend", icon: Code2, text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", glow: "shadow-emerald-500/20", dot: "bg-emerald-500/60" },
  { name: "React", role: "Frontend", icon: Layers, text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", glow: "shadow-blue-500/20", dot: "bg-blue-500/60" },
  { name: "MySQL", role: "Database", icon: Database, text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", glow: "shadow-cyan-500/20", dot: "bg-cyan-500/60" },
  { name: "Python", role: "Language", icon: Terminal, text: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", glow: "shadow-yellow-500/20", dot: "bg-yellow-500/60" },
  { name: "Java", role: "Core", icon: Cpu, text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", glow: "shadow-red-500/20", dot: "bg-red-500/60" },
  { name: "JavaScript", role: "Web Logic", icon: Zap, text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", glow: "shadow-amber-500/20", dot: "bg-amber-500/60" },
  { name: "Framer Motion", role: "Animation", icon: Palette, text: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30", glow: "shadow-purple-500/20", dot: "bg-purple-500/60" },
  { name: "Tailwind", role: "Styling", icon: Wind, text: "text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/30", glow: "shadow-sky-500/20", dot: "bg-sky-500/60" },
  { name: "DSA", role: "Logic", icon: Binary, text: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/30", glow: "shadow-indigo-500/20", dot: "bg-indigo-500/60" },
]

/* ---------------- COMPONENT ---------------- */

const OverlayRevised = ({ scrollContainerRef }) => {
  const shouldReduceMotion = useReducedMotion()
  const isMobile =
    typeof window !== "undefined" && window.innerWidth < 768

  const { scrollYProgress } = useScroll(
    scrollContainerRef
      ? { target: scrollContainerRef, offset: ["start start", "end end"] }
      : {}
  )

  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0])
  const introScale =
    shouldReduceMotion || isMobile
      ? 1
      : useTransform(scrollYProgress, [0, 0.15], [1.1, 0.95])

  const aboutOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.5], [0, 1, 1, 0])
  const aboutY =
    shouldReduceMotion || isMobile
      ? 0
      : useTransform(scrollYProgress, [0.2, 0.5], [120, -120])

  const skillsOpacity = useTransform(scrollYProgress, [0.55, 0.65, 0.78, 0.85], [0, 1, 1, 0])
  const skillsX =
    shouldReduceMotion || isMobile
      ? 0
      : useTransform(scrollYProgress, [0.55, 0.85], [-120, 120])

  const contactOpacity = useTransform(scrollYProgress, [0.88, 0.95, 1], [0, 1, 1])
  const contactScale =
    shouldReduceMotion || isMobile
      ? 1
      : useTransform(scrollYProgress, [0.88, 1], [0.95, 1])

  return (
    <div className="relative w-full overflow-x-hidden">

      {/* INTRO */}
      <section className="min-h-screen py-28 flex items-center justify-center text-center px-6">
        <motion.div style={{ opacity: introOpacity, scale: introScale }}>
          <h1 className="text-5xl sm:text-6xl md:text-9xl font-black text-white">
            Sujay <span className="text-blue-500">Reddy</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl md:text-3xl text-white/80">
            Python Full-Stack Developer
          </p>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-white/60">
            Django • REST APIs • React • MySQL • Tailwind • Framer Motion
          </p>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="min-h-screen py-28 flex items-center justify-center px-6">
        <motion.div
          style={{ opacity: aboutOpacity, y: aboutY }}
          className="max-w-4xl bg-black/70 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-12 md:p-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            About Me
          </h2>
          <p className="text-base sm:text-lg md:text-2xl text-white/80 leading-relaxed">
            I build scalable backend systems using <span className="font-bold text-white">Django</span> and REST APIs,
            paired with clean, responsive interfaces in <span className="font-bold text-white">React</span>.
            I focus on authentication, database design, performance, and maintainable code.
          </p>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section className="min-h-screen py-28 flex items-center justify-center px-6">
        <motion.div style={{ opacity: skillsOpacity, x: skillsX }} className="w-full max-w-7xl">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white text-center mb-6">
            Skills
          </h2>
          <p className="text-center text-white/60 mb-14">
            Technologies used in real-world and production-style projects
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {SKILLS.map((skill) => (
              <motion.div
                key={skill.name}
                whileHover={{ y: -6, scale: 1.03 }}
                className={`relative rounded-2xl p-6 text-center border ${skill.border} ${skill.bg} ${skill.glow}`}
              >
                <skill.icon className={`w-10 h-10 mx-auto mb-4 ${skill.text}`} />
                <h3 className={`text-xl font-black ${skill.text}`}>
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs uppercase text-white/50">
                  {skill.role}
                </p>
                <div className={`absolute top-3 right-3 w-1.5 h-1.5 rounded-full ${skill.dot}`} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section className="min-h-screen py-28 flex items-center justify-center px-6">
        <motion.div
          style={{ opacity: contactOpacity, scale: contactScale }}
          className="max-w-5xl w-full bg-white text-black rounded-[2.5rem] p-10 sm:p-14 md:p-24 text-center"
        >
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black mb-6">
            Let’s Connect
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl mb-12">
            Open to internships, freelance work, and entry-level roles.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="mailto:sujay511@gmail.com"
              className="bg-black text-white px-12 py-5 rounded-full text-lg font-black hover:bg-blue-600 transition-all"
            >
              Email Me →
            </a>

            <a
              href="https://www.linkedin.com/in/venkat-sujay-paturu-74b553319"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 border-2 border-black px-12 py-5 rounded-full text-lg font-black hover:bg-black hover:text-white transition-all"
            >
              <Linkedin className="w-6 h-6" />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

    </div>
  )
}

export default OverlayRevised
