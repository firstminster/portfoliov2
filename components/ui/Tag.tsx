import type { TagVariant } from '@/data/projects'

const variants: Record<TagVariant, string> = {
    amber: 'bg-tagAmber/10 text-tagAmber',
    green: 'bg-textGreen/10 text-textGreen',
    indigo: 'bg-tagIndigo/15 text-tagIndigo',
    neutral: 'bg-textLight/10 text-textLight',
}

const Tag = ({ label, variant }: { label: string; variant: TagVariant }) => (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium font-titleFont ${variants[variant]}`}>
        {label}
    </span>
)

export default Tag
