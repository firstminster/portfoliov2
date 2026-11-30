import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects, LINKS, type Category } from '@/data/projects'
import FeaturedProjectCard from './projects/FeaturedProjectCard'
import ProjectCard from './projects/ProjectCard'
import ButtonLink from './ui/ButtonLink'
import SectionTitle from './SectionTitle'

const filters: { label: string; value: Category | 'all' }[] = [
    { label: 'All', value: 'all' },
    { label: 'Mobile', value: 'mobile' },
    { label: 'Web', value: 'web' },
    { label: 'Full-stack', value: 'fullstack' },
    { label: 'Cloud', value: 'cloud' },
]

const fade = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 16 },
    transition: { duration: 0.3 },
}

const Projects = () => {
    const [active, setActive] = useState<Category | 'all'>('all')

    const visible = projects.filter((p) => active === 'all' || p.categories.includes(active))
    const featured = visible.filter((p) => p.featured)
    const rest = visible.filter((p) => !p.featured)

    return (
        <section id='project' className='max-w-container mx-auto lgl:px-20 py-24'>
            {/* Header */}
            <SectionTitle title="Products I've Shipped" titleNo="03" />
            <p className="mt-6 max-w-2xl text-base md:text-lg text-textDark leading-relaxed">
                Client builds across mobile, web and backend. Each one has a short case study: the problem, what I built, and how it went.
            </p>

            {/* Filters */}
            <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
                {filters.map((f) => (
                    <button
                        key={f.value}
                        type="button"
                        onClick={() => setActive(f.value)}
                        aria-pressed={active === f.value}
                        className={`rounded-full border px-4 py-2 text-sm font-titleFont font-medium duration-300 ${
                            active === f.value
                                ? 'border-textLight bg-textLight text-bodyColor'
                                : 'border-cardBorder text-textLight hover:border-textGreen hover:text-textGreen'
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Cards */}
            <div className="mt-8 flex flex-col gap-8">
                <AnimatePresence mode="popLayout">
                    {featured.map((p) => (
                        <motion.div key={p.slug} layout {...fade}>
                            <FeaturedProjectCard project={p} />
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div className="grid gap-8 lgl:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                        {rest.map((p) => (
                            <motion.div key={p.slug} layout {...fade}>
                                <ProjectCard project={p} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="mt-12 flex justify-center">
                <ButtonLink label="More code on GitHub" href={LINKS.github} external />
            </div>
        </section>
    )
}

export default Projects
