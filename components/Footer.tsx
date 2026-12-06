const linkClass = "hover:text-textGreen duration-300"

const Footer = () => {
    return (
        <footer className='max-w-contentContainer mx-auto w-full mdl:px-10 xl:px-4 font-titleFont text-xs text-textDark'>
            <div className="border-t border-cardBorder py-6 flex flex-col items-center gap-2 text-center lgl:flex-row lgl:justify-between">
                <p>&copy; {new Date().getFullYear()} Chinecherem Harry</p>
                <p>
                    Built with <a className={linkClass} href="https://nextjs.org/" target='_blank' rel="noopener noreferrer">Next.js</a> and <a className={linkClass} href="https://tailwindcss.com/" target='_blank' rel="noopener noreferrer">Tailwind CSS</a> · Hosted on AWS
                </p>
            </div>
        </footer>
    )
}

export default Footer;
