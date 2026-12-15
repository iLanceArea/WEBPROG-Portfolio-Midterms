import { useCallback, useMemo, useState } from "react";
import { certificates } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Modal from "./Modal";
import { ExternalIcon } from "./Icons";

const url = (src) => `${import.meta.env.BASE_URL}${src}`;
const ISSUERS = ["All", ...new Set(certificates.map((c) => c.issuer))];

export default function Certificates() {
  const [issuer, setIssuer] = useState("All");
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const visible = useMemo(
    () => certificates.filter((c) => issuer === "All" || c.issuer === issuer),
    [issuer]
  );

  return (
    <Section id="certificates">
      <SectionHeading eyebrow="Proof of learning" title="Certificates">
        Courses and events I have completed. Tap a certificate to view it larger.
      </SectionHeading>

      <div role="group" aria-label="Filter certificates by issuer" className="mb-8 flex flex-wrap gap-2">
        {ISSUERS.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIssuer(i)}
            aria-pressed={i === issuer}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              i === issuer
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {i}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert) => (
          <li key={cert.id}>
            <Reveal className="h-full">
              <button
                type="button"
                onClick={() => setSelected(cert)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <img
                  src={url(cert.image)}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="aspect-[4/3] w-full border-b border-slate-200 bg-slate-50 object-cover object-top dark:border-slate-800"
                />
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    {cert.issuer} • {cert.date}
                  </span>
                  <span className="mt-2 text-base font-bold text-slate-900 dark:text-white">{cert.title}</span>
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal isOpen={!!selected} onClose={close} title={selected?.title}>
        {selected && (
          <div className="space-y-4">
            <img
              src={url(selected.image)}
              alt={`${selected.title} certificate`}
              className="max-h-[60vh] w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-800"
            />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {selected.issuer} • {selected.type} • {selected.date}
            </p>
            <ul className="flex flex-wrap gap-2">
              {selected.skills.map((s) => (
                <li key={s} className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                  {s}
                </li>
              ))}
            </ul>
            <a
              href={url(selected.file)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Open PDF <ExternalIcon width={16} height={16} />
            </a>
          </div>
        )}
      </Modal>
    </Section>
  );
}
