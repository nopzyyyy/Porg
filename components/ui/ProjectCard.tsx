'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'

interface ProjectCardProps {
    project: any
    index: number
    setHoveredProject: (id: number | null) => void
}

export default function ProjectCard({ project, index, setHoveredProject }: ProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)

    // Parallax effect
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ['start end', 'end start']
    })

    const y = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -50 : 50])

    return (
        <motion.div
            ref={cardRef}
            style={{ y }}
            className={`relative group mb-20 ${index % 2 === 0 ? 'md:mt-0' : 'md:mt-32'}`}
            onMouseEnter={() => {
                setIsHovered(true)
                setHoveredProject(project.id)
            }}
            onMouseLeave={() => {
                setIsHovered(false)
                setHoveredProject(null)
            }}
        >
            <Link href={`/projects/${project.slug}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl glass-panel">
                    {/* Image */}
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Video Preview Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 z-10 bg-black/50"
                    >
                        {isHovered && (
                            <video
                                src={project.video}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover opacity-80"
                            />
                        )}
                    </motion.div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-bold uppercase tracking-widest border border-white/20 px-3 py-1 rounded-full backdrop-blur-md bg-black/30">
                                {project.year}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {project.title}
                            </h3>
                            <p className="text-sm text-gray-300 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                {project.category}
                            </p>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
