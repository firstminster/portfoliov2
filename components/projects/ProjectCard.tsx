import type { Project } from '@/data/projects'
import Tag from '@/components/ui/Tag'
import Chip from '@/components/ui/Chip'
import ButtonLink from '@/components/ui/ButtonLink'
import BrowserFrame from '@/components/ui/BrowserFrame'
import ArchitectureFlow from '@/components/ui/ArchitectureFlow'

const ProjectCard = ({ project }: { project: Project }) => {
    const { card } = project
    const { media } = card

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-cardBorder bg-cardBg">
            {/* Media */}
            <div className={`flex h-[220px] md:h-[240px] shrink-0 items-center p-6 md:p-7 ${media.type === 'flow' ? 'bg-cloudPanel' : 'bg-cardBgDeep'}`}>
                {media.type === 'browser' && (
                    <div className="h-full w-full">
                        <BrowserFrame src={media.shot.src} alt={card.title} cropped />
                    </div>
                )}
                {media.type === 'flow' && (
                    <div className="w-full">
                        <ArchitectureFlow rows={media.rows} />
                        <p className="mt-4 text-xs md:text-sm text-tagAmber/80 font-titleFont">{media.note}</p>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                <div className="flex flex-wrap gap-2">
                    {card.tags.map((t) => <Tag key={t.label} {...t} />)}
                </div>
                <h3 className="font-titleFont text-xl md:text-2xl font-bold text-white">{card.title}</h3>
                <p className="text-textDark leading-relaxed">{card.summary}</p>
                <div className="flex flex-wrap gap-2">
                    {card.stack.map((s) => <Chip key={s} label={s} />)}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-3">
                    {card.links.map((l) => <ButtonLink key={l.label} {...l} />)}
                </div>
            </div>
        </article>
    )
}

export default ProjectCard
