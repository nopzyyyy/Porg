'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Button from '../ui/Button'

const skills = [
    "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "WebGL", "Sanity.io", "Node.js", "GraphQL"
]

export default function AboutContact() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%'])

    return (
        <section ref={containerRef} className="py-32 relative overflow-hidden">
            {/* Tech Stack Ticker */}
            <div className="mb-32 bg-white/5 py-8 transform -rotate-3 scale-110 border-y border-white/10">
                <motion.div style={{ x }} className="flex whitespace-nowrap gap-16">
                    {[...skills, ...skills, ...skills].map((skill, i) => (
                        <span key={i} className="text-6xl font-bold text-transparent stroke-text opacity-50">
                            {skill}
                        </span>
                    ))}
                </motion.div>
            </div>

            <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-20">
                {/* About */}
                <div>
                    <h2 className="text-4xl font-bold mb-8">About Me</h2>
                    <div className="space-y-8 border-l-2 border-white/10 pl-8">
                        <div className="relative">
                            <div className="absolute -left-[39px] top-2 w-4 h-4 bg-purple-500 rounded-full" />
                            <h3 className="text-xl font-bold">Senior Creative Developer</h3>
                            <p className="text-sm text-gray-400">2022 - Present</p>
                            <p className="mt-2 text-gray-300">Leading frontend architecture and creative direction for award-winning digital experiences.</p>
                        </div>
                        <div className="relative">
                            <div className="absolute -left-[39px] top-2 w-4 h-4 bg-cyan-500 rounded-full" />
                            <h3 className="text-xl font-bold">UI/UX Designer</h3>
                            <p className="text-sm text-gray-400">2019 - 2022</p>
                            <p className="mt-2 text-gray-300">Crafting user-centric interfaces and interactive prototypes for tech startups.</p>
                        </div>
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h2 className="text-4xl font-bold mb-8">Let's Talk</h2>
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Name</label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="hello@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Message</label>
                            <textarea
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="Tell me about your project..."
                            />
                        </div>
                        <Button className="w-full">Send Message</Button>
                    </form>
                </div>
            </div>

            <style jsx global>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
        }
      `}</style>
        </section>
    )
}
