import { useState } from "react";
import { profile, socials } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { FacebookIcon, GithubIcon, LinkedinIcon } from "./Icons";

const iconFor = { github: GithubIcon, linkedin: LinkedinIcon, facebook: FacebookIcon };
const initial = { name: "", email: "", topic: "Collaboration", message: "" };

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
}

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white";

export default function Contact() {
  const [form, setForm] = useState(initial); // controlled form
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = validate(form);
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setSent(false);
  };
  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio] ${form.topic} from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setForm(initial);
    setTouched({});
  };

  const fieldProps = (id) => ({
    id,
    name: id,
    value: form[id],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": !!visibleError(id),
    "aria-describedby": visibleError(id) ? `${id}-error` : undefined,
  });

  return (
    <Section id="contact">
      <SectionHeading eyebrow="Get in touch" title="Contact Me">
        Have an OJT opening, a collaboration idea, or just want to say hi? Send me a message.
      </SectionHeading>

      <div className="grid gap-10 lg:grid-cols-5">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" id="name" error={visibleError("name")}>
              <input type="text" autoComplete="name" className={inputClass} {...fieldProps("name")} />
            </Field>
            <Field label="Email" id="email" error={visibleError("email")}>
              <input type="email" autoComplete="email" className={inputClass} {...fieldProps("email")} />
            </Field>
          </div>

          <Field label="Topic" id="topic">
            <select className={inputClass} id="topic" name="topic" value={form.topic} onChange={handleChange}>
              <option>Collaboration</option>
              <option>Internship / OJT</option>
              <option>Say hi</option>
            </select>
          </Field>

          <Field label="Message" id="message" error={visibleError("message")}>
            <textarea rows={5} className={inputClass} {...fieldProps("message")} />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{form.message.trim().length} characters</p>
          </Field>

          <button
            type="submit"
            className="rounded-full bg-indigo-600 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            Send message
          </button>

          {sent && (
            <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
              Thanks! Your email app should open with your message ready to send.
            </p>
          )}
        </form>

        <div className="lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Find me online</h3>
          <ul className="space-y-3">
            {socials
              .filter((s) => s.url)
              .map(({ id, label, cta, url }) => {
                const Icon = iconFor[id];
                return (
                  <li key={id}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-400 hover:shadow dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
                    >
                      <span className="flex items-center gap-3 font-semibold text-slate-900 dark:text-white">
                        {Icon && <Icon />} {label}
                      </span>
                      <span className="text-sm text-indigo-600 dark:text-indigo-400">{cta} →</span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
