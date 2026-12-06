import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FiArrowRight } from "react-icons/fi";

const TOPICS = [
  "Full-time role",
  "Contract work",
  "A project",
  "Just saying hi",
];

const GENERIC_ERROR = "Something went wrong. Please try again later.";

const labelClass = "block mb-2 text-[13px] font-semibold";
const inputClass =
  "w-full rounded-lg border border-cardBorder bg-bodyColor px-4 py-3 text-base text-textLight placeholder:text-textDark/60 focus:border-textGreen focus:outline-none aria-[invalid=true]:border-tagAmber duration-300";
const errorClass = "mt-1.5 text-xs text-tagAmber";

type FormValues = {
  name: string;
  email: string;
  topic: string;
  message: string;
  // Honeypot. Not named "company" so that browser autofill leaves it alone.
  contact_extra: string;
};

const EnquiryForm = () => {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      topic: TOPICS[0],
      message: "",
      contact_extra: "",
    },
  });

  // The rules below mirror pages/api/contact.ts, which has the final say
  const onSubmit = async ({ topic, contact_extra, ...fields }: FormValues) => {
    console.log("contact_extra::", contact_extra);
    setSent(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          subject: topic,
          company: contact_extra,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError("root", { message: data.error ?? GENERIC_ERROR });
        return;
      }
      reset();
      setSent(true);
    } catch {
      setError("root", { message: GENERIC_ERROR });
    }
  };

  // Props that tie an input to its error message for screen readers
  const errorProps = (field: "name" | "email" | "message") => ({
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSent(false)}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-cardBorder bg-cardBgDeep p-5 mdl:p-10 flex flex-col gap-5"
    >
      <h3 className="text-xl lgl:text-2xl font-semibold">Send me a message</h3>

      <div className="grid grid-cols-1 gap-4 mdl:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Your name
          </label>
          <input
            id="enquiry-name"
            autoComplete="name"
            maxLength={100}
            placeholder="Jane Smith"
            className={inputClass}
            {...errorProps("name")}
            {...register("name", {
              validate: (v) => !!v.trim() || "Please enter your name.",
            })}
          />
          {errors.name && (
            <p id="enquiry-name-error" className={errorClass}>
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            maxLength={200}
            placeholder="jane@company.com"
            className={inputClass}
            {...errorProps("email")}
            {...register("email", {
              validate: (v) =>
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ||
                "Please enter a valid email address.",
            })}
          />
          {errors.email && (
            <p id="enquiry-email-error" className={errorClass}>
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>What&apos;s this about?</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <label key={topic} className="relative cursor-pointer">
              <input
                type="radio"
                value={topic}
                className="peer sr-only"
                {...register("topic")}
              />
              <span className="inline-block rounded-full border border-cardBorder px-4 py-2.5 text-[13px] font-semibold hover:border-textGreen/60 peer-checked:border-textGreen/60 peer-checked:bg-hoverColor peer-checked:text-textGreen peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-textGreen duration-300">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={6}
          maxLength={5000}
          placeholder="A few lines about the role or project, timeline and anything else I should know."
          className={`${inputClass} resize-y`}
          {...errorProps("message")}
          {...register("message", {
            validate: (v) =>
              v.trim().length >= 10 ||
              "Please write a message of at least 10 characters.",
          })}
        />
        {errors.message && (
          <p id="enquiry-message-error" className={errorClass}>
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input
          tabIndex={-1}
          autoComplete="off"
          {...register("contact_extra")}
        />
      </div>

      <p role="status" className="text-sm text-textGreen empty:hidden">
        {sent && "Thanks, your message has been sent."}
      </p>
      <p role="alert" className="text-sm text-tagAmber empty:hidden">
        {errors.root?.message}
      </p>

      <div className="flex flex-col gap-4 mdl:flex-row mdl:items-center mdl:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="mdl:order-2 h-14 px-7 inline-flex items-center justify-center gap-3 rounded-lg bg-textGreen text-bodyColor font-bold hover:opacity-90 disabled:opacity-60 disabled:cursor-wait duration-300"
        >
          {isSubmitting ? "Sending…" : "Send message"}
          <FiArrowRight aria-hidden className="text-lg" />
        </button>
        <p className="text-center text-xs text-textDark">
          I usually reply within 24 hours.
        </p>
      </div>
    </form>
  );
};

export default EnquiryForm;
