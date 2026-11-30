import type { Project } from '@/data/projects'
import Tag from '@/components/ui/Tag'
import Chip from '@/components/ui/Chip'
import StatCard from '@/components/ui/StatCard'
import ButtonLink from '@/components/ui/ButtonLink'
import PhoneShot from '@/components/ui/PhoneShot'

const FeaturedProjectCard = ({ project }: { project: Project }) => {
    const { card } = project
    const shots = card.media.type === 'phones' ? card.media.shots : []

    return (
        <article className="grid lgl:grid-cols-2 overflow-hidden rounded-2xl border border-cardBorder bg-cardBg">
            {/* Media */}
            <div className="flex items-center justify-center gap-3 sml:gap-5 bg-cardBgDeep px-6 py-10 lgl:py-14">
                {shots.map((shot, i) => (
                    <PhoneShot
                        key={shot.src}
                        src={shot.src}
                        alt={shot.caption ?? card.title}
                        sizes="(min-width: 1024px) 160px, 28vw"
                        className={`w-[28%] max-w-[160px] ${i === 1 ? '-translate-y-4' : 'translate-y-2'}`}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="flex flex-col gap-5 p-6 md:p-9">
                <div className="flex flex-wrap gap-2">
                    {card.tags.map((t) => <Tag key={t.label} {...t} />)}
                </div>
                <h3 className="font-titleFont text-2xl md:text-3xl font-bold leading-tight text-white">{card.title}</h3>
                <p className="text-textDark leading-relaxed">{card.summary}</p>
                {card.stats && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                        {card.stats.map((s) => <StatCard key={s.label} {...s} />)}
                    </div>
                )}
                <div className="flex flex-wrap gap-2">
                    {card.stack.map((s) => <Chip key={s} label={s} />)}
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                    {card.links.map((l) => <ButtonLink key={l.label} {...l} />)}
                </div>
            </div>
        </article>
    )
}

export default FeaturedProjectCard
