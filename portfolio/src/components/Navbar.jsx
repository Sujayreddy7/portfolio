import React from 'react'

const Navbar = () => {
    const [activeSection, setActiveSection] = React.useState('home')
    const [isMenuOpen, setIsMenuOpen] = React.useState(false)

    React.useEffect(() => {
        const handleScrollSpy = () => {
            const scrollValues = [
                { id: 'about', val: window.innerHeight * 4 * 0.35 },
                { id: 'skills', val: window.innerHeight * 4 * 0.65 },
                { id: 'contact', val: window.innerHeight * 4 * 0.90 },
                { id: 'projects', val: document.getElementById('projects-section')?.offsetTop || 99999 }
                // Note: Projects offsetTop might need adjustment context
            ]

            // Simple logic: Highlight the one we are closest to or passed
            // For scrollytelling it's tricky, relying on scrollY
            const scrollY = window.scrollY

            if (scrollY < 100) {
                setActiveSection('home')
                return
            }

            // Check Projects first (usually last)
            const projectsEl = document.getElementById('projects-section')
            if (projectsEl && scrollY >= projectsEl.offsetTop - 500) {
                setActiveSection('projects')
                return
            }

            // Check others based on percentage (approximate for UI feedback)
            const totalH = window.innerHeight * 4
            const progress = scrollY / (totalH - window.innerHeight)

            if (progress > 0.85) setActiveSection('contact')
            else if (progress > 0.55) setActiveSection('skills')
            else if (progress > 0.25) setActiveSection('about')
            else setActiveSection('home')
        }

        window.addEventListener('scroll', handleScrollSpy)
        return () => window.removeEventListener('scroll', handleScrollSpy)
    }, [])

    const handleScroll = (sectionId) => {
        setIsMenuOpen(false)
        const element = document.getElementById(sectionId === 'projects' ? 'projects-section' : sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        } else if (sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const navLinks = [
        { name: 'Profile', id: 'about' },
        { name: 'Tech Stack', id: 'skills' },
        { name: 'Contact', id: 'contact' },
        { name: 'Work', id: 'projects' },
    ]

    return (
        <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
            {/* Glass Container */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md border-b border-white/10" />

            <div className="relative max-w-7xl mx-auto px-6 h-20 flex justify-between items-center text-white">
                {/* Logo */}
                <div
                    className="text-2xl font-black tracking-tighter cursor-pointer hover:text-gray-300 transition-colors"
                    onClick={() => handleScroll('home')}
                >
                    SR.
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-12">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <button
                                onClick={() => handleScroll(link.id)}
                                className={`text-sm font-medium tracking-widest uppercase transition-colors relative group py-2
                                    ${activeSection === link.id ? 'text-white' : 'text-gray-400 hover:text-white'}
                                `}
                            >
                                {link.name}
                                {/* Active Indicator line */}
                                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-white transform transition-transform duration-300 origin-left
                                    ${activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}
                                `} />
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <div className="space-y-2">
                        <span className={`block w-8 h-0.5 bg-white transition-transform ${isMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
                        <span className={`block w-8 h-0.5 bg-white transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-8 h-0.5 bg-white transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
                    </div>
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col space-y-6 text-center">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => handleScroll(link.id)}
                            className={`text-lg font-bold tracking-widest uppercase 
                                ${activeSection === link.id ? 'text-white' : 'text-gray-500'}
                            `}
                        >
                            {link.name}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    )
}

export default Navbar
