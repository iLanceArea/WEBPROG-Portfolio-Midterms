import { hero, projects, achievements, skillList } from "../data/profile";
import { ArrowRightIcon } from "./Icons";

const base = import.meta.env.BASE_URL;

export default function Hero({ name }) {
  const stats = [
    { label: "Year level", value: "2nd" },
    { label: "Projects", value: projects.length },
    { label: "Achievements", value: achievements.length },
    { label: "Skills", value: skillList.length },
  ];

  const go = (id) => document.getElementById(id)?.scrollIntoView();

  return (
    <section id="home" className="relative scroll-mt-16 overflow-hidden px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
      {/* soft background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-72 w-72 animate-blob rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-600/25" />
        <div className="absolute -right-24 top-40 h-80 w-80 animate-blob rounded-full bg-violet-400/30 blur-3xl [animation-delay:-6s] dark:bg-violet-600/25" />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {hero.photo && (
          <img
            src={`${base}${hero.photo}`}
            alt={`Portrait of ${name}`}
            className="mb-6 h-28 w-28 rounded-full object-cover ring-4 ring-indigo-500/30"
          />
        )}
        {hero.badge && (
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {hero.badge}
          </span>
        )}

        <p className="text-lg text-slate-500 dark:text-slate-400">{hero.greeting}</p>
        <h1 className="mt-1 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
          {name}
        </h1>
        <p className="mt-4 text-xl font-semibold text-slate-900 sm:text-2xl dark:text-white">{hero.role}</p>
        <p className="mt-2 font-medium italic text-indigo-600 dark:text-indigo-400">{hero.slogan}</p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">{hero.intro}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go("contact")}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            Let's Connect <ArrowRightIcon width={18} height={18} />
          </button>
          <button
            type="button"
            onClick={() => go("projects")}
            className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            View Projects
          </button>
          {hero.resume && (
            <a
              href={`${base}${hero.resume}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              View Resume
            </a>
          )}
        </div>

        <dl className="mt-14 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white/70 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60"
            >
              <dd className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</dd>
              <dt className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
