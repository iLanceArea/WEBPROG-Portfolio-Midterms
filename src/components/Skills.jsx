import { useMemo, useState } from "react";
import { skillList } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const groups = ["All", ...new Set(skillList.map((s) => s.group))];

export default function Skills() {
  const [group, setGroup] = useState("All");
  const visible = useMemo(
    () => skillList.filter((s) => group === "All" || s.group === group),
    [group]
  );

  return (
    <Section id="skills" className="bg-slate-50 dark:bg-slate-900/40">
      <SectionHeading eyebrow="My toolkit" title="Technical Skills" />
      <div role="group" aria-label="Filter skills by group" className="mb-8 flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            aria-pressed={g === group}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              g === group
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {visible.map((s) => (
          <li
            key={s.name}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="font-semibold text-slate-900 dark:text-white">{s.name}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.group}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
