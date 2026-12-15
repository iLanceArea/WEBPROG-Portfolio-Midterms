import { useCallback, useMemo, useRef, useState } from "react";
import { projects } from "../data/profile";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectCard, { CourseBadge, TechTags } from "./ProjectCard";
import Modal from "./Modal";
import { ExternalIcon, GithubIcon, SearchIcon } from "./Icons";

const url = (src) => `${import.meta.env.BASE_URL}${src}`;
const FILTERS = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const searchRef = useRef(null);

  // useMemo: recompute only when the filter or search text changes
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === "All" || p.category === filter;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.course.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const handleSelect = useCallback((project) => setSelected(project), []);
  const handleClose = useCallback(() => setSelected(null), []);

  const clearSearch = () => {
    setQuery("");
    searchRef.current?.focus();
  };

  return (
    <Section id="projects">
      <SectionHeading eyebrow="Things I've made" title="Projects Showcase">
        Search by name or technology, or filter by category. Open a card for the full story.
      </SectionHeading>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={f === filter}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                f === filter
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width={18} height={18} />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            aria-label="Search projects"
            className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      {visible.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <Reveal key={p.id}>
              <ProjectCard project={p} onSelect={handleSelect} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <p className="font-medium text-slate-800 dark:text-slate-100">No projects match your search.</p>
          <button
            type="button"
            onClick={clearSearch}
            className="mt-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
          >
            Clear search
          </button>
        </div>
      )}

      <Modal isOpen={!!selected} onClose={handleClose} title={selected?.title}>
        {selected && (
          <div className="space-y-4">
            <img
              src={url(selected.image)}
              alt={`${selected.title} screenshot`}
              className="max-h-[55vh] w-full rounded-xl bg-slate-100 object-contain dark:bg-slate-800"
            />
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span>
                {selected.type} • {selected.date}
              </span>
              <CourseBadge course={selected.course} />
            </div>
            <p className="leading-relaxed">{selected.description}</p>
            <TechTags tech={selected.tech} />
            {(selected.live || selected.github) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                  >
                    Live demo <ExternalIcon width={16} height={16} />
                  </a>
                )}
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <GithubIcon width={16} height={16} /> Source code
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </Section>
  );
}
