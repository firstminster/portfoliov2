// The page scrolls inside <main> (h-screen overflow-y-scroll), not the window,
// and a sticky navbar sits on top. These helpers account for both.

const GAP = 24 // breathing room between the navbar and the section heading

export const getScrollContainer = (): HTMLElement | null => {
    const main = document.querySelector('main')
    return main && main.scrollHeight > main.clientHeight ? main : null
}

export const getNavbarHeight = () => document.getElementById('site-navbar')?.offsetHeight ?? 0

export const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    if (!section) return

    const container = getScrollContainer()
    let top = 0

    if (id !== 'home') {
        // Align the section's heading (its first child), not its padded top edge,
        // so every section lands in the same spot regardless of its padding.
        const anchor = (section.firstElementChild as HTMLElement | null) ?? section
        const containerTop = container ? container.getBoundingClientRect().top : 0
        const currentScroll = container ? container.scrollTop : window.scrollY
        top = anchor.getBoundingClientRect().top - containerTop + currentScroll - getNavbarHeight() - GAP
    }

    const target = container ?? window
    target.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    history.replaceState(null, '', `#${id}`)
}
