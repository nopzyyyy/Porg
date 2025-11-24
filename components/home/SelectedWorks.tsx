'use client'

import { projects } from '@/lib/data'
import { motion } from 'framer-motion'
import { useState } from 'react'
import ProjectCard from '../ui/ProjectCard'

export default function SelectedWorks() {
    const [hoveredProject, setHoveredProject] = useState<number | null>(null)

    return (
        <section className="relative py-32 px-4 min-h-screen z-20">
            {/* Background Dimming Effect */}
            <motion.div
                animate={{ opacity: hoveredProject ? 0.5 : 0 }}
                className="fixed inset-0 bg-black pointer-events-none z-0 transition-opacity duration-500"
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="mb-20">
                    <h2 className="text-5xl md:text-7xl font-bold mb-4">Selected Works</h2>
                    <div className="h-1 w-20 bg-white/20 rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            setHoveredProject={setHoveredProject}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
