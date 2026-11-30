import { FiArrowRight } from 'react-icons/fi'
import type { FlowRow } from '@/data/projects'

interface Props {
    rows: FlowRow[]
    detailed?: boolean
}

const ArchitectureFlow = ({ rows, detailed = false }: Props) => (
    <div className={`flex flex-col ${detailed ? 'gap-6' : 'gap-4'}`}>
        {rows.map((row, i) => (
            <div key={i}>
                {row.title && (
                    <p className="mb-2.5 text-[11px] uppercase tracking-[0.14em] text-tagAmber/80 font-titleFont">{row.title}</p>
                )}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
                    {row.nodes.map((node, j) => (
                        <div key={node.label} className="flex items-center gap-2">
                            <div
                                className={`rounded-md border font-titleFont ${detailed ? 'px-3 py-2' : 'px-2.5 py-1.5'} ${
                                    node.neutral
                                        ? 'border-cardBorder bg-cardBg text-white'
                                        : 'border-tagAmber/30 bg-tagAmber/10 text-tagAmber'
                                }`}
                            >
                                <p className={`${detailed ? 'text-sm' : 'text-xs md:text-sm'} font-medium leading-tight`}>{node.label}</p>
                                {detailed && node.sub && <p className="text-[11px] text-textDark leading-tight mt-0.5">{node.sub}</p>}
                            </div>
                            {j < row.nodes.length - 1 && <FiArrowRight className="text-textDark shrink-0" />}
                        </div>
                    ))}
                </div>
            </div>
        ))}
    </div>
)

export default ArchitectureFlow
