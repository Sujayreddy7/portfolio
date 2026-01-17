import React from 'react'
import ScrollyCanvas from './components/ScrollyCanvas'
import Overlay from './components/Overlay'
import Projects from './components/Projects'
import Navbar from './components/Navbar'

const App = () => {
    const containerRef = React.useRef(null)

    return (
        <main className="bg-background text-white min-h-screen">
            <Navbar />
            {/* Fixed Background Canvas */}
            <ScrollyCanvas scrollContainerRef={containerRef} />

            {/* Scrollytelling Section */}
            <div ref={containerRef} className="relative z-10">
                {/* Overlay sits on top in normal flow */}
                <Overlay scrollContainerRef={containerRef} />

                {/* SCROLL ANCHORS (Invisible targets for Navbar) */}
                <div id="about" className="absolute top-[25%] invisible" />
                <div id="skills" className="absolute top-[50%] invisible" />
                <div id="contact" className="absolute top-[75%] invisible" />
            </div>

            {/* Projects Section */}
            <Projects />
        </main>
    )
}

export default App
