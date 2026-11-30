import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiArrowLeft } from 'react-icons/fi'
import type { LinkItem } from '@/data/projects'

const variants = {
    primary: 'bg-textGreen text-bodyColor border-textGreen hover:bg-textGreen/90',
    outline: 'border-cardBorder text-white hover:border-textGreen hover:text-textGreen',
    outlineGreen: 'border-cardBorder text-textGreen hover:border-textGreen hover:bg-hoverColor',
}

interface Props extends LinkItem {
    back?: boolean
    size?: 'md' | 'sm'
}

const ButtonLink = ({ label, href, external, variant = 'outline', back, size = 'md' }: Props) => {
    const cls = `inline-flex items-center gap-1.5 rounded-md border font-titleFont font-medium duration-300 ${
        size === 'md' ? 'px-4 py-2.5 text-sm md:text-base' : 'px-3 py-2 text-sm'
    } ${variants[variant]}`

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                {label} <FiArrowUpRight />
            </a>
        )
    }
    return (
        <Link href={href} className={cls}>
            {back && <FiArrowLeft />}
            {label}
            {!back && <FiArrowRight />}
        </Link>
    )
}

export default ButtonLink
