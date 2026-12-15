import { ArrowRightIcon } from "./Icons";

export function CourseBadge({ course }) {
  return (
    <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
      {course}
    </span>
  );
}

export function TechTags({ tech }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const url = (src) => `${import.meta.env.BASE_URL}${src}`;

export default function ProjectCard({ project, onSelect }) {
  const { title, type, course, date, description, tech, image, category } = project;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={url(image)}
          alt={`${title} preview`}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
            category === "Embedded" ? "object-center" : "object-left-top"
          }`}
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {type} • {date}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <CourseBadge course={course} />
        </div>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed">{description}</p>
        <div className="mt-4">
          <TechTags tech={tech} />
        </div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-indigo-600 hover:gap-2 dark:text-indigo-400"
        >
          View details <ArrowRightIcon width={16} height={16} />
        </button>
      </div>
    </article>
  );
}
