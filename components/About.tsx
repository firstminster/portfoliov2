import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { AiFillThunderbolt } from "react-icons/ai";
import { profileImg, profileImg2 } from "@/public/assets";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-containerSmall mx-auto py-10 lgl:py-32 flex flex-col gap-8"
    >
      <SectionTitle title="About Me" titleNo="01" />
      <div className="flex flex-col lgl:flex-row gap-16">
        <div className="w-full lgl:w-2/3 text-base text-textDark font-medium flex flex-col gap-4">
          <p>
            Hey there! 👋🏽 I'm Harry, a software engineer who builds web and
            mobile products, mostly on the frontend, increasingly end to end.
            {/* Hey there! 👋🏽 I'm Harry, a passionate frontend developer with a love for crafting seamless web experiences. My coding journey started as a curiosity and evolved into a full-blown passion. */}
          </p>
          <p className="">
            I've spent the last few years building products in fintech, HR and
            payroll, and employee benefits, at SalarioPay, Woodcore and
            Usemotherboard. Alongside that, I've delivered projects for clients:
            the Nu3care mobile app (React Native, live on iOS and Android), its
            role-based web dashboards, and a website, student portal and Node.js
            backend for a K-12 school.
            {/* Since diving into the coding world, I've been on a mission to create
            not just websites, but digital experiences that leave an impact.
            Over the years,{" "}
            <span className="text-textLight hover:text-textGreen duration-300">
              I've had the pleasure of covering more than 2 million lines of
              code with unit tests
            </span>
            , ensuring the robustness of my creations. */}
          </p>
          {/* <p>
            What drew me to frontend development? It's the perfect blend of
            creativity and logic. I revel in the challenge of turning a design
            concept into a functional, beautiful reality.{" "}
            <span className="text-textLight hover:text-textGreen duration-300">
              Whether it's building with React, Next.js, or diving into the
              latest frontend frameworks
            </span>
            , I thrive on staying ahead of the curve.
          </p> */}
          <p>
            I care about turning complex workflows like payroll, admissions and
            benefits into interfaces people find simple, and about shipping them
            reliably. Right now I'm growing deeper into cloud. I'm AWS Certified
            Cloud Practitioner, currently moving my work onto AWS.
            {/* My journey isn't just about the code; it's about the people and
            stories behind each project. Collaborating with diverse teams, I've
            learned that the best solutions emerge from a mix of perspectives. */}
          </p>
          {/* <p>
            Here's a peek at some of my achievements:
            <span className="text-textLight hover:text-textGreen duration-300">
              {" "}
              boosting website performance by 30%
            </span>
            , creating user interfaces that resulted in a{" "}
            <span className="text-textLight hover:text-textGreen duration-300">
              20% increase in user engagement
            </span>
            —the numbers tell a story of dedication and impact.
          </p> */}
          <p>Technologies I've been working with recently:</p>
          <ul className="max-w-[450px] text-sm font-titleFont grid grid-cols-2 gap-2 mt-6">
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              JavaScript & TypeScript
              {/* Javascript (ES6+) */}
            </li>
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              React & Next.js
            </li>
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              React Native
            </li>
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Node.js & Express
            </li>
            {/* <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Typescript
            </li> */}
            {/* <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Express.js
            </li> */}
            {/* <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              MongoDB
            </li> */}
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Tailwind CSS
            </li>
            {/* <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Sass/Scss
            </li> */}
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              DigitalOcean
            </li>
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              Git & Figma
            </li>
            <li className="flex items-center gap-2">
              <span>
                <AiFillThunderbolt className="text-textGreen" />
              </span>
              AWS (Amplify, Lambda)
            </li>
          </ul>
        </div>
        <div className="w-full lgl:w-1/3 h-80 relative group">
          <div className="absolute w-full h-80 -left-6 -top-6 rounded-lg ">
            <div className="w-full h-full relative z-20 flex pl-6 lgl:pl-0">
              <Image
                className="rounded-lg h-full object-cover"
                src={profileImg2}
                alt={"profile image"}
              />
              <div className="hidden lgl:inline-block absolute w-full h-80 bg-textGreen/20 rounded-md top-0 left-0 group-hover:bg-[transparent] duration-300" />
            </div>
          </div>
          <div className="hidden lgl:inline-flex w-full h-80 border-2 border-textGreen rounded-md group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
        </div>
      </div>
    </section>
  );
};

export default About;
