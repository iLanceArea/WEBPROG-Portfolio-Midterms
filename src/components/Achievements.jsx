import { useMemo, useState } from "react";
import { achievements } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const categories = ["All", ...new Set(achievements.map((a) => a.category))];

export default function Achievements() {
  const [category, setCategory] = useState("All");
  const visible = useMemo(
    () => achievements.filter((a) => category === "All" || a.category === category),
    [category]
  );

  return (
    <Section id="achievements">
      <SectionHeading eyebrow="Wins & milestones" title="Achievements" />
      <div role="group" aria-label="Filter achievements" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={c === category}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              c === category
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 md:grid-cols-3">
        {visible.map(({ id, title, category: cat, year, description }) => (
          <li key={id}>
            <Reveal className="h-full">
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                  {cat} • {year}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm">{description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
