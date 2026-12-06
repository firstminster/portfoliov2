import React, { useState } from "react";
import { FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import EnquiryForm from "@/components/EnquiryForm";

const EMAIL = "chipromiseharry@gmail.com";

const iconTile =
  "w-12 h-12 shrink-0 inline-flex items-center justify-center rounded-xl text-lg text-textGreen";
const outlineButton =
  "h-12 inline-flex items-center justify-center gap-3 rounded-lg border border-cardBorder text-sm font-semibold hover:border-textGreen hover:text-textGreen duration-300";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context); the mailto link still works.
    }
  };

  return (
    <section
      id="contact"
      className="max-w-contentContainer mx-auto py-10 xl:py-32 mdl:px-10 xl:px-4 font-titleFont grid grid-cols-1 gap-8 lgl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lgl:grid-rows-[auto_1fr] lgl:gap-x-14"
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-textGreen">
          04. Contact
        </p>
        <h2 className="text-4xl xl:text-5xl font-semibold leading-tight">
          Have a role or a project in mind?
        </h2>
        <p className="text-base lgl:text-lg leading-relaxed text-textDark">
          I&apos;m open to full-time remote roles and contract work across web,
          mobile and full-stack. Tell me a bit about it and I&apos;ll get back to
          you.
        </p>

        <ul className="flex flex-col gap-3 mt-3">
          <li className="flex items-center gap-4">
            <span className={`${iconTile} bg-hoverColor`}>
              <span className="w-3 h-3 rounded-full bg-textGreen ring-4 ring-hoverColor" />
            </span>
            <div>
              <p className="text-sm font-semibold">Available now</p>
              <p className="text-xs text-textDark">
                Full-time remote, contract or a trial project
              </p>
            </div>
          </li>
          <li className="flex items-center gap-4">
            <span className={`${iconTile} bg-cardBg border border-cardBorder`}>
              <FiMapPin aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">Lagos, Nigeria · UTC+1</p>
              <p className="text-xs text-textDark">
                Overlaps with US and EU working hours
              </p>
            </div>
          </li>
          <li className="flex items-center gap-3 sm:gap-4">
            <span className={`${iconTile} bg-cardBg border border-cardBorder`}>
              <FiMail aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={`mailto:${EMAIL}`}
                className="block break-all text-[13px] sm:text-sm font-semibold hover:text-textGreen duration-300"
              >
                {EMAIL}
              </a>
              <p className="text-xs text-textDark">
                Prefer email? Write to me directly
              </p>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="shrink-0 w-[68px] h-11 rounded-lg bg-cardBg border border-cardBorder text-xs font-semibold hover:border-textGreen hover:text-textGreen duration-300"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </li>
        </ul>
      </div>

      <div className="lgl:col-start-2 lgl:row-start-1 lgl:row-span-2">
        <EnquiryForm />
      </div>

      <div className="flex flex-col gap-3 lgl:col-start-1 lgl:row-start-2 lgl:self-start">
        <a
          href="/assets/resume/Chinecherem-promise-harry-resume-v1.pdf"
          download="Chinecherem-promise-Harry-resume.pdf"
          className={`${outlineButton} px-6 mdl:self-start`}
        >
          <FiDownload aria-hidden className="text-lg" />
          Download CV (PDF)
        </a>
        {/* The side rails carry these links from xl up */}
        <div className="grid grid-cols-2 gap-3 xl:hidden">
          <a
            href="https://github.com/firstminster"
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} bg-cardBg`}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/chinecherem/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} bg-cardBg`}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
