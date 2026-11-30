import Image from 'next/image'

interface Props {
    src: string
    alt: string
    sizes?: string
    /** Fill the parent's height and crop the screenshot from the top instead of showing it in full. */
    cropped?: boolean
}

const BrowserFrame = ({ src, alt, sizes = '(min-width: 1024px) 50vw, 100vw', cropped = false }: Props) => (
    <div className={`overflow-hidden rounded-lg border border-cardBorder bg-bodyColor shadow-navbarShadow ${cropped ? 'flex h-full flex-col' : ''}`}>
        <div className="flex shrink-0 items-center gap-1.5 px-3 py-2 bg-cardBorder/60">
            <span className="h-2 w-2 rounded-full bg-textDark/60" />
            <span className="h-2 w-2 rounded-full bg-textDark/60" />
            <span className="h-2 w-2 rounded-full bg-textDark/60" />
        </div>
        {cropped ? (
            <div className="relative flex-1">
                <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
            </div>
        ) : (
            <Image src={src} alt={alt} width={800} height={500} sizes={sizes} className="w-full h-auto" />
        )}
    </div>
)

export default BrowserFrame
