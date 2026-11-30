const Chip = ({ label }: { label: string }) => (
    <span className="inline-flex items-center rounded-full border border-cardBorder px-3 py-1 text-xs font-titleFont text-textLight/90">
        {label}
    </span>
)

export default Chip
