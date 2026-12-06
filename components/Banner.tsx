import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { scrollToSection } from "@/lib/scrollToSection";

const Banner = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    setShowMenu(false);
    const targetId = e.currentTarget.href.replace(/.*\#/, "");
    scrollToSection(targetId);
  };
  return (
    <section
      id="home"
      className="max-w-contentContainer mx-auto py-10 mdl:py-24 flex flex-col gap-4 lgl:gap-8 mdl:px-10 xl:px-4"
    >
      <motion.h3
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-lg font-titleFont tracking-wide text-textGreen"
      >
        Hi, my name is
      </motion.h3>
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-4xl lgl:text-6xl font-bodyFont font-semibold flex flex-col"
      >
        Chinecherem Harry.{" "}
        <span className="text-textDark mt-2 lgl:mt-4 text-[25px] lgl:text-4xl">
          Software Engineer — Frontend & Mobile.
          {/* I build web and mobile products. */}
          {/* I build things for the web. */}
        </span>{" "}
      </motion.h1>
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-base md:max-w-[650px] text-textDark font-medium"
      >
        I build web and mobile products for fintech, HR and health companies,
        and ship them on the cloud.
        {/* I’m a software engineer specialized in building exceptional digital
        experiences that are optimized, accessible, visually appealing, and
        responsive to stakeholders. */}{" "}
        <Link onClick={handleScroll} href="#about">
          <span className="text-textGreen inline-flex relative cursor-pointer h-7 overflow-x-hidden group">
            Learn More
            <span className="absolute w-full h-[1px] bg-textGreen left-0 bottom-1 -translate-x-[110%] group-hover:translate-x-0 transition-transform duration-500" />
          </span>
        </Link>
      </motion.p>
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
      >
        <Link
          onClick={handleScroll}
          href="#project"
          className="w-full sm:w-44 lgl:w-52 h-12 lgl:h-14 inline-flex items-center justify-center text-sm font-titleFont border border-textGreen rounded-md text-textGreen tracking-wide hover:bg-hoverColor duration-300"
        >
          View Work
        </Link>
        <a
          href="/assets/resume/Chinecherem-promise-harry-resume-v1.pdf"
          download="Chinecherem-promise-Harry-resume.pdf"
          className="w-full sm:w-44 lgl:w-52 h-12 lgl:h-14 inline-flex items-center justify-center text-sm font-titleFont border border-textGreen rounded-md bg-textGreen text-bodyColor tracking-wide hover:opacity-90 duration-300"
        >
          Download CV
        </a>
      </motion.div>
    </section>
  );
};

export default Banner;

{
  /* <Link onClick={handleScroll} href="#project">
        <motion.button
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="w-52 h-14 text-sm font-titleFont border border-textGreen rounded-md text-textGreen tracking-wide hover:bg-hoverColor duration-300"
        >
          Check out my Project!
        </motion.button>
        
      </Link> */
}
