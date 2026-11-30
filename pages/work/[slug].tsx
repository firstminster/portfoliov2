import Head from 'next/head'
import Link from 'next/link'
import type { GetStaticPaths, GetStaticProps } from 'next'
import { FiArrowLeft, FiCheck, FiDatabase, FiDownload, FiGlobe, FiLayout, FiMonitor, FiSmartphone } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { projects, getProject, getNeighbours, type Accent, type IconKey, type Project } from '@/data/projects'
import Tag from '@/components/ui/Tag'
import Chip from '@/components/ui/Chip'
import StatCard from '@/components/ui/StatCard'
import ButtonLink from '@/components/ui/ButtonLink'
import BrowserFrame from '@/components/ui/BrowserFrame'
import PhoneShot from '@/components/ui/PhoneShot'
import ArchitectureFlow from '@/components/ui/ArchitectureFlow'

const icons: Record<IconKey, IconType> = {
    phone: FiSmartphone,
    monitor: FiMonitor,
    database: FiDatabase,
    download: FiDownload,
    globe: FiGlobe,
    layout: FiLayout,
}

const accentText: Record<Accent, string> = {
    green: 'text-textGreen',
    indigo: 'text-tagIndigo',
    amber: 'text-tagAmber',
}

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="font-titleFont text-2xl md:text-3xl font-bold text-white">{children}</h2>
)

interface Props {
    slug: string
}

export default function CaseStudy({ slug }: Props) {
    const project = getProject(slug) as Project
    const { prev, next } = getNeighbours(slug)
    const cs = project.caseStudy
    const accent = accentText[project.accent]
    const builtCols = cs.built.items.length === 3 ? 'mdl:grid-cols-3' : cs.built.items.length === 4 && cs.built.items.some((i) => i.icon) ? 'mdl:grid-cols-2 lgl:grid-cols-4' : 'mdl:grid-cols-2'

    return (
        <>
            <Head>
                <title>{`${project.shortTitle} — Case study | Chinecherem Harry`}</title>
                <meta name="description" content={project.seoDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <main className="w-full h-screen font-bodyFont bg-bodyColor text-textLight overflow-x-hidden overflow-y-scroll scrollbar scrollbar-track-textDark/20 scrollbar-thumb-textDark/60">
                <div className="mx-auto max-w-contentContainer px-4 md:px-8 py-12 md:py-16">
                    <Link href="/#project" className="inline-flex items-center gap-1.5 text-sm font-titleFont text-textGreen hover:underline">
                        <FiArrowLeft /> All work
                    </Link>

                    {/* Hero */}
                    <header className="mt-10">
                        <div className="flex flex-wrap gap-2">
                            {cs.tags.map((t) => <Tag key={t.label} {...t} />)}
                        </div>
                        <h1 className="mt-4 max-w-3xl font-titleFont text-3xl md:text-5xl font-bold leading-tight text-white">{cs.title}</h1>
                        <p className="mt-4 max-w-2xl text-base md:text-lg text-textDark leading-relaxed">{cs.lede}</p>
                        {cs.actions.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-3">
                                {cs.actions.map((a) => <ButtonLink key={a.label} {...a} size="sm" />)}
                            </div>
                        )}
                    </header>

                    {/* Meta */}
                    <div className="mt-10 grid grid-cols-2 lgl:grid-cols-4 gap-3">
                        {cs.meta.map((m) => <StatCard key={m.label} {...m} className="bg-cardBg px-4 py-3" />)}
                    </div>

                    {/* Hero media */}
                    {cs.hero.type === 'gallery' ? (
                        <div className="mt-12 grid gap-6 mdl:grid-cols-2 rounded-2xl border border-cardBorder bg-cardBg p-5 md:p-8">
                            {cs.hero.shots.map((s) => (
                                <figure key={s.src}>
                                    <BrowserFrame src={s.src} alt={s.caption ?? project.shortTitle} />
                                    {s.caption && <figcaption className="mt-2.5 text-xs md:text-sm text-textDark">{s.caption}</figcaption>}
                                </figure>
                            ))}
                        </div>
                    ) : (
                        <section className="mt-12">
                            <SectionHeading>{cs.hero.heading}</SectionHeading>
                            <div className="mt-5 rounded-2xl border border-tagAmber/20 bg-cloudPanel p-5 md:p-8">
                                <ArchitectureFlow rows={cs.hero.rows} detailed />
                                <div className="mt-6 flex flex-wrap gap-2 border-t border-cardBorder pt-5">
                                    {cs.hero.footnotes.map((f) => (
                                        <span key={f} className="rounded-full border border-tagAmber/30 px-3 py-1 text-xs text-tagAmber font-titleFont">{f}</span>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Problem */}
                    <section className="mt-14">
                        <SectionHeading>{cs.problem.heading}</SectionHeading>
                        <p className="mt-4 max-w-3xl text-textLight/90 leading-relaxed">{cs.problem.body}</p>
                    </section>

                    {/* What I built */}
                    <section className="mt-14">
                        <SectionHeading>{cs.built.heading}</SectionHeading>
                        <div className={`mt-5 grid gap-4 ${builtCols}`}>
                            {cs.built.items.map((item) => {
                                const Icon = item.icon ? icons[item.icon] : null
                                return (
                                    <div key={item.title} className="rounded-xl border border-cardBorder bg-cardBg p-5">
                                        {Icon && <Icon className={`mb-4 text-xl ${accent}`} />}
                                        <h3 className="font-titleFont text-base md:text-lg font-semibold text-white">{item.title}</h3>
                                        <p className="mt-2 text-sm text-textDark leading-relaxed">{item.body}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </section>

                    {/* Galleries */}
                    {cs.galleries.map((g) => (
                        <section key={g.heading} className="mt-14">
                            <SectionHeading>{g.heading}</SectionHeading>
                            {g.intro && <p className="mt-3 text-sm text-textDark">{g.intro}</p>}
                            {g.kind === 'phones' ? (
                                <div className="mt-6 grid grid-cols-2 sml:grid-cols-3 mdl:grid-cols-5 gap-4 rounded-2xl border border-cardBorder bg-cardBg p-5 md:p-7">
                                    {g.shots.map((s) => (
                                        <figure key={s.src} className="text-center">
                                            <PhoneShot src={s.src} alt={s.caption ?? ''} sizes="(min-width: 768px) 180px, 45vw" />
                                            {s.caption && <figcaption className="mt-2.5 text-xs text-textDark">{s.caption}</figcaption>}
                                        </figure>
                                    ))}
                                </div>
                            ) : (
                                <div className="mt-6 grid gap-6 mdl:grid-cols-2">
                                    {g.shots.map((s) => (
                                        <figure key={s.src}>
                                            <BrowserFrame src={s.src} alt={s.caption ?? ''} />
                                            {s.caption && <figcaption className="mt-2.5 text-xs md:text-sm text-textDark">{s.caption}</figcaption>}
                                        </figure>
                                    ))}
                                </div>
                            )}
                        </section>
                    ))}

                    {/* Decisions / learnings */}
                    {cs?.decisions && (
                        <section className="mt-14">
                            <SectionHeading>{cs?.decisions?.heading}</SectionHeading>
                            <ul className="mt-5 flex flex-col gap-3">
                                {cs?.decisions?.items?.map((d) => (
                                    <li key={d} className="flex gap-3 text-textLight/90">
                                        <FiCheck className="mt-1 shrink-0 text-textGreen" />
                                        <span>{d}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Outcomes */}
                    <section className="mt-14">
                        <SectionHeading>{cs?.outcomes?.heading}</SectionHeading>
                        <div className="mt-5 grid gap-4 mdl:grid-cols-3">
                            {cs?.outcomes?.items?.map((o) => (
                                <div key={o.label} className="rounded-xl border border-cardBorder bg-cardBg p-5">
                                    <p className={`font-titleFont text-3xl font-bold ${accent}`}>{o.value}</p>
                                    <p className="mt-1.5 text-sm text-textDark">{o.label}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Stack */}
                    <div className="mt-10 flex flex-wrap gap-2">
                        {cs.stack.map((s) => <Chip key={s} label={s} />)}
                    </div>

                    {/* Footer nav */}
                    <nav className="mt-12 flex flex-col-reverse gap-4 border-t border-cardBorder pt-8 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-wrap gap-3">
                            <ButtonLink label={`Previous: ${prev.shortTitle}`} href={`/work/${prev.slug}`} back size="sm" />
                            {cs.footerLink && <ButtonLink {...cs.footerLink} size="sm" />}
                        </div>
                        <ButtonLink label={`Next: ${next.shortTitle}`} href={`/work/${next.slug}`} variant="primary" size="sm" />
                    </nav>
                </div>
            </main>
        </>
    )
}

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => ({
    props: { slug: params?.slug as string },
})
