import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ScrollyCanvas = ({ scrollContainerRef }) => {
    const canvasRef = useRef(null)
    const [images, setImages] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    // Using the container ref to map 0% -> 100% correctly
    const { scrollYProgress } = useScroll({
        target: scrollContainerRef,
        offset: ["start start", "end end"]
    })

    const frameCount = 84

    // PRELOAD IMAGES
    useEffect(() => {
        console.log("ScrollyCanvas: Starting image preload...")
        let loadedCount = 0
        const entryImages = []

        for (let i = 0; i < frameCount; i++) {
            const img = new Image()
            const frameIndex = i.toString().padStart(3, '0')
            img.src = `/sequence/frame_${frameIndex}.png`

            img.onload = () => {
                loadedCount++
                if (loadedCount === frameCount) {
                    console.log("ScrollyCanvas: All frames loaded.")
                    setIsLoading(false)
                }
            }
            img.onerror = () => {
                console.error(`ScrollyCanvas: Failed to load frame ${frameIndex}`)
                loadedCount++
                if (loadedCount === frameCount) setIsLoading(false)
            }
            entryImages.push(img)
        }
        setImages(entryImages)
    }, [])

    // RENDER LOOP
    useEffect(() => {
        if (!canvasRef.current || images.length === 0) return
        const canvas = canvasRef.current
        const context = canvas.getContext('2d')

        const render = (progress) => {
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(progress * frameCount)
            )

            const img = images[frameIndex]
            if (!img) return

            // Resize canvas to window
            if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
                canvas.width = window.innerWidth
                canvas.height = window.innerHeight
            }

            // Fallback clear color (Dark Grey instead of Pure Black)
            // If the user sees BLUE, then the drawImage logic is failing but render is firing.
            context.fillStyle = '#1a1a1a'
            context.fillRect(0, 0, canvas.width, canvas.height)

            if (img.complete) {
                const cw = canvas.width
                const ch = canvas.height
                const iw = img.width
                const ih = img.height

                const ratio = Math.max(cw / iw, ch / ih)
                const nw = iw * ratio
                const nh = ih * ratio
                const cx = (cw - nw) / 2
                const cy = (ch - nh) / 2

                context.drawImage(img, cx, cy, nw, nh)
            } else {
                // If not complete, draw a tiny indicator
                context.fillStyle = '#1e3a8a' // Dark blue
                context.fillRect(10, 10, 10, 10)
            }
        }

        // Initial draw
        render(scrollYProgress.get())

        // Subscribe to changes
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            requestAnimationFrame(() => render(latest))
        })

        return () => unsubscribe()
    }, [isLoading, images, scrollYProgress])

    return (
        <div className="fixed inset-0 w-full h-full bg-black -z-10 pointer-events-none overflow-hidden">
            <motion.canvas
                ref={canvasRef}
                className="block w-full h-full object-cover"
            />

            {/* Dark Cinematic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />

            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black z-50">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white font-black tracking-widest uppercase">Loading Cinematic</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ScrollyCanvas
