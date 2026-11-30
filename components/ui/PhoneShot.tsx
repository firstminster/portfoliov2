import Image from 'next/image'

interface Props {
    src: string
    alt: string
    className?: string
    sizes?: string
}

const PhoneShot = ({ src, alt, className = '', sizes = '200px' }: Props) => (
    <div className={`overflow-hidden rounded-[1.25rem] border-[3px] border-cardBorder bg-bodyColor shadow-navbarShadow ${className}`}>
        <Image src={src} alt={alt} width={600} height={1298} sizes={sizes} className="w-full h-auto" />
    </div>
)

export default PhoneShot
