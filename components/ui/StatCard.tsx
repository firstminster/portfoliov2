interface Props {
    label: string
    value: string
    className?: string
}

const StatCard = ({ label, value, className = '' }: Props) => (
    <div className={`rounded-lg bg-bodyColor/60 border border-cardBorder px-3 py-2.5 ${className}`}>
        <p className="text-[11px] uppercase tracking-[0.12em] text-textDark font-titleFont">{label}</p>
        <p className="mt-1 text-sm font-semibold text-white font-titleFont leading-snug">{value}</p>
    </div>
)

export default StatCard
