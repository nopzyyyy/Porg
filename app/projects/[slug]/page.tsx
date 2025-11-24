import Button from '@/components/ui/Button'
import { projects } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// This would normally be async and fetch from Sanity
export default function ProjectPage({ params }: { params: { slug: string } }) {
    const project = projects.find((p) => p.slug === params.slug)

    if (!project) {
        notFound()
    }

    return (
        <main className="min-h-screen bg-[#0a0a0a] pt-24 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <Link href="/" className="text-gray-400 hover:text-white transition-colors mb-8 inline-block">
                        ← Back to Projects
                    </Link>
                    <h1 className="text-5xl md:text-8xl font-bold mb-6 text-gradient-purple">
                        {project.title}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-sm uppercase tracking-wider text-gray-400">
                        <span>{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                    </div>
                </div>

                {/* Hero Media */}
                <div className="relative aspect-video w-full overflow-hidden rounded-3xl mb-20 glass-panel">
                    <video
                        src={project.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-bold mb-4">About the Project</h3>
                        <div className="h-1 w-10 bg-white/20 rounded-full mb-6" />
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-xl leading-relaxed text-gray-300">
                            {project.description}
                            <br /><br />
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </div>

                {/* Gallery */}
                <div className="grid grid-cols-1 gap-8 mb-32">
                    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Placeholder for more gallery images */}
                    <div className="grid grid-cols-2 gap-8">
                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5"></div>
                        <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5"></div>
                    </div>
                </div>

                {/* Next Project Navigation */}
                <div className="border-t border-white/10 pt-20 pb-32 text-center">
                    <h3 className="text-2xl mb-8 text-gray-400">Ready for the next one?</h3>
                    <Button>Next Project</Button>
                </div>
            </div>
        </main>
    )
}
